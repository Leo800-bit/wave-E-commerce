"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileSearch, Copy, Check, ArrowRight } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

interface FileRecognitionResultProps {
  result: string | null
  isExtracting: boolean
  fileName?: string
}

export function FileRecognitionResult({ result, isExtracting, fileName }: FileRecognitionResultProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Empty state
  if (!result && !isExtracting) {
    return (
      <Card className="glass-card overflow-hidden rounded-2xl h-full">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="p-4 rounded-2xl bg-indigo-50 mb-4"
          >
            <FileSearch className="w-12 h-12 text-indigo-300" strokeWidth={1.5} />
          </motion.div>
          <p className="text-sm text-gray-400">上传文件并点击识别后，结果将在此展示</p>
        </CardContent>
      </Card>
    )
  }

  // Loading state
  if (isExtracting) {
    return (
      <Card className="glass-card overflow-hidden rounded-2xl h-full">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="p-4 rounded-2xl bg-indigo-50 mb-4"
          >
            <FileSearch className="w-10 h-10 text-indigo-400" strokeWidth={1.5} />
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="glass-card overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-white/10 bg-gradient-to-r from-indigo-50/60 to-blue-50/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-md">
                <FileSearch className="w-4 h-4" />
              </div>
              <CardTitle className="text-base font-bold text-gray-900">
                {fileName ? `${fileName} — 识别结果` : "识别结果"}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-xs gap-1.5 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg"
                >
                  <Link href="/">
                    <ArrowRight className="w-3.5 h-3.5" />
                    导入到文案生成
                  </Link>
                </Button>
              </motion.div>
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
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {/* Blue emphasis line block */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="border-l-4 border-indigo-500 bg-gradient-to-r from-indigo-50/60 to-transparent rounded-r-xl p-4 mb-4"
          >
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">文件内容预览</p>
            <p className="text-xs text-gray-400">已成功提取以下内容，可根据需要复制或导入文案生成</p>
          </motion.div>

          {/* Read-only textarea for the extracted text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.3 }}
          >
            <textarea
              readOnly
              value={result}
              className="w-full min-h-[280px] p-4 text-sm text-gray-800 leading-relaxed border border-gray-200/80 rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none custom-scrollbar"
              style={{ fontFamily: "inherit" }}
            />
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
