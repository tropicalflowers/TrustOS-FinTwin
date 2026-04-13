"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3 } from "lucide-react"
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
} from "recharts"

const creditData = [
  { month: "Jan", score: 680 },
  { month: "Feb", score: 695 },
  { month: "Mar", score: 710 },
  { month: "Apr", score: 705 },
  { month: "May", score: 720 },
  { month: "Jun", score: 735 },
  { month: "Jul", score: 742 },
]

const incomeData = [
  { month: "Jan", income: 10500 },
  { month: "Feb", income: 10500 },
  { month: "Mar", income: 12000 },
  { month: "Apr", income: 10500 },
  { month: "May", income: 10500 },
  { month: "Jun", income: 11200 },
  { month: "Jul", income: 10500 },
]

const spendingData = [
  { category: "Housing", amount: 2500 },
  { category: "Transport", amount: 800 },
  { category: "Food", amount: 600 },
  { category: "Utilities", amount: 350 },
  { category: "Entertainment", amount: 400 },
  { category: "Other", amount: 550 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{value: number}>; label?: string }) {
  if (!active || !payload?.length) return null

  return (
    <div className="glass-card-elevated rounded-xl border border-border/30 px-4 py-3 shadow-2xl">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="text-lg font-bold text-foreground">
        {typeof payload[0].value === "number" && payload[0].value > 1000
          ? `$${payload[0].value.toLocaleString()}`
          : payload[0].value}
      </p>
    </div>
  )
}

export function FinancialCharts() {
  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

      <CardHeader className="relative pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">Financial Overview</CardTitle>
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
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={creditData}>
                  <defs>
                    <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0.4} />
                      <stop offset="50%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0.1} />
                      <stop offset="100%" stopColor="oklch(0.7 0.28 264)" stopOpacity={0} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    domain={[650, 800]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="oklch(0.7 0.28 264)"
                    strokeWidth={3}
                    fill="url(#creditGradient)"
                    filter="url(#glow)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="income" className="space-y-4">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incomeData}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0.4} />
                      <stop offset="50%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0.1} />
                      <stop offset="100%" stopColor="oklch(0.72 0.22 160)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.02 264 / 0.3)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="oklch(0.5 0.02 264)"
                    fontSize={11}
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
                    fontSize={11}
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
                  <Bar
                    dataKey="amount"
                    fill="url(#barGradient)"
                    radius={[0, 8, 8, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
