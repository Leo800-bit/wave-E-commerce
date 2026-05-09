"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FlaskConical, AlertTriangle, CheckCircle2, Copy, Check } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export interface IngredientAnalysis {
  summary: string
  breakdown: {
    name: string
    benefit: string
    marketingUse: string
  }[]
  compliance: {
    warnings: string[]
    allergens: string[]
    disclaimer: string
  }
}

interface IngredientResultProps {
  result: IngredientAnalysis | null
  isAnalyzing: boolean
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export function IngredientResult({ result, isAnalyzing }: IngredientResultProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!result) return
    const text = `## Core Benefits\n${result.summary}\n\n## Ingredient Breakdown\n${result.breakdown.map(i => `- **${i.name}**: ${i.benefit} → ${i.marketingUse}`).join("\n")}\n\n## Compliance & Safety\n**Warnings:** ${result.compliance.warnings.join("; ")}\n**Allergens:** ${result.compliance.allergens.join("; ")}\n${result.compliance.disclaimer}`
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Empty state
  if (!result && !isAnalyzing) {
    return (
      <Card className="glass-card overflow-hidden rounded-2xl h-full">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="p-4 rounded-2xl bg-indigo-50 mb-4"
          >
            <FlaskConical className="w-12 h-12 text-indigo-300" strokeWidth={1.5} />
          </motion.div>
          <p className="text-sm text-gray-400">输入成分信息后点击分析，结果将在此展示</p>
        </CardContent>
      </Card>
    )
  }

  // Loading state
  if (isAnalyzing) {
    return (
      <Card className="glass-card overflow-hidden rounded-2xl h-full">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="p-4 rounded-2xl bg-indigo-50 mb-4"
          >
            <FlaskConical className="w-10 h-10 text-indigo-400" strokeWidth={1.5} />
          </motion.div>
          <div className="space-y-2">
            <div className="skeleton-shimmer h-4 w-48 mx-auto" />
            <div className="skeleton-shimmer h-3 w-32 mx-auto" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) return null

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <Card className="glass-card overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-white/10 bg-gradient-to-r from-indigo-50/60 to-blue-50/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-md">
                <FlaskConical className="w-4 h-4" />
              </div>
              <CardTitle className="text-base font-bold text-gray-900">分析结果</CardTitle>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="text-xs gap-1.5 rounded-lg border-gray-200/60 bg-white/70 hover:bg-white transition-all"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-green-500" />
                      已复制
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      一键复制
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Block 1: Core Benefits */}
          <motion.div variants={itemVariants} className="border-l-4 border-indigo-500 bg-gradient-to-r from-indigo-50/60 to-transparent rounded-r-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-gray-900">核心功效总结</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{result.summary}</p>
          </motion.div>

          {/* Block 2: Ingredient Breakdown */}
          <motion.div variants={itemVariants}>
            <h3 className="text-sm font-bold text-gray-900 mb-3">成分逐项解析</h3>
            <div className="space-y-3">
              {result.breakdown.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="border border-gray-100/80 rounded-xl p-4 hover:border-gray-200 hover:shadow-sm transition-all bg-white/50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 mb-1">{item.name}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed mb-2">{item.benefit}</p>
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 text-xs font-medium">
                        <span>电商文案建议：</span>
                        {item.marketingUse}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Block 3: Compliance & Safety */}
          <motion.div variants={itemVariants} className="border-l-4 border-amber-500 bg-gradient-to-r from-amber-50/60 to-transparent rounded-r-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-gray-900">合规与禁忌提示</h3>
            </div>

            {result.compliance.warnings.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">注意事项</p>
                <ul className="space-y-1">
                  {result.compliance.warnings.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                      <span>•</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.compliance.allergens.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">潜在过敏原</p>
                <div className="flex flex-wrap gap-1.5">
                  {result.compliance.allergens.map((a, i) => (
                    <span key={i} className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium bg-red-100 text-red-700">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-gray-400 italic mt-2">{result.compliance.disclaimer}</p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
