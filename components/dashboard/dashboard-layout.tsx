"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { ChatbotSidebar } from "./chatbot-sidebar"

interface DashboardLayoutProps {
  children: React.ReactNode
  activeTab: string
  onTabChange: (tab: string) => void
}

export function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [chatbotOpen, setChatbotOpen] = useState(false)

  return (
    <div className="relative flex h-screen overflow-hidden bg-background">
      {/* Animated background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-orb bg-orb-primary animate-orb-drift absolute -left-32 -top-32 h-96 w-96" />
        <div 
          className="bg-orb bg-orb-cyan animate-orb-drift absolute -right-20 top-1/3 h-80 w-80" 
          style={{ animationDelay: "-5s" }}
        />
        <div 
          className="bg-orb bg-orb-accent animate-orb-drift absolute -bottom-20 left-1/3 h-72 w-72" 
          style={{ animationDelay: "-10s" }}
        />
      </div>

      {/* Radial gradient overlay */}
      <div className="bg-radial-gradient pointer-events-none fixed inset-0" />

      {/* Grid pattern */}
      <div className="bg-grid pointer-events-none fixed inset-0 opacity-30 dark:opacity-20" />

      {/* Main content */}
      <div className="relative z-10 flex h-full w-full">
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header onToggleChatbot={() => setChatbotOpen(!chatbotOpen)} />
          <main className={cn(
            "flex-1 overflow-auto p-8",
            "transition-all duration-500 ease-out"
          )}>
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Chatbot Sidebar */}
      <ChatbotSidebar isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </div>
  )
}
