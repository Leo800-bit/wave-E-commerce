import { NextResponse } from "next/server"
import { analyzeIngredients } from "@/lib/ai-service"

// ─── POST Handler ────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { productName, ingredients, language, model } = body

    if (!ingredients || !language) {
      return NextResponse.json(
        { error: "Ingredients and output language are required" },
        { status: 400 },
      )
    }

    // Call the AI service
    const result = await analyzeIngredients({
      productName: productName || "",
      ingredients,
      language,
      model: model || "qwen-max",
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error("Ingredient analysis error:", error)
    const message = error instanceof Error ? error.message : "Internal Server Error"

    // If API key is missing, provide a helpful message
    if (message.includes("401") || message.includes("Incorrect API key")) {
      return NextResponse.json(
        {
          error: "API key 配置错误或未设置。请在 .env.local 文件中填入正确的 API Key。",
          hint: "当前已配置了 DashScope（阿里云通义千问）和 DeepSeek 的密钥，请确保它们有效。",
        },
        { status: 401 },
      )
    }

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
