"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Shield,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Scale,
  Lock,
  Eye,
  Bell,
} from "lucide-react"

const complianceRules = [
  {
    id: 1,
    name: "Fair Lending Act Compliance",
    status: "passed",
    description: "No discriminatory factors detected in decision process",
    category: "Regulatory",
    lastChecked: "2 mins ago",
  },
  {
    id: 2,
    name: "Data Privacy Requirements",
    status: "passed",
    description: "All personal data handled according to GDPR/CCPA standards",
    category: "Privacy",
    lastChecked: "5 mins ago",
  },
  {
    id: 3,
    name: "Credit Reporting Standards",
    status: "warning",
    description: "Minor discrepancy in credit bureau data refresh timing",
    category: "Reporting",
    lastChecked: "12 mins ago",
  },
  {
    id: 4,
    name: "Anti-Money Laundering",
    status: "passed",
    description: "Transaction patterns within normal parameters",
    category: "AML",
    lastChecked: "1 hour ago",
  },
  {
    id: 5,
    name: "Model Bias Detection",
    status: "failed",
    description: "Potential bias detected in age-related decision factors",
    category: "AI Ethics",
    lastChecked: "3 hours ago",
  },
  {
    id: 6,
    name: "Explainability Requirements",
    status: "passed",
    description: "All decisions provide adequate explanation to applicants",
    category: "Transparency",
    lastChecked: "1 day ago",
  },
]

const policyMessages = [
  {
    id: 1,
    type: "alert",
    title: "Model Bias Review Required",
    message: "The AI model has flagged potential age-related bias. Human review is required before processing applications from this demographic.",
    timestamp: "Today, 3:15 PM",
    action: "Review Now",
  },
  {
    id: 2,
    type: "info",
    title: "Regulatory Update",
    message: "New fair lending guidelines take effect on January 15, 2024. Model parameters will be automatically adjusted.",
    timestamp: "Yesterday, 10:00 AM",
    action: "View Details",
  },
  {
    id: 3,
    type: "success",
    title: "Audit Complete",
    message: "Q4 compliance audit completed successfully. 98.5% compliance rate achieved.",
    timestamp: "Dec 15, 2023",
    action: null,
  },
]

const statusConfig = {
  passed: { 
    icon: CheckCircle2, 
    color: "text-green-500", 
    bg: "bg-green-500/10", 
    gradient: "from-green-500 to-emerald-500",
    glow: "shadow-[0_0_12px_rgba(34,197,94,0.3)]",
    label: "Passed" 
  },
  failed: { 
    icon: XCircle, 
    color: "text-red-500", 
    bg: "bg-red-500/10", 
    gradient: "from-red-500 to-rose-500",
    glow: "shadow-[0_0_12px_rgba(239,68,68,0.3)]",
    label: "Failed" 
  },
  warning: { 
    icon: AlertTriangle, 
    color: "text-yellow-500", 
    bg: "bg-yellow-500/10", 
    gradient: "from-yellow-500 to-amber-500",
    glow: "shadow-[0_0_12px_rgba(234,179,8,0.3)]",
    label: "Warning" 
  },
}

const categoryIcons = {
  Regulatory: Scale,
  Privacy: Lock,
  Reporting: FileText,
  AML: Shield,
  "AI Ethics": Eye,
  Transparency: Eye,
}

export function CompliancePanel() {
  const passedCount = complianceRules.filter(r => r.status === "passed").length
  const failedCount = complianceRules.filter(r => r.status === "failed").length
  const warningCount = complianceRules.filter(r => r.status === "warning").length

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Rules Panel */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
        {/* Decorative gradient */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-1 animate-pulse-glow rounded-xl bg-primary/30 blur-lg" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <div>
                <CardTitle className="heading-display text-xl">Compliance Rules</CardTitle>
                <CardDescription className="mt-1 text-muted-foreground/80">Real-time policy monitoring</CardDescription>
              </div>
            </div>
          </div>
          {/* Stats */}
          <div className="flex flex-wrap gap-2 pt-5">
            <Badge className="gap-1.5 border-green-500/20 bg-green-500/10 px-3 py-1.5 text-green-500 shadow-sm">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {passedCount} Passed
            </Badge>
            <Badge className="gap-1.5 border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5 text-yellow-500 shadow-sm">
              <AlertTriangle className="h-3.5 w-3.5" />
              {warningCount} Warning
            </Badge>
            <Badge className="gap-1.5 border-red-500/20 bg-red-500/10 px-3 py-1.5 text-red-500 shadow-sm">
              <XCircle className="h-3.5 w-3.5" />
              {failedCount} Failed
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-3">
          {complianceRules.map((rule) => {
            const config = statusConfig[rule.status as keyof typeof statusConfig]
            const Icon = config.icon
            const CategoryIcon = categoryIcons[rule.category as keyof typeof categoryIcons] || Shield

            return (
              <div
                key={rule.id}
                className={cn(
                  "group rounded-xl border p-4 transition-all duration-300",
                  rule.status === "failed" && "border-red-500/30 bg-red-500/5 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)]",
                  rule.status === "warning" && "border-yellow-500/30 bg-yellow-500/5 hover:shadow-[0_0_25px_rgba(234,179,8,0.15)]",
                  rule.status === "passed" && "border-border/30 bg-secondary/20 hover:bg-secondary/40"
                )}
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                    config.bg,
                    "group-hover:" + config.glow
                  )}>
                    <Icon className={cn("h-5 w-5", config.color)} />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold transition-colors group-hover:text-primary">{rule.name}</h4>
                      <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-2 py-1">
                        <CategoryIcon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-[10px] font-medium text-muted-foreground">{rule.category}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground/80">{rule.description}</p>
                    <p className="text-[10px] text-muted-foreground/60">Last checked: {rule.lastChecked}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Policy Messages */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
        {/* Decorative gradient */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Policy Messages</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">Important compliance notifications</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-4">
          {policyMessages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "group rounded-xl border p-5 transition-all duration-300",
                message.type === "alert" && "border-red-500/30 bg-red-500/5 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)]",
                message.type === "info" && "border-primary/30 bg-primary/5 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)]",
                message.type === "success" && "border-green-500/30 bg-green-500/5 hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                  message.type === "alert" && "bg-red-500/15",
                  message.type === "info" && "bg-primary/15",
                  message.type === "success" && "bg-green-500/15"
                )}>
                  {message.type === "alert" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                  {message.type === "info" && <FileText className="h-5 w-5 text-primary" />}
                  {message.type === "success" && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">{message.title}</h4>
                    <span className="text-[10px] text-muted-foreground/70">{message.timestamp}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground/80">{message.message}</p>
                  {message.action && (
                    <button className={cn(
                      "text-xs font-semibold transition-all duration-300 hover:underline",
                      message.type === "alert" && "text-red-500 hover:text-red-400",
                      message.type === "info" && "text-primary hover:text-primary/80"
                    )}>
                      {message.action} →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Compliance Score */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-secondary/30 to-accent/10 p-6">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Overall Compliance Score</p>
                <p className="text-xs text-muted-foreground/70">Based on {complianceRules.length} active rules</p>
              </div>
              <div className="text-right">
                <p className="heading-display text-4xl text-primary">
                  {Math.round((passedCount / complianceRules.length) * 100)}%
                </p>
                <p className="text-xs text-muted-foreground/70">Compliant</p>
              </div>
            </div>
            <div className="relative mt-4 h-2.5 overflow-hidden rounded-full bg-secondary/30">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_rgba(139,92,246,0.5)] transition-all duration-700"
                style={{ width: `${(passedCount / complianceRules.length) * 100}%` }}
              >
                <div className="absolute inset-0 animate-shimmer" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
