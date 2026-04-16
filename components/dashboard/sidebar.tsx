"use client";

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Brain,
  Users,
  Shield,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react"

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  activeTab: string
  onTabChange: (tab: string) => void
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ai-decision", label: "AI Decision", icon: Brain },
  { id: "simulator", label: "Digital Twin", icon: Sliders },
  { id: "compliance", label: "Compliance", icon: Shield },
  { id: "human-ai", label: "Human + AI", icon: Users },
]

export function Sidebar({ collapsed, onToggle, activeTab, onTabChange }: SidebarProps) {
  return (
    <aside
      className={cn(
        "glass-card relative flex flex-col border-r border-border/50 transition-all duration-500 ease-out",
        collapsed ? "w-20" : "w-72"
      )}
    >
      {/* Logo */}
      <div className="flex h-20 items-center gap-4 border-b border-border/30 px-5">
        <div className="relative flex h-11 w-11 items-center justify-center">
          {/* Glow effect behind logo */}
          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-lg" />
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
            <Zap className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="heading-display bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-xl text-transparent">
              TrustTwin
            </span>
            <span className="text-[10px] font-medium tracking-wider text-muted-foreground/70">
              FINANCIAL INTELLIGENCE
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        <div className={cn("mb-4", !collapsed && "px-2")}>
          <span className="heading-label">Navigation</span>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "group relative flex w-full items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              {/* Active indicator glow */}
              {isActive && (
                <div className="absolute inset-0 rounded-xl bg-primary/5 shadow-[inset_0_0_20px_rgba(139,92,246,0.15)]" />
              )}
              
              {/* Active left border */}
              {isActive && (
                <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-primary to-accent shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
              )}
              
              <div className={cn(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
                isActive 
                  ? "bg-primary/20 shadow-[0_0_15px_rgba(139,92,246,0.3)]" 
                  : "bg-secondary/50 group-hover:bg-secondary"
              )}>
                <Icon
                  className={cn(
                    "h-5 w-5 transition-all duration-300",
                    isActive 
                      ? "text-primary" 
                      : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
              </div>
              {!collapsed && (
                <span className="relative">{item.label}</span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-border/30 p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="w-full justify-center rounded-xl bg-secondary/30 py-5 transition-all duration-300 hover:bg-secondary/50"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </Button>
      </div>
    </aside>
  )
}
