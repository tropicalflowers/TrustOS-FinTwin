"use client"

import { UserProfileCard } from "./user-profile-card"
import { RiskScoreMeter } from "./risk-score-meter"
import { TrustScoreIndicator } from "./trust-score-indicator"
import { DecisionsTimeline } from "./decisions-timeline"
import { FinancialCharts } from "./financial-charts"
import { SalesAnalytics } from "./sales-analytics"

export function MainDashboard() {
  return (
    <div className="grid gap-6">
      {/* Top Row - KPIs */}
      <div className="grid gap-6 lg:grid-cols-3">
        <UserProfileCard />
        <RiskScoreMeter score={72} />
        <TrustScoreIndicator score={89} />
      </div>

      {/* Middle Row - Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <FinancialCharts />
        <DecisionsTimeline />
      </div>

      {/* Bottom Row - Sales Analytics */}
      <SalesAnalytics />
    </div>
  )
}
