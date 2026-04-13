"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, Clock, AlertTriangle, History } from "lucide-react"

const decisions = [
  {
    id: 1,
    type: "approved",
    title: "Personal Loan",
    amount: "$25,000",
    date: "Today, 2:30 PM",
    confidence: 94,
  },
  {
    id: 2,
    type: "rejected",
    title: "Credit Limit Increase",
    amount: "$15,000",
    date: "Yesterday, 4:15 PM",
    confidence: 87,
  },
  {
    id: 3,
    type: "pending",
    title: "Auto Refinance",
    amount: "$32,000",
    date: "Dec 18, 11:00 AM",
    confidence: 72,
  },
  {
    id: 4,
    type: "review",
    title: "Business Line of Credit",
    amount: "$50,000",
    date: "Dec 17, 9:45 AM",
    confidence: 65,
  },
  {
    id: 5,
    type: "approved",
    title: "Mortgage Preapproval",
    amount: "$450,000",
    date: "Dec 15, 3:20 PM",
    confidence: 91,
  },
]

const statusConfig = {
  approved: { 
    icon: CheckCircle2, 
    color: "text-green-500", 
    bg: "bg-green-500/10", 
    gradient: "from-green-500 to-emerald-500",
    glow: "shadow-[0_0_15px_rgba(34,197,94,0.3)]",
    label: "Approved" 
  },
  rejected: { 
    icon: XCircle, 
    color: "text-red-500", 
    bg: "bg-red-500/10", 
    gradient: "from-red-500 to-rose-500",
    glow: "shadow-[0_0_15px_rgba(239,68,68,0.3)]",
    label: "Rejected" 
  },
  pending: { 
    icon: Clock, 
    color: "text-yellow-500", 
    bg: "bg-yellow-500/10", 
    gradient: "from-yellow-500 to-amber-500",
    glow: "shadow-[0_0_15px_rgba(234,179,8,0.3)]",
    label: "Pending" 
  },
  review: { 
    icon: AlertTriangle, 
    color: "text-orange-500", 
    bg: "bg-orange-500/10", 
    gradient: "from-orange-500 to-amber-500",
    glow: "shadow-[0_0_15px_rgba(249,115,22,0.3)]",
    label: "Review" 
  },
}

export function DecisionsTimeline() {
  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />

      <CardHeader className="relative pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">Recent Decisions</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-0">
        {decisions.map((decision, index) => {
          const config = statusConfig[decision.type as keyof typeof statusConfig]
          const Icon = config.icon
          const isLast = index === decisions.length - 1

          return (
            <div 
              key={decision.id} 
              className="group relative flex gap-4 pb-5 transition-all duration-300 hover:translate-x-1"
            >
              {/* Timeline Line with gradient */}
              {!isLast && (
                <div className="absolute left-[19px] top-12 h-[calc(100%-20px)] w-px bg-gradient-to-b from-border via-border/50 to-transparent" />
              )}

              {/* Icon with glow */}
              <div className={cn(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                config.bg,
                "group-hover:" + config.glow
              )}>
                <Icon className={cn("h-5 w-5", config.color)} />
              </div>

              {/* Content */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold transition-colors group-hover:text-primary">{decision.title}</h4>
                  <Badge 
                    className={cn(
                      "border-0 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-sm",
                      config.bg, 
                      config.color
                    )}
                  >
                    {config.label}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{decision.amount}</span>
                  <span className="text-xs text-muted-foreground/70">{decision.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary/30">
                    <div
                      className={cn(
                        "relative h-full rounded-full bg-gradient-to-r transition-all duration-700",
                        config.gradient
                      )}
                      style={{ width: `${decision.confidence}%` }}
                    >
                      <div className="absolute inset-0 animate-shimmer" />
                    </div>
                  </div>
                  <span className={cn("text-xs font-bold tabular-nums", config.color)}>
                    {decision.confidence}%
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
