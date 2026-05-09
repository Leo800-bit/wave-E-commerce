"use client"

import { IngredientForm, FormData } from "@/components/ingredient-form"
import { IngredientResult, IngredientAnalysis } from "@/components/ingredient-result"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function IngredientPage() {
  const [result, setResult] = useState<IngredientAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async (formData: FormData) => {
    setIsAnalyzing(true)
    setResult(null)

    try {
      const res = await fetch("/api/analyze-ingredient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      setResult(data.structured || null)
    } catch (error) {
      console.error("分析失败:", error)
    } finally {
      setIsAnalyzing(false)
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
        <h1 className="text-2xl font-bold text-foreground tracking-tight">成分分析</h1>
        <p className="text-sm text-muted-foreground mt-1 font-normal">深入分析产品成分，识别功效与合规风险</p>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <IngredientForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <IngredientResult
              key={isAnalyzing ? "loading" : result ? "result" : "empty"}
              result={result}
              isAnalyzing={isAnalyzing}
            />
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}
