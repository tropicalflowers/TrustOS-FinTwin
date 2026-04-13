"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Coins,
  Briefcase,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Activity,
  Gauge,
  RotateCcw,
  Cpu,
} from "lucide-react"

interface SimulationState {
  incomeChange: number
  jobLoss: boolean
  spendingIncrease: number
}

interface RiskPrediction {
  riskScore: number
  change: number
  status: "low" | "medium" | "elevated" | "high"
  factors: string[]
}

export function DigitalTwinSimulator() {
  const [simulation, setSimulation] = useState<SimulationState>({
    incomeChange: 0,
    jobLoss: false,
    spendingIncrease: 0,
  })

  const [prediction, setPrediction] = useState<RiskPrediction>({
    riskScore: 28,
    change: 0,
    status: "low",
    factors: [],
  })

  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    setIsAnimating(true)
    
    const timer = setTimeout(() => {
      let baseRisk = 28
      const factors: string[] = []

      if (simulation.incomeChange < 0) {
        baseRisk += Math.abs(simulation.incomeChange) * 0.5
        factors.push(`Income reduction of ${Math.abs(simulation.incomeChange)}%`)
      } else if (simulation.incomeChange > 0) {
        baseRisk -= simulation.incomeChange * 0.2
        factors.push(`Income increase of ${simulation.incomeChange}%`)
      }

      if (simulation.jobLoss) {
        baseRisk += 35
        factors.push("Job loss scenario active")
      }

      if (simulation.spendingIncrease > 0) {
        baseRisk += simulation.spendingIncrease * 0.4
        factors.push(`Spending increase of ${simulation.spendingIncrease}%`)
      }

      baseRisk = Math.max(0, Math.min(100, baseRisk))

      let status: RiskPrediction["status"] = "low"
      if (baseRisk > 70) status = "high"
      else if (baseRisk > 50) status = "elevated"
      else if (baseRisk > 30) status = "medium"

      setPrediction({
        riskScore: Math.round(baseRisk),
        change: Math.round(baseRisk - 28),
        status,
        factors,
      })

      setIsAnimating(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [simulation])

  const getStatusColor = (status: RiskPrediction["status"]) => {
    switch (status) {
      case "low": return "text-green-500"
      case "medium": return "text-yellow-500"
      case "elevated": return "text-orange-500"
      case "high": return "text-red-500"
    }
  }

  const getStatusGradient = (status: RiskPrediction["status"]) => {
    switch (status) {
      case "low": return "from-green-500 to-emerald-500"
      case "medium": return "from-yellow-500 to-amber-500"
      case "elevated": return "from-orange-500 to-amber-500"
      case "high": return "from-red-500 to-rose-500"
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Controls */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 animate-pulse-glow rounded-xl bg-primary/30 blur-lg" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                <Cpu className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Digital Twin Simulator</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">Simulate financial scenarios</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-8">
          {/* Income Change */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300",
                simulation.incomeChange !== 0 
                  ? simulation.incomeChange > 0 
                    ? "bg-green-500/15 shadow-[0_0_15px_rgba(34,197,94,0.2)]" 
                    : "bg-red-500/15 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                  : "bg-secondary/50"
              )}>
                <Coins className={cn(
                  "h-6 w-6 transition-colors",
                  simulation.incomeChange > 0 ? "text-green-500" : simulation.incomeChange < 0 ? "text-red-500" : "text-muted-foreground"
                )} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold">Income Change</label>
                  <Badge
                    className={cn(
                      "tabular-nums font-bold shadow-sm",
                      simulation.incomeChange > 0 && "border-green-500/30 bg-green-500/15 text-green-500",
                      simulation.incomeChange < 0 && "border-red-500/30 bg-red-500/15 text-red-500",
                      simulation.incomeChange === 0 && "border-border/50 bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    {simulation.incomeChange > 0 ? "+" : ""}{simulation.incomeChange}%
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground/70">Adjust projected income</p>
              </div>
            </div>
            <Slider
              value={[simulation.incomeChange]}
              onValueChange={(value) =>
                setSimulation({ ...simulation, incomeChange: value[0] })
              }
              min={-50}
              max={50}
              step={5}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground/70">
              <span>-50%</span>
              <span>0%</span>
              <span>+50%</span>
            </div>
          </div>

          {/* Job Loss Toggle */}
          <div className={cn(
            "group flex items-center justify-between rounded-xl border border-border/30 p-5 transition-all duration-300",
            simulation.jobLoss 
              ? "border-red-500/30 bg-red-500/10 shadow-[0_0_30px_rgba(239,68,68,0.15)]" 
              : "bg-secondary/20 hover:bg-secondary/40"
          )}>
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300",
                simulation.jobLoss 
                  ? "bg-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.3)]" 
                  : "bg-secondary/50"
              )}>
                <Briefcase className={cn(
                  "h-6 w-6 transition-colors",
                  simulation.jobLoss ? "text-red-500" : "text-muted-foreground"
                )} />
              </div>
              <div>
                <label className="text-sm font-semibold">Job Loss Scenario</label>
                <p className="text-xs text-muted-foreground/70">Simulate employment termination</p>
              </div>
            </div>
            <Switch
              checked={simulation.jobLoss}
              onCheckedChange={(checked) =>
                setSimulation({ ...simulation, jobLoss: checked })
              }
            />
          </div>

          {/* Spending Increase */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300",
                simulation.spendingIncrease > 0 
                  ? "bg-orange-500/15 shadow-[0_0_15px_rgba(249,115,22,0.2)]" 
                  : "bg-secondary/50"
              )}>
                <ShoppingCart className={cn(
                  "h-6 w-6 transition-colors",
                  simulation.spendingIncrease > 0 ? "text-orange-500" : "text-muted-foreground"
                )} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold">Spending Increase</label>
                  <Badge
                    className={cn(
                      "tabular-nums font-bold shadow-sm",
                      simulation.spendingIncrease > 0 
                        ? "border-orange-500/30 bg-orange-500/15 text-orange-500" 
                        : "border-border/50 bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    +{simulation.spendingIncrease}%
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground/70">Project additional expenses</p>
              </div>
            </div>
            <Slider
              value={[simulation.spendingIncrease]}
              onValueChange={(value) =>
                setSimulation({ ...simulation, spendingIncrease: value[0] })
              }
              min={0}
              max={100}
              step={5}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground/70">
              <span>0%</span>
              <span>+50%</span>
              <span>+100%</span>
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={() =>
              setSimulation({ incomeChange: 0, jobLoss: false, spendingIncrease: 0 })
            }
            className="group flex w-full items-center justify-center gap-2 rounded-xl border border-border/30 bg-secondary/20 py-3.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:bg-secondary/40 hover:text-foreground hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
          >
            <RotateCcw className="h-4 w-4 transition-transform group-hover:-rotate-180" />
            Reset to Baseline
          </button>
        </CardContent>
      </Card>

      {/* Prediction Output */}
      <Card className={cn(
        "glass-card-elevated card-interactive relative overflow-hidden border-border/30 transition-all duration-500",
        prediction.status === "low" && "border-green-500/20",
        prediction.status === "medium" && "border-yellow-500/20",
        prediction.status === "elevated" && "border-orange-500/20",
        prediction.status === "high" && "border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
      )}>
        {/* Dynamic background glow */}
        <div className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          prediction.status === "low" && "bg-gradient-to-br from-green-500/5 via-transparent to-transparent",
          prediction.status === "medium" && "bg-gradient-to-br from-yellow-500/5 via-transparent to-transparent",
          prediction.status === "elevated" && "bg-gradient-to-br from-orange-500/10 via-transparent to-transparent",
          prediction.status === "high" && "bg-gradient-to-br from-red-500/15 via-transparent to-transparent"
        )} />

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
              <Gauge className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Predicted Risk</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">Real-time risk projection</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-6">
          {/* Main Score */}
          <div className="flex items-center justify-center py-4">
            <div className="relative">
              {/* Outer glow */}
              <div className={cn(
                "absolute inset-0 rounded-full blur-2xl transition-colors duration-500",
                prediction.status === "low" && "bg-green-500/30",
                prediction.status === "medium" && "bg-yellow-500/30",
                prediction.status === "elevated" && "bg-orange-500/30",
                prediction.status === "high" && "bg-red-500/40"
              )} />
              
              {/* Circular Progress */}
              <svg className="relative h-56 w-56 -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" className={cn(
                      prediction.status === "low" && "stop-color-[#22c55e]",
                      prediction.status === "medium" && "stop-color-[#eab308]",
                      prediction.status === "elevated" && "stop-color-[#f97316]",
                      prediction.status === "high" && "stop-color-[#ef4444]"
                    )} />
                    <stop offset="100%" className={cn(
                      prediction.status === "low" && "stop-color-[#10b981]",
                      prediction.status === "medium" && "stop-color-[#f59e0b]",
                      prediction.status === "elevated" && "stop-color-[#ea580c]",
                      prediction.status === "high" && "stop-color-[#dc2626]"
                    )} />
                  </linearGradient>
                  <filter id="glowFilter">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-secondary/30"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#riskGradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${(prediction.riskScore / 100) * 264} 264`}
                  filter="url(#glowFilter)"
                  className="transition-all duration-700"
                />
              </svg>
              
              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={cn(
                  "heading-display text-6xl tabular-nums transition-all duration-300",
                  isAnimating && "scale-110",
                  getStatusColor(prediction.status)
                )}>
                  {prediction.riskScore}
                </span>
                <span className="text-sm text-muted-foreground">Risk Score</span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center">
            <Badge
              className={cn(
                "gap-2 px-5 py-2.5 text-sm font-bold shadow-lg",
                `bg-gradient-to-r ${getStatusGradient(prediction.status)}`,
                "text-white"
              )}
            >
              {prediction.status === "low" && <TrendingDown className="h-4 w-4" />}
              {prediction.status === "medium" && <AlertTriangle className="h-4 w-4" />}
              {prediction.status === "elevated" && <AlertTriangle className="h-4 w-4" />}
              {prediction.status === "high" && <TrendingUp className="h-4 w-4" />}
              {prediction.status.charAt(0).toUpperCase() + prediction.status.slice(1)} Risk
            </Badge>
          </div>

          {/* Change Indicator */}
          <div className={cn(
            "flex items-center justify-center gap-3 rounded-xl p-4 transition-colors duration-300",
            prediction.change > 0 ? "bg-red-500/10" : prediction.change < 0 ? "bg-green-500/10" : "bg-secondary/30"
          )}>
            {prediction.change > 0 ? (
              <TrendingUp className="h-5 w-5 text-red-500" />
            ) : prediction.change < 0 ? (
              <TrendingDown className="h-5 w-5 text-green-500" />
            ) : (
              <Activity className="h-5 w-5 text-muted-foreground" />
            )}
            <span className={cn(
              "text-sm font-medium",
              prediction.change > 0 && "text-red-500",
              prediction.change < 0 && "text-green-500",
              prediction.change === 0 && "text-muted-foreground"
            )}>
              {prediction.change > 0 ? "+" : ""}{prediction.change} points from baseline
            </span>
          </div>

          {/* Active Factors */}
          {prediction.factors.length > 0 && (
            <div className="space-y-3">
              <span className="heading-label">Active Factors</span>
              <div className="space-y-2">
                {prediction.factors.map((factor, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-border/30 bg-secondary/20 p-4 text-sm transition-all duration-300 hover:bg-secondary/40"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/15">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    </div>
                    <span className="font-medium">{factor}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {prediction.factors.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/30 bg-secondary/10 p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/50">
                <Activity className="h-7 w-7 text-muted-foreground/50" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground/70">
                Baseline scenario - adjust sliders to simulate changes
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
