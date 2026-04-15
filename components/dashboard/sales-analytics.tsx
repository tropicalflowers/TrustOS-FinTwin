"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

// Utility function for consistent number formatting (no hydration mismatch)
const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US', { 
    maximumFractionDigits: 0,
    useGrouping: true 
  }).format(num)
}
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  FileCheck,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  RefreshCw,
  ChevronRight,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts"
import { cn } from "@/lib/utils"

const revenueData = [
  { month: "Jan", revenue: 45000, loans: 32 },
  { month: "Feb", revenue: 52000, loans: 38 },
  { month: "Mar", revenue: 48000, loans: 35 },
  { month: "Apr", revenue: 61000, loans: 45 },
  { month: "May", revenue: 58000, loans: 42 },
  { month: "Jun", revenue: 72000, loans: 54 },
]

const funnelData = [
  { stage: "Applications", value: 1250, percentage: 100 },
  { stage: "Under Review", value: 890, percentage: 71 },
  { stage: "Approved", value: 642, percentage: 51 },
  { stage: "Funded", value: 485, percentage: 39 },
]

const topProducts = [
  { name: "Personal Loans", amount: 125000, growth: 12.5 },
  { name: "Auto Loans", amount: 98000, growth: 8.2 },
  { name: "Home Equity", amount: 76000, growth: -3.1 },
  { name: "Business Loans", amount: 54000, growth: 22.8 },
]

const kpiData = [
  {
    title: "Total Revenue",
    value: "$336K",
    change: 14.5,
    icon: DollarSign,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Active Users",
    value: "2,847",
    change: 8.2,
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Loan Approvals",
    value: "642",
    change: -2.4,
    icon: FileCheck,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    title: "Conversion Rate",
    value: "38.8%",
    change: 5.1,
    icon: Target,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
]

const aiInsights = [
  {
    type: "opportunity",
    title: "Loan Volume Increase",
    description: "Personal loan applications up 23% this week. Consider increasing marketing spend.",
    impact: "high",
  },
  {
    type: "alert",
    title: "Approval Rate Dip",
    description: "Home equity approval rate dropped 5%. Review underwriting criteria.",
    impact: "medium",
  },
  {
    type: "trend",
    title: "Seasonal Pattern",
    description: "Historical data suggests 15% revenue increase expected next quarter.",
    impact: "positive",
  },
]

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; dataKey: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="glass-card-elevated rounded-xl border border-border/30 px-4 py-3 shadow-2xl">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <p className="text-sm font-bold text-foreground">
            {entry.dataKey === "revenue" ? `$${formatNumber(entry.value)}` : entry.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export function SalesAnalytics() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  return (
    <div className="grid gap-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="glass-card card-interactive border-border/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", kpi.bgColor)}>
                  <kpi.icon className={cn("h-5 w-5", kpi.color)} />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium",
                    kpi.change >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {kpi.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {Math.abs(kpi.change)}%
                </div>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card className="glass-card-elevated card-interactive border-border/30">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
                  <DollarSign className="h-5 w-5 text-success" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
                  <p className="text-xs text-muted-foreground">Monthly revenue & loan volume</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="h-8 w-8 p-0"
              >
                <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" vertical={false} />
                  <XAxis dataKey="month" stroke="oklch(0.5 0.02 264)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="oklch(0.72 0.22 160)"
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sales Funnel */}
        <Card className="glass-card-elevated card-interactive border-border/30">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base font-semibold">Loan Pipeline</CardTitle>
                <p className="text-xs text-muted-foreground">Application to funding funnel</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {funnelData.map((stage, index) => (
              <div key={stage.stage} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{stage.stage}</span>
                    <Badge variant="outline" className="text-xs">
                      {formatNumber(stage.value)}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">{stage.percentage}%</span>
                </div>
                <Progress
                  value={stage.percentage}
                  className="h-2"
                  style={
                    {
                      "--progress-background": `oklch(${0.7 - index * 0.05} 0.28 264)`,
                    } as React.CSSProperties
                  }
                />
              </div>
            ))}

            <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary/20 p-3">
              <div>
                <p className="text-xs text-muted-foreground">Conversion Rate</p>
                <p className="text-lg font-bold">38.8%</p>
              </div>
              <div className="flex items-center gap-1 text-success">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+5.1%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <Card className="glass-card-elevated card-interactive border-border/30">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">Top Products</CardTitle>
                  <p className="text-xs text-muted-foreground">Revenue by loan type</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="group flex items-center justify-between rounded-xl bg-secondary/20 p-3 transition-all hover:bg-secondary/30"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold",
                      index === 0 && "bg-warning/20 text-warning",
                      index === 1 && "bg-secondary text-muted-foreground",
                      index === 2 && "bg-amber-800/20 text-amber-600",
                      index === 3 && "bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">${formatNumber(product.amount)}</p>
                  </div>
                </div>
                <div
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium",
                    product.growth >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {product.growth >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {product.growth > 0 ? "+" : ""}
                  {product.growth}%
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="glass-card-elevated card-interactive border-border/30">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute -inset-1 animate-pulse-glow rounded-xl bg-primary/30 blur-md" />
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">AI Insights</CardTitle>
                  <p className="text-xs text-muted-foreground">Automated recommendations</p>
                </div>
              </div>
              <Badge className="border-primary/30 bg-primary/10 text-xs text-primary">Live</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiInsights.map((insight, index) => (
              <div
                key={index}
                className={cn(
                  "group cursor-pointer rounded-xl border p-4 transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]",
                  insight.type === "opportunity" && "border-success/20 bg-success/5 hover:border-success/40",
                  insight.type === "alert" && "border-warning/20 bg-warning/5 hover:border-warning/40",
                  insight.type === "trend" && "border-primary/20 bg-primary/5 hover:border-primary/40"
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs capitalize",
                          insight.type === "opportunity" && "border-success/30 text-success",
                          insight.type === "alert" && "border-warning/30 text-warning",
                          insight.type === "trend" && "border-primary/30 text-primary"
                        )}
                      >
                        {insight.type}
                      </Badge>
                      <span className="text-sm font-medium">{insight.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{insight.description}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
