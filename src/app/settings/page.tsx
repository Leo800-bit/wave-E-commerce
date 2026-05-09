"use client"

import { SystemStatus } from "@/components/system-status"
import { ModelList } from "@/components/model-list"
import { motion } from "framer-motion"

export default function SettingsPage() {
  return (
    <>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-foreground tracking-tight">系统设置</h1>
        <p className="text-sm text-muted-foreground mt-1 font-normal">查看系统状态与可用 AI 模型列表</p>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-8"
      >
        <SystemStatus />
      </motion.div>

      {/* Model List */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <ModelList />
      </motion.div>
    </>
  )
}
