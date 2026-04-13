"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, TrendingDown, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts"
import { cn } from "@/lib/utils"

const creditData = {
  "1M": [
    { date: "Week 1", score: 720, projected: 725 },
    { date: "Week 2", score: 728, projected: 730 },
    { date: "Week 3", score: 735, projected: 738 },
    { date: "Week 4", score: 742, projected: 745 },
  ],
  "3M": [
    { date: "Jan", score: 680, projected: 690 },
    { date: "Feb", score: 705, projected: 710 },
    { date: "Mar", score: 742, projected: 750 },
  ],
  "6M": [
    { date: "Aug", score: 660, projected: 670 },
    { date: "Sep", score: 675, projected: 685 },
    { date: "Oct", score: 695, projected: 705 },
    { date: "Nov", score: 710, projected: 720 },
    { date: "Dec", score: 725, projected: 735 },
    { date: "Jan", score: 742, projected: 755 },
  ],
  "1Y": [
    { date: "Feb 25", score: 640, projected: 650 },
    { date: "Apr 25", score: 660, projected: 675 },
    { date: "Jun 25", score: 680, projected: 700 },
    { date: "Aug 25", score: 700, projected: 720 },
    { date: "Oct 25", score: 720, projected: 740 },
    { date: "Dec 25", score: 742, projected: 760 },
  ],
}

const incomeData = {
  "1M": [
    { date: "Week 1", income: 2800, trend: 2750 },
    { date: "Week 2", income: 2900, trend: 2800 },
    { date: "Week 3", income: 2750, trend: 2850 },
    { date: "Week 4", income: 3100, trend: 2900 },
  ],
  "3M": [
    { date: "Jan", income: 10500, trend: 10200 },
    { date: "Feb", income: 11200, trend: 10800 },
    { date: "Mar", income: 12000, trend: 11400 },
  ],
  "6M": [
    { date: "Aug", income: 9800, trend: 9500 },
    { date: "Sep", income: 10200, trend: 9900 },
    { date: "Oct", income: 10500, trend: 10300 },
    { date: "Nov", income: 11000, trend: 10700 },
    { date: "Dec", income: 11500, trend: 11100 },
    { date: "Jan", income: 12000, trend: 11500 },
  ],
  "1Y": [
    { date: "Feb 25", income: 8500, trend: 8200 },
    { date: "Apr 25", income: 9200, trend: 8800 },
    { date: "Jun 25", income: 9800, trend: 9400 },
    { date: "Aug 25", income: 10500, trend: 10000 },
    { date: "Oct 25", income: 11200, trend: 10600 },
    { date: "Dec 25", income: 12000, trend: 11200 },
  ],
}

const spendingData = [
  { category: "Housing", amount: 2500, change: -2.5 },
  { category: "Transport", amount: 800, change: 5.2 },
  { category: "Food", amount: 600, change: -8.1 },
  { category: "Utilities", amount: 350, change: 1.5 },
  { category: "Entertainment", amount: 400, change: 12.3 },
  { category: "Other", amount: 550, change: -4.2 },
]

type Period = "1M" | "3M" | "6M" | "1Y"

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; dataKey: string; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="glass-card-elevated rounded-xl border border-border/30 px-4 py-3 shadow-2xl">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <p className="text-sm font-bold text-foreground">
            {entry.dataKey === "score" || entry.dataKey === "projected"
              ? entry.value
              : `$${entry.value.toLocaleString()}`}
          </p>
        </div>
      ))}
    </div>
  )
}

export function FinancialCharts() {
  const [period, setPeriod] = useState<Period>("3M")

  const currentCredit = creditData[period]
  const currentIncome = incomeData[period]
  const creditChange = currentCredit[currentCredit.length - 1].score - currentCredit[0].score
  const incomeChange =
    ((currentIncome[currentIncome.length - 1].income - currentIncome[0].income) / currentIncome[0].income) * 100

  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

      <CardHeader className="relative pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold">Financial Analytics</CardTitle>
              <p className="text-xs text-muted-foreground">Trends & projections</p>
            </div>
          </div>

          {/* Period Selector */}
          <div className="flex items-center gap-1 rounded-lg bg-secondary/30 p-1">
            {(["1M", "3M", "6M", "1Y"] as const).map((p) => (
              <Button
                key={p}
                variant="ghost"
                size="sm"
                onClick={() => setPeriod(p)}
                className={cn(
                  "h-7 px-3 text-xs font-medium transition-all",
                  period === p && "bg-primary text-primary-foreground shadow-sm"
                )}
              >
                {p}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative">
        <Tabs defaultValue="credit" className="space-y-5">
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-secondary/30 p-1">
            <TabsTrigger
              value="credit"
              className="rounded-lg text-xs font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
            >
              Credit Score
            </TabsTrigger>
            <TabsTrigger
              value="income"
              className="rounded-lg text-xs font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
            >
              Income
            </TabsTrigger>
            <TabsTrigger
              value="spending"
              className="rounded-lg text-xs font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
            >
              Spending
            </TabsTrigger>
          </TabsList>

          <TabsContent value="credit" className="space-y-4">
            {/* Stats Row */}
            <div className="flex items-center justify-between rounded-xl bg-secondary/20 p-4">
              <div>
                <p className="text-xs text-muted-foreground">Current Score</p>
                <p className="text-2xl font-bold">{currentCredit[currentCredit.length - 1].score}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Change ({period})</p>
                <div className={cn("flex items-center gap-1", creditChange >= 0 ? "text-success" : "text-destructive")}>
                  {creditChange >= 0 ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  <span className="text-lg font-bold">
                    {creditChange >= 0 ? "+" : ""}
                    {creditChange}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Projected</p>
                <p className="text-lg font-semibold text-primary">
                  {currentCredit[currentCredit.length - 1].projected}
                </p>
              </div>
            </div>

            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentCredit}>
                  <defs>
                    <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0.4} />
                      <stop offset="50%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0.1} />
                      <stop offset="100%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" vertical={false} />
                  <XAxis dataKey="date" stroke="oklch(0.5 0.02 264)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    domain={["dataMin - 20", "dataMax + 20"]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={700} stroke="oklch(0.72 0.22 160 / 0.5)" strokeDasharray="5 5" />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="oklch(0.7 0.28 264)"
                    strokeWidth={3}
                    fill="url(#creditGradient)"
                    filter="url(#glow)"
                  />
                  <Line
                    type="monotone"
                    dataKey="projected"
                    stroke="oklch(0.65 0.22 200)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="income" className="space-y-4">
            {/* Stats Row */}
            <div className="flex items-center justify-between rounded-xl bg-secondary/20 p-4">
              <div>
                <p className="text-xs text-muted-foreground">Current</p>
                <p className="text-2xl font-bold">${currentIncome[currentIncome.length - 1].income.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Growth ({period})</p>
                <div className={cn("flex items-center gap-1", incomeChange >= 0 ? "text-success" : "text-destructive")}>
                  {incomeChange >= 0 ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span className="text-lg font-bold">
                    {incomeChange >= 0 ? "+" : ""}
                    {incomeChange.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentIncome}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0.4} />
                      <stop offset="50%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0.1} />
                      <stop offset="100%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" vertical={false} />
                  <XAxis dataKey="date" stroke="oklch(0.5 0.02 264)" fontSize={10} tickLine={false} axisLine={false} />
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
                    dataKey="income"
                    stroke="oklch(0.72 0.22 160)"
                    strokeWidth={3}
                    fill="url(#incomeGradient)"
                    filter="url(#glow)"
                  />
                  <Line
                    type="monotone"
                    dataKey="trend"
                    stroke="oklch(0.5 0.02 264)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="spending" className="space-y-4">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spendingData} layout="vertical">
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="oklch(0.7 0.28 264)" />
                      <stop offset="100%" stopColor="oklch(0.65 0.22 200)" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" horizontal={false} />
                  <XAxis
                    type="number"
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    width={70}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="url(#barGradient)" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Spending Changes */}
            <div className="grid grid-cols-3 gap-2">
              {spendingData.slice(0, 3).map((item) => (
                <div key={item.category} className="rounded-lg bg-secondary/20 p-3">
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                  <div className="mt-1 flex items-center gap-1">
                    {item.change < 0 ? (
                      <TrendingDown className="h-3 w-3 text-success" />
                    ) : (
                      <TrendingUp className="h-3 w-3 text-destructive" />
                    )}
                    <span className={cn("text-sm font-semibold", item.change < 0 ? "text-success" : "text-destructive")}>
                      {item.change > 0 ? "+" : ""}
                      {item.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
