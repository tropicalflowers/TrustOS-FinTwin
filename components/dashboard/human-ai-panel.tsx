"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  Brain,
  User,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RefreshCw,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Clock,
  Target,
} from "lucide-react"

const decisions = [
  {
    id: 1,
    applicant: "Sarah M.",
    amount: "$45,000",
    aiDecision: "approve",
    aiConfidence: 92,
    humanDecision: "approve",
    humanReviewer: "John D.",
    status: "aligned",
    date: "Today, 2:30 PM",
  },
  {
    id: 2,
    applicant: "Michael K.",
    amount: "$28,000",
    aiDecision: "reject",
    aiConfidence: 78,
    humanDecision: "approve",
    humanReviewer: "Emily R.",
    status: "override",
    overrideReason: "Verified additional income sources",
    date: "Today, 11:15 AM",
  },
  {
    id: 3,
    applicant: "Jennifer L.",
    amount: "$62,000",
    aiDecision: "approve",
    aiConfidence: 85,
    humanDecision: "reject",
    humanReviewer: "David P.",
    status: "override",
    overrideReason: "Suspicious documentation flagged",
    date: "Yesterday, 4:45 PM",
  },
  {
    id: 4,
    applicant: "Robert T.",
    amount: "$15,000",
    aiDecision: "approve",
    aiConfidence: 96,
    humanDecision: "approve",
    humanReviewer: "Sarah W.",
    status: "aligned",
    date: "Yesterday, 10:00 AM",
  },
  {
    id: 5,
    applicant: "Amanda C.",
    amount: "$38,000",
    aiDecision: "reject",
    aiConfidence: 88,
    humanDecision: "reject",
    humanReviewer: "Michael B.",
    status: "aligned",
    date: "Dec 18, 3:20 PM",
  },
]

const stats = {
  totalDecisions: 1247,
  aiAccuracy: 94.2,
  humanOverrides: 73,
  overrideAccuracy: 87.5,
  avgResponseTime: "2.3s",
  humanReviewTime: "4.5m",
}

export function HumanAIPanel() {
  const [selectedDecision, setSelectedDecision] = useState<typeof decisions[0] | null>(null)

  const alignedCount = decisions.filter(d => d.status === "aligned").length
  const overrideCount = decisions.filter(d => d.status === "override").length

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Stats Overview */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30 lg:col-span-3">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 animate-pulse-glow rounded-xl bg-primary/30 blur-lg" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                <BarChart3 className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Performance Metrics</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">AI vs Human decision analysis</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {[
              { label: "Total Decisions", value: stats.totalDecisions.toLocaleString(), icon: Target, gradient: "from-primary/10 to-transparent" },
              { label: "AI Accuracy", value: `${stats.aiAccuracy}%`, icon: Brain, gradient: "from-green-500/10 to-transparent", valueClass: "text-green-500" },
              { label: "Human Overrides", value: stats.humanOverrides.toString(), icon: RefreshCw, gradient: "from-yellow-500/10 to-transparent", valueClass: "text-yellow-500" },
              { label: "Override Accuracy", value: `${stats.overrideAccuracy}%`, icon: Target, gradient: "from-primary/10 to-transparent", valueClass: "text-primary" },
              { label: "AI Response Time", value: stats.avgResponseTime, icon: Sparkles, gradient: "from-accent/10 to-transparent" },
              { label: "Human Review Time", value: stats.humanReviewTime, icon: Clock, gradient: "from-secondary/30 to-transparent" },
            ].map((stat, i) => (
              <div 
                key={i}
                className={cn(
                  "group relative overflow-hidden rounded-xl border border-border/30 bg-secondary/20 p-5 transition-all duration-300",
                  "hover:bg-secondary/40 hover:shadow-[0_0_25px_rgba(139,92,246,0.1)]"
                )}
              >
                <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-100", stat.gradient)} />
                <div className="relative flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/50">
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground/70">{stat.label}</p>
                    <p className={cn("heading-display text-2xl", stat.valueClass)}>{stat.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Decision List */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30 lg:col-span-2">
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
                <User className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-base font-semibold">Recent Decisions</CardTitle>
            </div>
            <div className="flex gap-2">
              <Badge className="gap-1.5 border-green-500/20 bg-green-500/10 px-3 py-1.5 text-green-500 shadow-sm">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {alignedCount} Aligned
              </Badge>
              <Badge className="gap-1.5 border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5 text-yellow-500 shadow-sm">
                <RefreshCw className="h-3.5 w-3.5" />
                {overrideCount} Override
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-3">
          {decisions.map((decision) => (
            <button
              key={decision.id}
              onClick={() => setSelectedDecision(decision)}
              className={cn(
                "group w-full rounded-xl border p-5 text-left transition-all duration-300",
                selectedDecision?.id === decision.id 
                  ? "border-primary/50 bg-primary/5 shadow-[0_0_25px_rgba(139,92,246,0.15)]" 
                  : "border-border/30 bg-secondary/20 hover:bg-secondary/40",
                decision.status === "override" && selectedDecision?.id !== decision.id && "border-yellow-500/20"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50 transition-all duration-300 group-hover:bg-secondary">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold transition-colors group-hover:text-primary">{decision.applicant}</h4>
                    <p className="text-xs text-muted-foreground/70">{decision.amount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  {/* AI Decision */}
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Brain className="h-4 w-4 text-primary" />
                    </div>
                    <div className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg",
                      decision.aiDecision === "approve" ? "bg-green-500/10" : "bg-red-500/10"
                    )}>
                      {decision.aiDecision === "approve" ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground/50" />
                  {/* Human Decision */}
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/50">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg",
                      decision.humanDecision === "approve" ? "bg-green-500/10" : "bg-red-500/10"
                    )}>
                      {decision.humanDecision === "approve" ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {decision.status === "override" && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-yellow-500/10 px-3 py-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-yellow-500" />
                  <span className="text-xs font-medium text-yellow-500">Human Override</span>
                </div>
              )}
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Decision Detail */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-base font-semibold">Decision Detail</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="relative">
          {!selectedDecision ? (
            <div className="flex h-72 flex-col items-center justify-center text-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-primary/10 blur-xl" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary/50">
                  <Brain className="h-10 w-10 text-muted-foreground/30" />
                </div>
              </div>
              <p className="mt-6 max-w-[180px] text-sm text-muted-foreground/60">
                Select a decision to view details
              </p>
            </div>
          ) : (
            <Tabs defaultValue="comparison" className="space-y-5">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-secondary/30 p-1">
                <TabsTrigger 
                  value="comparison" 
                  className="rounded-lg text-xs font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
                >
                  Comparison
                </TabsTrigger>
                <TabsTrigger 
                  value="details" 
                  className="rounded-lg text-xs font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
                >
                  Details
                </TabsTrigger>
              </TabsList>

              <TabsContent value="comparison" className="space-y-4">
                {/* AI Decision */}
                <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5">
                  <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/20 blur-2xl" />
                  <div className="relative flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                      <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-sm font-semibold">AI Decision</span>
                  </div>
                  <div className="relative mt-4 flex items-center justify-between">
                    <Badge
                      className={cn(
                        "px-3 py-1.5 text-xs font-bold shadow-sm",
                        selectedDecision.aiDecision === "approve"
                          ? "border-green-500/30 bg-green-500/15 text-green-500"
                          : "border-red-500/30 bg-red-500/15 text-red-500"
                      )}
                    >
                      {selectedDecision.aiDecision === "approve" ? "APPROVE" : "REJECT"}
                    </Badge>
                    <span className="text-sm font-bold text-primary">{selectedDecision.aiConfidence}% confidence</span>
                  </div>
                </div>

                {/* Human Decision */}
                <div className={cn(
                  "relative overflow-hidden rounded-xl border p-5",
                  selectedDecision.status === "override"
                    ? "border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 via-yellow-500/5 to-transparent"
                    : "border-border/30 bg-secondary/20"
                )}>
                  {selectedDecision.status === "override" && (
                    <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-yellow-500/20 blur-2xl" />
                  )}
                  <div className="relative flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="text-sm font-semibold">Human Decision</span>
                  </div>
                  <div className="relative mt-4 flex items-center justify-between">
                    <Badge
                      className={cn(
                        "px-3 py-1.5 text-xs font-bold shadow-sm",
                        selectedDecision.humanDecision === "approve"
                          ? "border-green-500/30 bg-green-500/15 text-green-500"
                          : "border-red-500/30 bg-red-500/15 text-red-500"
                      )}
                    >
                      {selectedDecision.humanDecision === "approve" ? "APPROVE" : "REJECT"}
                    </Badge>
                    <span className="text-xs text-muted-foreground/70">by {selectedDecision.humanReviewer}</span>
                  </div>
                  {selectedDecision.overrideReason && (
                    <p className="relative mt-4 rounded-lg bg-yellow-500/10 p-3 text-xs text-muted-foreground">
                      <span className="font-semibold text-yellow-500">Override reason: </span>
                      {selectedDecision.overrideReason}
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className={cn(
                  "flex items-center justify-center gap-3 rounded-xl p-4",
                  selectedDecision.status === "aligned" 
                    ? "bg-green-500/10" 
                    : "bg-yellow-500/10"
                )}>
                  {selectedDecision.status === "aligned" ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      <span className="text-sm font-semibold text-green-500">Decisions Aligned</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-5 w-5 text-yellow-500" />
                      <span className="text-sm font-semibold text-yellow-500">Human Override Applied</span>
                    </>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-5">
                <div className="space-y-3 rounded-xl bg-secondary/20 p-4">
                  {[
                    { label: "Applicant", value: selectedDecision.applicant },
                    { label: "Loan Amount", value: selectedDecision.amount },
                    { label: "Date", value: selectedDecision.date },
                    { label: "Reviewer", value: selectedDecision.humanReviewer },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-muted-foreground/70">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>

                <Button className="group w-full gap-3 rounded-xl bg-gradient-to-r from-primary to-accent py-5 font-semibold shadow-lg transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]">
                  <TrendingUp className="h-4 w-4" />
                  View Full Report
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
