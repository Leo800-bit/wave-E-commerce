"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

const domesticModels = [
  { name: "Qwen Max", provider: "DashScope", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
  { name: "Qwen Plus", provider: "DashScope", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "Qwen Turbo", provider: "DashScope", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "DeepSeek V3", provider: "DeepSeek", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "DeepSeek V4 Pro", provider: "DeepSeek", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
  { name: "DeepSeek V4 Flash", provider: "DeepSeek", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "DeepSeek R1", provider: "DeepSeek", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "GLM-4", provider: "Zhipu AI", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
  { name: "GLM-4 Plus", provider: "Zhipu AI", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
]

const internationalModels = [
  { name: "GPT-4o", provider: "OpenAI", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
  { name: "GPT-4o Mini", provider: "OpenAI", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "Claude 3.5 Sonnet", provider: "Anthropic", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "Claude 3.5 Haiku", provider: "Anthropic", type: "文本", typeColor: "bg-blue-100 text-blue-700" },
  { name: "Gemini 2.0 Flash", provider: "Google AI", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
  { name: "Gemini 2.0 Pro", provider: "Google AI", type: "多模态", typeColor: "bg-purple-100 text-purple-700" },
]

function ModelTable({ models, region, regionColor }: { models: typeof domesticModels; region: string; regionColor: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100/80 bg-white/50">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50/80">
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">模型名称</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider hidden sm:table-cell">提供商</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">类型</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">区域</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {models.map((model, index) => (
            <motion.tr
              key={model.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03, duration: 0.25 }}
              className="hover:bg-gray-50/50 transition-colors"
            >
              <td className="px-4 py-3">
                <span className="font-bold text-gray-900">{model.name}</span>
              </td>
              <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{model.provider}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold ${model.typeColor}`}>
                  {model.type}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold ${regionColor}`}>
                  {region}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ModelList() {
  return (
    <Card className="glass-card overflow-hidden rounded-2xl">
      <CardContent className="p-6">
        <h2 className="text-base font-bold text-gray-900 mb-6">可用模型列表</h2>

        <div className="space-y-6">
          {/* Domestic Models */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
              <h3 className="text-sm font-bold text-gray-700">国内模型</h3>
              <span className="text-xs text-gray-400">({domesticModels.length} 个)</span>
            </div>
            <ModelTable
              models={domesticModels}
              region="国内"
              regionColor="bg-green-100 text-green-700"
            />
          </motion.div>

          {/* International Models */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.5)]" />
              <h3 className="text-sm font-bold text-gray-700">国外模型</h3>
              <span className="text-xs text-gray-400">({internationalModels.length} 个)</span>
            </div>
            <ModelTable
              models={internationalModels}
              region="国外"
              regionColor="bg-blue-100 text-blue-700"
            />
          </motion.div>
        </div>
      </CardContent>
    </Card>
  )
}
