"use client"

import { Copy, Check, Sparkles } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ResultCardProps {
  title: string
  children: React.ReactNode
  onCopy?: () => void
  copyContent?: string
  isLoading?: boolean
}

export function ResultCard({ title, children, copyContent, isLoading }: ResultCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!copyContent) return
    try {
      await navigator.clipboard.writeText(copyContent)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = copyContent
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-border/50 overflow-hidden glass-card"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/50 bg-gradient-to-r from-primary/5 to-primary/3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" strokeWidth={1.5} />
          <span className="text-sm font-bold text-foreground">{title}</span>
        </div>
        {copyContent && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card/80 border border-border/60 hover:bg-card hover:border-border transition-all text-xs font-medium text-muted-foreground shadow-sm"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-green-600">已复制</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  一键复制
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </div>
      {/* Section Body */}
      <div className="px-5 py-5">
        {isLoading ? (
          <div className="space-y-3">
            <div className="skeleton-shimmer h-4 w-3/4" />
            <div className="skeleton-shimmer h-4 w-full" />
            <div className="skeleton-shimmer h-4 w-5/6" />
            <div className="skeleton-shimmer h-4 w-2/3" />
          </div>
        ) : (
          children
        )}
      </div>
    </motion.div>
  )
}
