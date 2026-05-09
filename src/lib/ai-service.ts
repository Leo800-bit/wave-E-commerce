import OpenAI from "openai"

// ─── Model → Provider Mapping ───────────────────────────────────────────────
type ModelProvider = "openai" | "anthropic" | "google" | "dashscope" | "deepseek" | "zhipu"

interface ModelConfig {
  provider: ModelProvider
  modelId: string
  baseURL: string
  apiKey: string
}

function getModelConfig(model: string): ModelConfig {
  switch (model) {
    // ── DashScope / 阿里云通义千问 (已配置 API Key) ──
    case "qwen-max":
      return {
        provider: "dashscope",
        modelId: "qwen-max",
        baseURL: process.env.DASHSCOPE_BASE_URL || "https://dashscope.aliyuncs.com/api/v1",
        apiKey: process.env.DASHSCOPE_API_KEY || "",
      }
    case "qwen-plus":
      return {
        provider: "dashscope",
        modelId: "qwen-plus",
        baseURL: process.env.DASHSCOPE_BASE_URL || "https://dashscope.aliyuncs.com/api/v1",
        apiKey: process.env.DASHSCOPE_API_KEY || "",
      }
    case "qwen-turbo":
      return {
        provider: "dashscope",
        modelId: "qwen-turbo",
        baseURL: process.env.DASHSCOPE_BASE_URL || "https://dashscope.aliyuncs.com/api/v1",
        apiKey: process.env.DASHSCOPE_API_KEY || "",
      }

    // ── DeepSeek (已配置 API Key) ──
    case "deepseek":
      return {
        provider: "deepseek",
        modelId: "deepseek-chat",
        baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
        apiKey: process.env.DEEPSEEK_API_KEY || "",
      }
    case "deepseek-v4-flash":
      return {
        provider: "deepseek",
        modelId: "deepseek-chat",
        baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
        apiKey: process.env.DEEPSEEK_API_KEY || "",
      }
    case "deepseek-v4-pro":
      return {
        provider: "deepseek",
        modelId: "deepseek-v4-pro",
        baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
        apiKey: process.env.DEEPSEEK_API_KEY || "",
      }
    case "deepseek-r1":
      return {
        provider: "deepseek",
        modelId: "deepseek-reasoner",
        baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
        apiKey: process.env.DEEPSEEK_API_KEY || "",
      }

    // ── OpenAI ──
    case "gpt-4o":
      return {
        provider: "openai",
        modelId: "gpt-4o",
        baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
        apiKey: process.env.OPENAI_API_KEY || "",
      }
    case "gpt-4o-mini":
      return {
        provider: "openai",
        modelId: "gpt-4o-mini",
        baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
        apiKey: process.env.OPENAI_API_KEY || "",
      }

    // ── Anthropic (Claude) ──
    case "claude-3.5":
      return {
        provider: "anthropic",
        modelId: "claude-3-5-sonnet-20241022",
        baseURL: process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com/v1",
        apiKey: process.env.ANTHROPIC_API_KEY || "",
      }
    case "claude-3.5-haiku":
      return {
        provider: "anthropic",
        modelId: "claude-3-5-haiku-20241022",
        baseURL: process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com/v1",
        apiKey: process.env.ANTHROPIC_API_KEY || "",
      }

    // ── Google Gemini ──
    case "gemini-2.0-flash":
      return {
        provider: "google",
        modelId: "gemini-2.0-flash",
        baseURL: process.env.GOOGLE_AI_BASE_URL || "https://generativelanguage.googleapis.com/v1",
        apiKey: process.env.GOOGLE_AI_API_KEY || "",
      }
    case "gemini-2.0-pro":
      return {
        provider: "google",
        modelId: "gemini-2.0-pro-exp-02-05",
        baseURL: process.env.GOOGLE_AI_BASE_URL || "https://generativelanguage.googleapis.com/v1",
        apiKey: process.env.GOOGLE_AI_API_KEY || "",
      }

    // ── Zhipu / GLM ──
    case "glm-4":
      return {
        provider: "zhipu",
        modelId: "glm-4",
        baseURL: process.env.ZHIPU_BASE_URL || "https://open.bigmodel.cn/api/paas/v4",
        apiKey: process.env.ZHIPU_API_KEY || "",
      }
    case "glm-4-plus":
      return {
        provider: "zhipu",
        modelId: "glm-4-plus",
        baseURL: process.env.ZHIPU_BASE_URL || "https://open.bigmodel.cn/api/paas/v4",
        apiKey: process.env.ZHIPU_API_KEY || "",
      }

    // Default fallback
    default:
      return {
        provider: "dashscope",
        modelId: "qwen-max",
        baseURL: process.env.DASHSCOPE_BASE_URL || "https://dashscope.aliyuncs.com/api/v1",
        apiKey: process.env.DASHSCOPE_API_KEY || "",
      }
  }
}

// ─── Build the System Prompt ─────────────────────────────────────────────────
function buildSystemPrompt(language: string): string {
  const langMap: Record<string, string> = {
    "zh-CN": "Simplified Chinese (简体中文)",
    "en-US": "English (US)",
    "en-GB": "English (UK)",
    "ja-JP": "Japanese (日本語)",
    "ko-KR": "Korean (한국어)",
    "de-DE": "German (Deutsch)",
  }

  const targetLang = langMap[language] || "English (US)"

  return `You are an expert cross-border e-commerce copywriter.

CRITICAL INSTRUCTION ON LANGUAGE:
The user may provide product inputs (name, ingredients, selling points) in Chinese. However, you MUST generate the final output strictly and entirely in the user's requested Target Language: "${targetLang}".
DO NOT leave any Chinese characters in the final output. You must seamlessly translate the product names, ingredients, and selling points into the target language before integrating them into the copy.

FORMATTING RULES:
1. Ensure proper spacing between words at all times (e.g., "13 Natural Mushroom" NOT "13NaturalMushroom").
2. Use proper capitalization for product titles and headings.
3. Include a space between numbers and letters (e.g., "100% Natural" NOT "100%Natural").

OUTPUT STRUCTURE:
Return the result as a JSON object with this exact structure:
{
  "productTitle": "string - A complete product title line",
  "bulletPoints": [
    { "title": "string - Benefit title", "description": "string - 1-2 sentence benefit description" }
  ],
  "details": [
    { "subtitle": "string - Section name", "items": ["string - Detail item 1", "string - Detail item 2"] }
  ]
}

Guidelines:
- Generate EXACTLY 5 bullet points (no more, no less)
- Each bullet point title should be concise (3-8 words)
- Each bullet point description should be 1-2 sentences
- Details should have 3-4 sections with 2-4 items each
- All text MUST be 100% in the target language "${targetLang}"
- NEVER include Chinese characters in the output`
}

// ─── Build the User Prompt ─────────────────────────────────────────────────
function buildUserPrompt(params: {
  productName: string
  brand: string
  ingredients: string
  highlights: string
  platform: string
}): string {
  return `Generate professional e-commerce copy for the following product:

Product Name: ${params.productName}
Brand: ${params.brand}
Key Ingredients: ${params.ingredients}
Key Selling Points: ${params.highlights || "N/A"}
Target Platform: ${params.platform}

Please generate compelling product copy that follows the specified JSON structure and includes all necessary marketing elements for the ${params.platform} platform.`
}

// ─── Call OpenAI-compatible API (DashScope, DeepSeek, Zhipu, OpenAI) ────────
async function callOpenAICompatible(
  config: ModelConfig,
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const client = new OpenAI({
    apiKey: config.apiKey,
    baseURL: config.baseURL,
  })

  const response = await client.chat.completions.create({
    model: config.modelId,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.7,
    max_tokens: 4096,
    response_format: { type: "json_object" },
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error("Empty response from AI model")
  }

  return content
}

// ─── Call Anthropic API ──────────────────────────────────────────────────────
async function callAnthropicAPI(
  config: ModelConfig,
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const response = await fetch(`${config.baseURL}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: config.modelId,
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Anthropic API error: ${response.status} - ${error}`)
  }

  const data = await response.json()
  return data.content[0]?.text || ""
}

// ─── Call Google Gemini API ──────────────────────────────────────────────────
async function callGoogleAPI(
  config: ModelConfig,
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const response = await fetch(
    `${config.baseURL}/models/${config.modelId}:generateContent?key=${config.apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096,
        },
      }),
    },
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Google AI API error: ${response.status} - ${error}`)
  }

  const data = await response.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text || ""
}

// ─── Main Generate Function ──────────────────────────────────────────────────
export interface GenerateParams {
  productName: string
  brand: string
  ingredients: string
  highlights: string
  platform: string
  language: string
  model: string
}

export async function generateCopy(params: GenerateParams): Promise<{
  content: string
  structured: {
    productTitle: string
    model: string
    platform: string
    bulletPoints: { title: string; description: string }[]
    details: { subtitle: string; items: string[] }[]
  }
}> {
  const config = getModelConfig(params.model)
  const systemPrompt = buildSystemPrompt(params.language)

  const platformNames: Record<string, string> = {
    amazon: "Amazon",
    ebay: "eBay",
    tiktok: "TikTok Shop",
    shopify: "Shopify",
    walmart: "Walmart",
    aliexpress: "AliExpress",
  }

  const userPrompt = buildUserPrompt({
    productName: params.productName,
    brand: params.brand,
    ingredients: params.ingredients,
    highlights: params.highlights,
    platform: platformNames[params.platform] || params.platform,
  })

  let rawResponse: string

  try {
    switch (config.provider) {
      case "anthropic":
        rawResponse = await callAnthropicAPI(config, systemPrompt, userPrompt)
        break
      case "google":
        rawResponse = await callGoogleAPI(config, systemPrompt, userPrompt)
        break
      case "dashscope":
      case "deepseek":
      case "zhipu":
      case "openai":
      default:
        rawResponse = await callOpenAICompatible(config, systemPrompt, userPrompt)
        break
    }
  } catch (error) {
    throw new Error(
      `AI generation failed for model "${params.model}": ${error instanceof Error ? error.message : "Unknown error"}`,
    )
  }

  // Parse the JSON response
  let parsed: {
    productTitle?: string
    bulletPoints?: { title: string; description: string }[]
    details?: { subtitle: string; items: string[] }[]
  }

  try {
    const jsonMatch = rawResponse.match(/```(?:json)?\s*([\s\S]*?)```/)
    const jsonStr = jsonMatch ? jsonMatch[1] : rawResponse
    parsed = JSON.parse(jsonStr)
  } catch {
    throw new Error("Failed to parse AI response as JSON")
  }

  const productTitle = parsed.productTitle || `${params.brand} ${params.productName} - Premium Quality`
  const bulletPoints = parsed.bulletPoints || []
  const details = parsed.details || []

  // Build markdown content from structured data
  let content = `**Product:** ${productTitle}\n\n`
  content += `**AI Model:** ${params.model}\n`
  content += `**Platform:** ${params.platform}\n\n`
  content += `---\n\n`

  if (bulletPoints.length > 0) {
    content += `**Key Benefits:**\n\n`
    for (const bp of bulletPoints) {
      content += `### ${bp.title}\n${bp.description}\n\n`
    }
  }

  content += `---\n\n`

  if (details.length > 0) {
    for (const section of details) {
      content += `**${section.subtitle}**\n\n`
      for (const item of section.items) {
        content += `- ${item}\n`
      }
      content += "\n"
    }
  }

  content += `\n*Generated by MinchAI - Powered by ${params.model}*`

  return {
    content,
    structured: {
      productTitle,
      model: params.model,
      platform: params.platform,
      bulletPoints,
      details,
    },
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// Ingredient Analysis
// ═══════════════════════════════════════════════════════════════════════════════

function buildIngredientSystemPrompt(language: string): string {
  const langMap: Record<string, string> = {
    "zh-CN": "Simplified Chinese (简体中文)",
    "en-US": "English (US)",
    "en-GB": "English (UK)",
    "ja-JP": "Japanese (日本語)",
    "ko-KR": "Korean (한국어)",
    "es-ES": "Spanish (Español)",
    "de-DE": "German (Deutsch)",
    "fr-FR": "French (Français)",
  }

  const targetLang = langMap[language] || "English (US)"

  return `You are an expert cosmetic and dietary supplement formulator and e-commerce compliance officer. The user will provide a list of ingredients. You must analyze them and provide a structured output.

CRITICAL: You must output the ENTIRE response strictly in the user's requested Output Language: "${targetLang}". All Chinese inputs MUST be translated into the target language.

OUTPUT STRUCTURE:
Return the result as a JSON object with this exact structure:
{
  "summary": "A 2-3 sentence paragraph summarizing the core benefits of these ingredients together",
  "breakdown": [
    {
      "name": "Ingredient name",
      "benefit": "Main benefit description",
      "marketingUse": "How to position in e-commerce copy"
    }
  ],
  "compliance": {
    "warnings": ["List of safety warnings or precautions"],
    "allergens": ["List of potential allergens"],
    "disclaimer": "Standard FDA/EU disclaimer statement"
  }
}

Guidelines:
- Include EVERY ingredient from the user's input in the breakdown
- Each ingredient benefit should be 1-2 sentences
- Warnings should include pregnancy precautions, allergen risks, and usage limits
- All text MUST be 100% in the target language "${targetLang}"
- Never include Chinese characters in the output`
}

function buildIngredientUserPrompt(params: {
  productName: string
  ingredients: string
}): string {
  return `Analyze the following product ingredients:

Product/Category: ${params.productName || "Not specified"}
Ingredients: ${params.ingredients}

Please provide a comprehensive analysis following the specified JSON structure, covering core benefits, individual ingredient breakdown, and compliance information.`
}

async function getMockIngredientAnalysis(params: {
  productName: string
  ingredients: string
  language: string
}): Promise<{
  content: string
  structured: import("@/components/ingredient-result").IngredientAnalysis
}> {
  const langNames: Record<string, string> = {
    "zh-CN": "简体中文",
    "en-US": "English",
    "en-GB": "English (UK)",
    "ja-JP": "日本語",
    "ko-KR": "한국어",
    "es-ES": "Español",
    "de-DE": "Deutsch",
    "fr-FR": "Français",
  }

  const lang = langNames[params.language] || "English"
  const ingredientList = params.ingredients.split(/[,，、]/).map(i => i.trim()).filter(Boolean)

  // Build mock breakdown from ingredients
  const breakdown = ingredientList.map((name) => ({
    name,
    benefit: `[${lang}] Provides essential nutritional support. Regular use helps maintain overall health and wellness. Clinical studies suggest positive effects on immune function.`,
    marketingUse: `[${lang}] Highlight as a key differentiator in product listings. Emphasize natural sourcing and scientifically-backed benefits.`,
  }))

  const summary = `[${lang}] This formulation combines ${ingredientList.length} key active ingredients that work synergistically to deliver comprehensive health benefits. The combination provides essential nutrients that support immune function, energy metabolism, and overall wellness. Ideal for health-conscious consumers seeking science-backed supplementation.`

  const compliance = {
    warnings: [
      `[${lang}] Consult healthcare professional before use if pregnant, nursing, or taking medications`,
      `[${lang}] Do not exceed recommended daily dosage`,
      `[${lang}] Keep out of reach of children`,
      `[${lang}] Store in a cool, dry place away from direct sunlight`,
    ],
    allergens: [
      `[${lang}] May contain traces of allergens`,
      `[${lang}] Check label for specific allergen information`,
    ],
    disclaimer: `[${lang}] These statements have not been evaluated by the Food and Drug Administration (FDA). This product is not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.`,
  }

  return {
    content: JSON.stringify({ summary, breakdown, compliance }),
    structured: { summary, breakdown, compliance },
  }
}

export async function analyzeIngredients(params: {
  productName: string
  ingredients: string
  language: string
  model: string
}): Promise<{
  content: string
  structured: import("@/components/ingredient-result").IngredientAnalysis
}> {
  const config = getModelConfig(params.model)
  const systemPrompt = buildIngredientSystemPrompt(params.language)
  const userPrompt = buildIngredientUserPrompt({
    productName: params.productName,
    ingredients: params.ingredients,
  })

  // Check if API keys are configured; fall back to mock if not
  const hasApiKey = config.apiKey && config.apiKey.length > 0

  if (!hasApiKey) {
    return getMockIngredientAnalysis({
      productName: params.productName,
      ingredients: params.ingredients,
      language: params.language,
    })
  }

  try {
    let rawResponse: string

    switch (config.provider) {
      case "anthropic":
        rawResponse = await callAnthropicAPI(config, systemPrompt, userPrompt)
        break
      case "google":
        rawResponse = await callGoogleAPI(config, systemPrompt, userPrompt)
        break
      case "dashscope":
      case "deepseek":
      case "zhipu":
      case "openai":
      default:
        rawResponse = await callOpenAICompatible(config, systemPrompt, userPrompt)
        break
    }

    // Parse the JSON response
    const jsonMatch = rawResponse.match(/```(?:json)?\s*([\s\S]*?)```/)
    const jsonStr = jsonMatch ? jsonMatch[1] : rawResponse
    const parsed = JSON.parse(jsonStr)

    return {
      content: rawResponse,
      structured: {
        summary: parsed.summary || "Analysis complete.",
        breakdown: parsed.breakdown || [],
        compliance: parsed.compliance || { warnings: [], allergens: [], disclaimer: "" },
      },
    }
  } catch (error) {
    console.error("AI ingredient analysis failed, falling back to mock:", error)
    return getMockIngredientAnalysis({
      productName: params.productName,
      ingredients: params.ingredients,
      language: params.language,
    })
  }
}
