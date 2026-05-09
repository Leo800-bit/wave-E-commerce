"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Globe, Cpu, Layers } from "lucide-react"
import { motion } from "framer-motion"

const statusItems = [
  {
    icon: CheckCircle2,
    label: "服务状态",
    value: "正常运行",
    bg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    icon: Globe,
    label: "API 地址",
    value: "https://api.minchai.com/v3",
    bg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: Cpu,
    label: "默认模型",
    value: "GPT-4o",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Layers,
    label: "支持平台",
    value: "6 个平台",
    bg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
]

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
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function SystemStatus() {
  return (
    <Card className="glass-card overflow-hidden rounded-2xl">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
          <h2 className="text-base font-bold text-gray-900">服务状态概览</h2>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statusItems.map((item) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/70 hover:bg-gray-50 hover:shadow-sm border border-gray-100/60 transition-all duration-200 cursor-default"
            >
              <div className={`p-2 rounded-lg ${item.bg} shadow-sm`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 mb-0.5 font-medium">{item.label}</p>
                <p className="text-sm font-bold text-gray-900 truncate">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  )
}
