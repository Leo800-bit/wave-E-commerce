import { NextResponse } from "next/server"
import { generateCopy } from "@/lib/ai-service"

// ─── POST Handler ────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { productName, brand, ingredients, highlights, platform, language, model } = body

    if (!productName || !brand) {
      return NextResponse.json(
        { error: "Product name and brand are required" },
        { status: 400 },
      )
    }

    // Call the AI service - routes to the correct provider based on model selection
    const result = await generateCopy({
      productName: productName || "Premium Face Serum",
      brand: brand || "NatureCare",
      ingredients: ingredients || "Hyaluronic Acid, Vitamin C, Green Tea Extract",
      highlights: highlights || "",
      platform: platform || "amazon",
      language: language || "en-US",
      model: model || "gpt-4o",
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error("Generation error:", error)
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
