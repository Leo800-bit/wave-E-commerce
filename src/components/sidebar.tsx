"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  PenLine,
  FlaskConical,
  FileText,
  Settings,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "@/components/theme-provider"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
  { icon: PenLine, label: "文案生成", href: "/" },
  { icon: FlaskConical, label: "成分分析", href: "/ingredient" },
  { icon: FileText, label: "文件识别", href: "/file-recognition" },
  { icon: Settings, label: "系统设置", href: "/settings" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()

  return (
    <motion.aside
      layout
      className={cn(
        "relative flex flex-col bg-card backdrop-blur-2xl transition-all duration-500 ease-in-out",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 px-5",
        collapsed ? "justify-center" : "gap-3"
      )}>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 text-white shrink-0 shadow-lg shadow-violet-200/30 dark:shadow-violet-500/20">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
            <rect x="4" y="5" width="16" height="12" rx="3" />
            <circle cx="9.5" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="14.5" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <path d="M8.5 13.5H15.5" />
          </svg>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col overflow-hidden"
            >
              <span className="text-sm font-bold text-foreground">Wave</span>
              <span className="text-[10px] text-muted-foreground font-medium">v3.0</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-2.5 space-y-1">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-primary/15 text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                {!collapsed && <span>{item.label}</span>}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Dark Mode Toggle */}
      <div className="px-2.5 py-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className={cn(
            "flex items-center gap-3 w-full rounded-full px-3.5 py-2.5 text-sm font-medium transition-all duration-500",
            "text-muted-foreground hover:text-foreground hover:bg-muted",
            collapsed && "justify-center"
          )}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 shrink-0" strokeWidth={1.5} />
            ) : (
              <Moon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
            )}
          </motion.div>
          {!collapsed && (
            <motion.span
              key={theme + "-label"}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {theme === "dark" ? "浅色模式" : "深色模式"}
            </motion.span>
          )}
        </motion.button>
      </div>

      {/* Collapse Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted transition-colors z-10"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={2} />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={2} />
        )}
      </motion.button>
    </motion.aside>
  )
}
