"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Sparkles, Package, Building2, FileText, Globe, Languages, Cpu, Beaker } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"

interface FormData {
  productName: string
  brand: string
  ingredients: string
  highlights: string
  platform: string
  language: string
  model: string
}

interface CopywritingFormProps {
  onGenerate: (data: FormData) => void
  isGenerating: boolean
}

export function CopywritingForm({ onGenerate, isGenerating }: CopywritingFormProps) {
  const [formData, setFormData] = useState<FormData>({
    productName: "",
    brand: "",
    ingredients: "",
    highlights: "",
    platform: "",
    language: "",
    model: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onGenerate(formData)
  }

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10 text-primary">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-lg">输入商品信息</CardTitle>
            <p className="text-sm text-muted-foreground font-light mt-0.5">填写产品详情，AI 将为您生成优质文案</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 商品名称 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Package className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              商品名称
            </label>
            <Input
              placeholder="请输入商品名称..."
              value={formData.productName}
              onChange={(e) => updateField("productName", e.target.value)}
              required
            />
          </div>

          {/* 品牌/代码 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Building2 className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              品牌/代码
            </label>
            <Input
              placeholder="手动输入品牌或产品代码..."
              value={formData.brand}
              onChange={(e) => updateField("brand", e.target.value)}
            />
          </div>

          {/* 核心成分 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Beaker className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              核心成分
            </label>
            <Input
              placeholder="如：Hyaluronic Acid, Vitamin C, Collagen..."
              value={formData.ingredients}
              onChange={(e) => updateField("ingredients", e.target.value)}
            />
          </div>

          {/* 核心卖点 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <FileText className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              核心卖点
            </label>
            <Textarea
              placeholder="请输入产品的核心卖点，每行一个..."
              value={formData.highlights}
              onChange={(e) => updateField("highlights", e.target.value)}
            />
          </div>

          {/* 目标平台 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Globe className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              目标平台
            </label>
            <Select
              value={formData.platform}
              onChange={(e) => updateField("platform", e.target.value)}
              required
            >
              <option value="" disabled>选择平台</option>
              <option value="amazon">Amazon</option>
              <option value="ebay">eBay</option>
              <option value="tiktok">TikTok Shop</option>
              <option value="shopify">Shopify</option>
              <option value="walmart">Walmart</option>
              <option value="aliexpress">AliExpress</option>
            </Select>
          </div>

          {/* 输出语言和 AI 模型 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                <Languages className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                输出语言
              </label>
              <Select
                value={formData.language}
                onChange={(e) => updateField("language", e.target.value)}
                required
              >
                <option value="" disabled>选择语言</option>
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="ja-JP">日本語</option>
                <option value="ko-KR">한국어</option>
                <option value="de-DE">Deutsch</option>
              </Select>
            </div>

            <div className="space-y-2.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                <Cpu className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                AI 模型
              </label>
              <Select
                value={formData.model}
                onChange={(e) => updateField("model", e.target.value)}
              >
                <option value="" disabled>选择模型</option>
                <option value="qwen-max">Qwen Max（阿里云·通义千问）</option>
                <option value="qwen-turbo">Qwen Turbo（阿里云·通义千问）</option>
                <option value="deepseek">DeepSeek V3</option>
                <option value="deepseek-v4-pro">DeepSeek V4 Pro</option>
                <option value="deepseek-v4-flash">DeepSeek V4 Flash</option>
                <option value="deepseek-r1">DeepSeek R1</option>
                <option value="gpt-4o">GPT-4o</option>
                <option value="gpt-4o-mini">GPT-4o Mini</option>
                <option value="claude-3.5">Claude 3.5 Sonnet</option>
                <option value="claude-3.5-haiku">Claude 3.5 Haiku</option>
                <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                <option value="glm-4">GLM-4（智谱 AI）</option>
              </Select>
            </div>
          </div>

          {/* 生成按钮 */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold tracking-wide bg-gradient-to-r from-primary to-indigo-400 hover:from-primary/90 hover:to-indigo-400/90 text-primary-foreground shadow-lg shadow-primary/20"
              disabled={isGenerating || !formData.productName || !formData.platform || !formData.language}
            >
              {isGenerating ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>生成中...</span>
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  🚀 开始生成
                </span>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  )
}
