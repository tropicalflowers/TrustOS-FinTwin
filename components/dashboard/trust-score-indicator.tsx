"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Shield, CheckCircle2, AlertCircle, XCircle, TrendingUp } from "lucide-react"

interface TrustScoreIndicatorProps {
  score: number
}

export function TrustScoreIndicator({ score }: TrustScoreIndicatorProps) {
  const getScoreInfo = (score: number) => {
    if (score >= 80) return { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10", gradient: "from-green-500 to-emerald-500", label: "Excellent" }
    if (score >= 60) return { icon: Shield, color: "text-blue-500", bg: "bg-blue-500/10", gradient: "from-blue-500 to-cyan-500", label: "Good" }
    if (score >= 40) return { icon: AlertCircle, color: "text-yellow-500", bg: "bg-yellow-500/10", gradient: "from-yellow-500 to-amber-500", label: "Fair" }
    return { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10", gradient: "from-red-500 to-rose-500", label: "Poor" }
  }

  const { icon: Icon, color, bg, gradient, label } = getScoreInfo(score)

  const factors = [
    { label: "Payment History", value: 95, max: 100 },
    { label: "Credit Utilization", value: 82, max: 100 },
    { label: "Account Age", value: 78, max: 100 },
    { label: "Credit Mix", value: 88, max: 100 },
  ]

  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <CardHeader className="relative pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">Trust Score</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-5">
        {/* Main Score with circular progress */}
        <div className="flex items-center justify-center gap-6">
          {/* Progress Ring */}
          <div className="relative h-28 w-28">
            {/* Glow effect */}
            <div className={cn("absolute inset-0 rounded-full blur-xl", bg, "opacity-50")} />
            
            <svg className="relative h-full w-full -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="trustGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" className={cn("stop-color-current", color)} />
                  <stop offset="100%" className={cn("stop-color-current", color)} style={{ stopOpacity: 0.5 }} />
                </linearGradient>
                <filter id="trustGlow">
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
                strokeWidth="8"
                className="text-secondary/30"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(score / 100) * 264} 264`}
                className={color}
                filter="url(#trustGlow)"
                style={{ transition: "stroke-dasharray 1s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("heading-display text-3xl", color)}>{score}</span>
              <span className="text-[10px] font-medium text-muted-foreground">/ 100</span>
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-2">
            <div className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg",
              `bg-gradient-to-br ${gradient}`
            )}>
              <Icon className="h-7 w-7 text-white" />
            </div>
            <span className={cn("text-center text-sm font-semibold", color)}>{label}</span>
          </div>
        </div>

        {/* Factors */}
        <div className="space-y-3">
          <span className="heading-label">Contributing Factors</span>
          {factors.map((factor) => (
            <div key={factor.label} className="group space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  {factor.label}
                </span>
                <span className="font-semibold text-foreground">{factor.value}%</span>
              </div>
              <div className="relative h-2 overflow-hidden rounded-full bg-secondary/30">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                <div
                  className={cn(
                    "relative h-full rounded-full transition-all duration-700",
                    `bg-gradient-to-r ${gradient}`
                  )}
                  style={{ 
                    width: `${(factor.value / factor.max) * 100}%`,
                    boxShadow: "0 0 10px currentColor"
                  }}
                >
                  <div className="absolute inset-0 animate-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
