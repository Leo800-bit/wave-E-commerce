"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Beaker, Search, FileText, AlertTriangle } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"

export interface FormData {
  ingredientList: string
  productType: string
  concerns: string
}

interface IngredientFormProps {
  onAnalyze: (data: FormData) => void
  isAnalyzing: boolean
}

export function IngredientForm({ onAnalyze, isAnalyzing }: IngredientFormProps) {
  const [formData, setFormData] = useState<FormData>({
    ingredientList: "",
    productType: "",
    concerns: "",
  })

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAnalyze(formData)
  }

  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10 text-primary">
            <Beaker className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-lg">成分分析</CardTitle>
            <p className="text-sm text-muted-foreground font-light mt-0.5">输入产品成分表，AI 将为您进行安全性与功效分析</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 成分列表 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <FileText className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              成分列表
            </label>
            <Textarea
              placeholder="请输入产品成分，用逗号或换行分隔&#10;例如：Water, Glycerin, Hyaluronic Acid, Niacinamide..."
              value={formData.ingredientList}
              onChange={(e) => updateField("ingredientList", e.target.value)}
              className="min-h-[140px]"
              required
            />
            <p className="text-xs text-muted-foreground/60 font-light">支持 INCI 标准名称或常见商品名</p>
          </div>

          {/* 产品类型 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <Search className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              产品类型
            </label>
            <Select
              value={formData.productType}
              onChange={(e) => updateField("productType", e.target.value)}
            >
              <option value="" disabled>选择产品类型（选填）</option>
              <option value="facial-cleanser">洁面乳</option>
              <option value="toner">爽肤水</option>
              <option value="serum">精华液</option>
              <option value="moisturizer">面霜/乳液</option>
              <option value="sunscreen">防晒霜</option>
              <option value="mask">面膜</option>
              <option value="body-lotion">身体乳</option>
              <option value="other">其他</option>
            </Select>
          </div>

          {/* 关注点 */}
          <div className="space-y-2.5">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <AlertTriangle className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              重点关注
            </label>
            <Select
              value={formData.concerns}
              onChange={(e) => updateField("concerns", e.target.value)}
            >
              <option value="" disabled>选择关注点（选填）</option>
              <option value="safety">安全性评估</option>
              <option value="efficacy">功效分析</option>
              <option value="allergen">致敏成分筛查</option>
              <option value="compatibility">成分相容性</option>
              <option value="regulation">合规性检查</option>
            </Select>
          </div>

          {/* 分析按钮 */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold tracking-wide bg-gradient-to-r from-primary to-indigo-400 hover:from-primary/90 hover:to-indigo-400/90 text-primary-foreground shadow-lg shadow-primary/20"
              disabled={isAnalyzing || !formData.ingredientList}
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>分析中...</span>
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Beaker className="w-5 h-5" />
                  🔬 开始分析
                </span>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  )
}
