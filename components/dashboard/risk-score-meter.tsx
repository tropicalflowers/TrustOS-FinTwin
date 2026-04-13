"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Gauge } from "lucide-react"

interface RiskScoreMeterProps {
  score: number
}

export function RiskScoreMeter({ score }: RiskScoreMeterProps) {
  const getScoreColor = (score: number) => {
    if (score <= 30) return { color: "text-green-500", bg: "bg-green-500", glow: "glow-success", label: "Low Risk" }
    if (score <= 60) return { color: "text-yellow-500", bg: "bg-yellow-500", glow: "glow-warning", label: "Medium Risk" }
    if (score <= 80) return { color: "text-orange-500", bg: "bg-orange-500", glow: "", label: "Elevated Risk" }
    return { color: "text-red-500", bg: "bg-red-500", glow: "glow-destructive", label: "High Risk" }
  }

  const { color, bg, glow, label } = getScoreColor(score)
  const rotation = (score / 100) * 180 - 90

  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Ambient glow based on risk level */}
      <div className={cn(
        "pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-500",
        score <= 30 && "bg-gradient-to-br from-green-500/20 via-transparent to-transparent",
        score > 30 && score <= 60 && "bg-gradient-to-br from-yellow-500/20 via-transparent to-transparent",
        score > 60 && score <= 80 && "bg-gradient-to-br from-orange-500/20 via-transparent to-transparent",
        score > 80 && "bg-gradient-to-br from-red-500/20 via-transparent to-transparent"
      )} />

      <CardHeader className="relative pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Gauge className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">Risk Assessment</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="relative flex flex-col items-center pb-6">
        {/* Gauge */}
        <div className="relative h-36 w-72">
          {/* Glow effect behind gauge */}
          <div className={cn(
            "absolute bottom-0 left-1/2 h-20 w-40 -translate-x-1/2 rounded-full blur-2xl transition-colors duration-500",
            score <= 30 && "bg-green-500/30",
            score > 30 && score <= 60 && "bg-yellow-500/30",
            score > 60 && score <= 80 && "bg-orange-500/30",
            score > 80 && "bg-red-500/30"
          )} />
          
          {/* Background arc */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 110">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(34, 197, 94)" />
                <stop offset="33%" stopColor="rgb(234, 179, 8)" />
                <stop offset="66%" stopColor="rgb(249, 115, 22)" />
                <stop offset="100%" stopColor="rgb(239, 68, 68)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            {/* Background track */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              strokeLinecap="round"
              className="text-secondary/50"
            />
            {/* Gradient arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 251.2} 251.2`}
              filter="url(#glow)"
              style={{ transition: "stroke-dasharray 1s ease-out" }}
            />
          </svg>
          
          {/* Needle */}
          <div
            className="absolute bottom-0 left-1/2 h-24 w-0.5 origin-bottom transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
          >
            <div className={cn("h-20 w-1 rounded-full shadow-lg", bg)} style={{ filter: "drop-shadow(0 0 8px currentColor)" }} />
            <div className={cn("mx-auto h-4 w-4 -translate-y-2 rounded-full shadow-lg", bg)} />
          </div>
          
          {/* Center dot */}
          <div className="absolute bottom-0 left-1/2 h-6 w-6 -translate-x-1/2 translate-y-1/2 rounded-full border-4 border-card bg-gradient-to-br from-muted to-secondary shadow-lg" />
        </div>

        {/* Score Display */}
        <div className="mt-6 text-center">
          <div className="relative">
            <span className={cn("heading-display text-5xl tabular-nums", color)}>{score}</span>
            <span className="ml-1 text-xl text-muted-foreground">/100</span>
          </div>
          <div className={cn("mt-2 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold", bg.replace("bg-", "bg-") + "/15", color)}>
            {label}
          </div>
        </div>

        {/* Scale Labels */}
        <div className="mt-6 flex w-full justify-between px-4 text-xs font-medium text-muted-foreground">
          <span className="text-green-500/70">Low</span>
          <span className="text-yellow-500/70">Medium</span>
          <span className="text-red-500/70">High</span>
        </div>
      </CardContent>
    </Card>
  )
}
