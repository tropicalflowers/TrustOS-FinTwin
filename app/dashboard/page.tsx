"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { MainDashboard } from "@/components/dashboard/main-dashboard"
import { AIDecisionPanel } from "@/components/dashboard/ai-decision-panel"
import { DigitalTwinSimulator } from "@/components/dashboard/digital-twin-simulator"
import { CompliancePanel } from "@/components/dashboard/compliance-panel"
import { HumanAIPanel } from "@/components/dashboard/human-ai-panel"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === "dashboard" && <MainDashboard />}
        {activeTab === "ai-decision" && <AIDecisionPanel />}
        {activeTab === "simulator" && <DigitalTwinSimulator />}
        {activeTab === "compliance" && <CompliancePanel />}
        {activeTab === "human-ai" && <HumanAIPanel />}
      </DashboardLayout>
    </ProtectedRoute>
  )
}
