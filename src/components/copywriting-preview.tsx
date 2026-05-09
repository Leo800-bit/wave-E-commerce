"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Copy, Check } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { motion } from "framer-motion"

interface GeneratedResult {
  productTitle: string
  bulletPoints: { title: string; description: string }[]
  details: { subtitle: string; items: string[] }[]
  model: string
  platform: string
}

interface CopywritingPreviewProps {
  content: string | null
  isGenerating: boolean
  generatedResult: GeneratedResult | null
}

function SkeletonBlock({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="skeleton-shimmer h-5 w-3/4" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton-shimmer h-3.5 w-full" style={{ width: `${85 - i * 15}%` }} />
      ))}
    </div>
  )
}

function SkeletonPreview() {
  return (
    <Card className="glass-card overflow-hidden rounded-2xl h-full">
      <CardHeader className="border-b border-white/10 bg-gradient-to-r from-indigo-50/60 to-blue-50/60">
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer w-7 h-7 rounded-lg" />
          <div className="skeleton-shimmer h-5 w-32" />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <SkeletonBlock lines={2} />
        <div className="space-y-2">
          <div className="skeleton-shimmer h-4 w-24" />
          <div className="skeleton-shimmer h-3.5 w-full" />
          <div className="skeleton-shimmer h-3.5 w-11/12" />
          <div className="skeleton-shimmer h-3.5 w-4/5" />
        </div>
        <div className="space-y-2">
          <div className="skeleton-shimmer h-4 w-28" />
          <div className="skeleton-shimmer h-3.5 w-full" />
          <div className="skeleton-shimmer h-3.5 w-5/6" />
          <div className="skeleton-shimmer h-3.5 w-3/4" />
        </div>
        <div className="space-y-2">
          <div className="skeleton-shimmer h-4 w-20" />
          <div className="skeleton-shimmer h-3.5 w-full" />
          <div className="skeleton-shimmer h-3.5 w-4/5" />
        </div>
      </CardContent>
    </Card>
  )
}

function EmptyState() {
  return (
      <Card className="glass-card overflow-hidden rounded-3xl h-full">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="p-4 rounded-2xl bg-primary/10 mb-4"
          >
            <FileText className="w-12 h-12 text-primary/40" strokeWidth={1.5} />
          </motion.div>
          <p className="text-sm text-muted-foreground font-normal">填写商品信息后点击生成</p>
        </CardContent>
      </Card>
  )
}

export function CopywritingPreview({ content, isGenerating, generatedResult }: CopywritingPreviewProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!content) return
    await navigator.clipboard.writeText(content)
    setCopied(true)
    toast.success("已复制到剪贴板", {
      description: "文案内容已成功复制，可粘贴到目标平台使用",
      duration: 2000,
    })
    setTimeout(() => setCopied(false), 2000)
  }

  // Loading state: Skeleton
  if (isGenerating) {
    return <SkeletonPreview />
  }

  // Empty state
  if (!content) {
    return <EmptyState />
  }

  // Use structured result if available
  const result = generatedResult

  // Stagger animation for content sections
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <Card className="glass-card overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-white/10 bg-gradient-to-r from-indigo-50/60 to-blue-50/60">
          <div className="flex items-center justify-between">
            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-md">
                <FileText className="w-4 h-4" />
              </div>
              <CardTitle className="text-base font-bold text-gray-900">
                {result?.productTitle || "生成结果"}
              </CardTitle>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="text-xs gap-1.5 rounded-lg border-gray-200/80 bg-white/70 hover:bg-white"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" strokeWidth={2} />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                    复制
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {result ? (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              {/* Bullet Points */}
              {result.bulletPoints && result.bulletPoints.length > 0 && (
                <motion.div variants={itemVariants} className="space-y-4">
                  {result.bulletPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="border-l-4 border-blue-500 bg-blue-50/50 rounded-r-xl p-4 hover:bg-blue-50/70 transition-colors"
                    >
                      <p className="font-semibold text-gray-900 text-sm">
                        <span className="font-mono text-blue-600 mr-2">0{index + 1}</span>
                        {point.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-1 font-normal leading-relaxed">{point.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Details Sections */}
              {result.details && result.details.length > 0 && (
                <motion.div variants={itemVariants} className="space-y-4 pt-2">
                  {result.details.map((section, idx) => (
                    <div key={idx}>
                      <h4 className="text-sm font-semibold text-gray-800 mb-2">{section.subtitle}</h4>
                      <ul className="space-y-1.5">
                        {section.items.map((item, i) => (
                          <li key={i} className="text-sm text-gray-600 font-normal flex items-start gap-2">
                            <span className="text-indigo-400 mt-1 shrink-0">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Model & Platform Tags */}
              <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2 border-t border-gray-100/50">
                <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2.5 py-1 rounded-lg">
                  {result.model}
                </span>
                <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2.5 py-1 rounded-lg">
                  {result.platform}
                </span>
              </motion.div>
            </motion.div>
          ) : (
            /* Fallback: plain Markdown text */
            <motion.div variants={itemVariants}>
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-normal leading-relaxed">
                  {content}
                </pre>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
