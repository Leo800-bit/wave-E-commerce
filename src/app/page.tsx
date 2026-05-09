"use client"

import { CopywritingForm } from "@/components/copywriting-form"
import { CopywritingPreview } from "@/components/copywriting-preview"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface GeneratedResult {
  productTitle: string
  bulletPoints: { title: string; description: string }[]
  details: { subtitle: string; items: string[] }[]
  model: string
  platform: string
}

export default function Home() {
  const [generatedContent, setGeneratedContent] = useState<string | null>(null)
  const [generatedResult, setGeneratedResult] = useState<GeneratedResult | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async (formData: {
    productName: string
    brand: string
    ingredients: string
    highlights: string
    platform: string
    language: string
    model: string
  }) => {
    setIsGenerating(true)
    setGeneratedContent(null)
    setGeneratedResult(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      setGeneratedContent(data.content)
      setGeneratedResult(data.structured || null)
    } catch (error) {
      console.error("生成失败:", error)
      setGeneratedContent("生成失败，请稍后重试。")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-foreground tracking-tight">文案生成</h1>
        <p className="text-sm text-muted-foreground mt-1 font-normal">快速生成电商产品营销文案，提升转化率</p>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <CopywritingForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <CopywritingPreview
              key={isGenerating ? "loading" : generatedContent ? "result" : "empty"}
              content={generatedContent}
              isGenerating={isGenerating}
              generatedResult={generatedResult}
            />
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}
