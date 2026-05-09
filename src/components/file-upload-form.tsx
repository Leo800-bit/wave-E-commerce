"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Select } from "@/components/ui/select"
import { UploadCloud, FileText, X, Cpu, Target } from "lucide-react"
import { useState, useRef, useCallback } from "react"
import { motion } from "framer-motion"

export interface FormData {
  file: File | null
  extractionTarget: string
  model: string
}

interface FileUploadFormProps {
  onExtract: (data: FormData) => void
  isExtracting: boolean
}

export function FileUploadForm({ onExtract, isExtracting }: FileUploadFormProps) {
  const [file, setFile] = useState<File | null>(null)
  const [extractionTarget, setExtractionTarget] = useState("")
  const [model, setModel] = useState("gpt-4o")
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((f: File) => {
    const maxSize = 10 * 1024 * 1024
    if (f.size > maxSize) {
      alert("文件大小超过 10MB 限制，请选择较小的文件。")
      return
    }
    const validTypes = ["image/jpeg", "image/png", "application/pdf"]
    if (!validTypes.includes(f.type)) {
      alert("仅支持 JPG/PNG 图片或 PDF 文档。")
      return
    }
    setFile(f)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) handleFile(droppedFile)
    },
    [handleFile],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) handleFile(selected)
  }

  const removeFile = () => {
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return
    onExtract({ file, extractionTarget, model })
  }

  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10 text-primary">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-lg">产品文件识别</CardTitle>
            <p className="text-sm text-muted-foreground font-light mt-0.5">上传产品文件，AI 将自动识别并提取结构与内容</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dropzone */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <UploadCloud className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              上传文件
              <span className="text-destructive">*</span>
            </label>

            {file ? (
              /* File Selected State */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-2xl bg-black/5 dark:bg-white/5 p-5"
              >
                <button
                  type="button"
                  onClick={removeFile}
                  className="absolute top-3 right-3 p-1 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-full bg-primary/10 text-primary">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Empty Dropzone */
              <motion.div
                whileHover={{ scale: 1.005 }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={handleClick}
                className={`rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-500 ${
                  isDragOver
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/20 hover:border-muted-foreground/30 bg-black/[0.02] dark:bg-white/[0.02]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="hidden"
                  onChange={handleFileSelect}
                />
                <div className="flex flex-col items-center gap-3">
                  <div className={`p-4 rounded-full transition-colors ${isDragOver ? "bg-primary/10 text-primary" : "bg-black/5 dark:bg-white/5 text-muted-foreground"}`}>
                    <UploadCloud className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-medium text-foreground/70">
                    拖拽文件到此处，或点击上传
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    支持图片 (JPG/PNG) 或 PDF 文档，最大 10MB
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* 提取目标 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Target className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              提取目标
              <span className="text-xs text-muted-foreground/60 font-normal">（可选）</span>
            </label>
            <Select
              value={extractionTarget}
              onChange={(e) => setExtractionTarget(e.target.value)}
            >
              <option value="" disabled>提取全部内容</option>
              <option value="full">提取全文</option>
              <option value="ingredients">仅提取成分表</option>
              <option value="specs">仅提取产品规格</option>
            </Select>
          </div>

          {/* AI 模型 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Cpu className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              AI 模型
            </label>
            <Select
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="gpt-4o">GPT-4o（推荐，支持多模态视觉）</option>
              <option value="gpt-4o-mini">GPT-4o Mini</option>
              <option value="qwen-max">Qwen Max（阿里云·通义千问）</option>
              <option value="qwen-turbo">Qwen Turbo（阿里云·通义千问）</option>
              <option value="deepseek">DeepSeek V3</option>
              <option value="deepseek-v4-pro">DeepSeek V4 Pro（推荐，支持多模态视觉）</option>
              <option value="claude-3.5">Claude 3.5 Sonnet</option>
            </Select>
          </div>

          {/* 识别按钮 */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold tracking-wide bg-gradient-to-r from-primary to-indigo-400 hover:from-primary/90 hover:to-indigo-400/90 text-primary-foreground shadow-lg shadow-primary/20"
              disabled={isExtracting || !file}
            >
              {isExtracting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  识别中...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  🔍 开始识别
                </span>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  )
}
