"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import {
  Brain,
  Sparkles,
  CheckCircle2,
  XCircle,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  ArrowRight,
  Loader2,
  Zap,
} from "lucide-react"

interface DecisionResult {
  decision: "approve" | "reject"
  confidence: number
  explanation: string
  factors: Array<{
    name: string
    impact: "positive" | "negative" | "neutral"
    weight: number
    description: string
  }>
}
const handleSubmit = async () => {
  const res = await fetch("http://localhost:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      income: income,
      credit_score: creditScore,
      loan_amount: loanAmount,
    }),
  });

  const data = await res.json();
  console.log(data);
};

export function AIDecisionPanel() {
  const [income, setIncome] = useState(75000)
  const [creditScore, setCreditScore] = useState(720)
  const [loanAmount, setLoanAmount] = useState(25000)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DecisionResult | null>(null)

  const analyzeApplication = () => {
    setIsAnalyzing(true)
    
    setTimeout(() => {
      const dti = (loanAmount * 0.03) / (income / 12)
      const score = creditScore
      const isApproved = score >= 680 && dti < 0.4

      setResult({
        decision: isApproved ? "approve" : "reject",
        confidence: isApproved ? 87 + Math.random() * 10 : 65 + Math.random() * 15,
        explanation: isApproved
          ? "Based on the applicant's strong credit history, stable income, and favorable debt-to-income ratio, this application meets our approval criteria."
          : "The application shows elevated risk due to the debt-to-income ratio exceeding recommended thresholds or credit score falling below minimum requirements.",
        factors: [
          {
            name: "Credit Score",
            impact: score >= 700 ? "positive" : score >= 650 ? "neutral" : "negative",
            weight: 35,
            description: score >= 700 ? "Excellent credit history" : score >= 650 ? "Average credit history" : "Below average credit",
          },
          {
            name: "Debt-to-Income",
            impact: dti < 0.3 ? "positive" : dti < 0.4 ? "neutral" : "negative",
            weight: 30,
            description: dti < 0.3 ? "Low debt burden" : dti < 0.4 ? "Moderate debt burden" : "High debt burden",
          },
          {
            name: "Income Stability",
            impact: "positive",
            weight: 20,
            description: "Consistent employment history",
          },
          {
            name: "Loan Amount",
            impact: loanAmount > income * 0.5 ? "negative" : "positive",
            weight: 15,
            description: loanAmount > income * 0.5 ? "High relative to income" : "Reasonable relative to income",
          },
        ],
      })
      setIsAnalyzing(false)
    }, 1500)
  }

  const resetAnalysis = () => {
    setResult(null)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Input Panel */}
      <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
        {/* Decorative gradient */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
        
        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 animate-pulse-glow rounded-xl bg-primary/30 blur-lg" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <CardTitle className="heading-display text-xl">AI Decision Engine</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">Enter applicant details for analysis</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-8">
          {/* Annual Income */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold">Annual Income</label>
              <span className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                ${income.toLocaleString()}
              </span>
            </div>
            <Slider
              value={[income]}
              onValueChange={(value) => {
                setIncome(value[0])
                resetAnalysis()
              }}
              min={20000}
              max={300000}
              step={5000}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground/70">
              <span>$20k</span>
              <span>$300k</span>
            </div>
          </div>

          {/* Credit Score */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold">Credit Score</label>
              <Input
                type="number"
                value={creditScore}
                onChange={(e) => {
                  setCreditScore(Number(e.target.value))
                  resetAnalysis()
                }}
                className="h-9 w-24 rounded-lg border-border/50 bg-secondary/30 text-center font-bold focus:border-primary focus:ring-primary"
                min={300}
                max={850}
              />
            </div>
            <Slider
              value={[creditScore]}
              onValueChange={(value) => {
                setCreditScore(value[0])
                resetAnalysis()
              }}
              min={300}
              max={850}
              step={1}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground/70">
              <span>300 (Poor)</span>
              <span>850 (Excellent)</span>
            </div>
          </div>

          {/* Loan Amount */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold">Requested Loan Amount</label>
              <span className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                ${loanAmount.toLocaleString()}
              </span>
            </div>
            <Slider
              value={[loanAmount]}
              onValueChange={(value) => {
                setLoanAmount(value[0])
                resetAnalysis()
              }}
              min={1000}
              max={100000}
              step={1000}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground/70">
              <span>$1k</span>
              <span>$100k</span>
            </div>
          </div>

          {/* Analyze Button */}
          <Button
            onClick={analyzeApplication}
            disabled={isAnalyzing}
            className="group relative w-full gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent py-6 text-base font-semibold shadow-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
            size="lg"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            {isAnalyzing ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="h-5 w-5" />
                Analyze Application
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Output Panel */}
      <Card className={cn(
        "glass-card-elevated card-interactive relative overflow-hidden border-border/30 transition-all duration-500",
        result && result.decision === "approve" && "border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.15)]",
        result && result.decision === "reject" && "border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
      )}>
        {/* Dynamic gradient based on result */}
        {result && (
          <div className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            result.decision === "approve" && "bg-gradient-to-br from-green-500/10 via-transparent to-transparent",
            result.decision === "reject" && "bg-gradient-to-br from-red-500/10 via-transparent to-transparent"
          )} />
        )}

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Decision Output</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">AI-powered risk assessment results</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative">
          {!result && !isAnalyzing && (
            <div className="flex h-80 flex-col items-center justify-center text-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-primary/10 blur-xl" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary/50">
                  <Brain className="h-10 w-10 text-muted-foreground/50" />
                </div>
              </div>
              <p className="mt-6 max-w-[200px] text-sm text-muted-foreground/70">
                Enter applicant details and click analyze to see AI decision
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex h-80 flex-col items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                </div>
              </div>
              <p className="mt-6 text-sm font-medium text-muted-foreground">
                AI is analyzing the application...
              </p>
              <div className="mt-4 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-2 w-2 animate-pulse rounded-full bg-primary"
                    style={{ animationDelay: `${i * 200}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6">
              {/* Decision Badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "relative flex h-16 w-16 items-center justify-center rounded-2xl",
                    result.decision === "approve" 
                      ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20" 
                      : "bg-gradient-to-br from-red-500/20 to-rose-500/20"
                  )}>
                    {result.decision === "approve" && (
                      <div className="absolute inset-0 animate-pulse-glow rounded-2xl bg-green-500/20 blur-lg" />
                    )}
                    {result.decision === "approve" ? (
                      <CheckCircle2 className="relative h-8 w-8 text-green-500" />
                    ) : (
                      <XCircle className="relative h-8 w-8 text-red-500" />
                    )}
                  </div>
                  <div>
                    <Badge
                      className={cn(
                        "px-4 py-1.5 text-sm font-bold shadow-lg",
                        result.decision === "approve"
                          ? "border-green-500/30 bg-green-500/15 text-green-500"
                          : "border-red-500/30 bg-red-500/15 text-red-500"
                      )}
                    >
                      {result.decision === "approve" ? "APPROVED" : "REJECTED"}
                    </Badge>
                    <p className="mt-1.5 text-xs text-muted-foreground">AI Decision</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "heading-display text-3xl",
                    result.decision === "approve" ? "text-green-500" : "text-red-500"
                  )}>
                    {result.confidence.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Confidence</p>
                </div>
              </div>

              {/* Explanation */}
              <div className="rounded-xl bg-secondary/30 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-primary" />
                  <span className="heading-label">Explanation</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{result.explanation}</p>
              </div>

              {/* Key Factors */}
              <div className="space-y-3">
                <span className="heading-label">Key Decision Factors</span>
                {result.factors.map((factor) => (
                  <div
                    key={factor.name}
                    className={cn(
                      "group flex items-center gap-4 rounded-xl border border-border/30 bg-secondary/20 p-4 transition-all duration-300",
                      "hover:bg-secondary/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                    )}
                  >
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      factor.impact === "positive" && "bg-green-500/15",
                      factor.impact === "negative" && "bg-red-500/15",
                      factor.impact === "neutral" && "bg-yellow-500/15"
                    )}>
                      {factor.impact === "positive" ? (
                        <TrendingUp className="h-5 w-5 text-green-500" />
                      ) : factor.impact === "negative" ? (
                        <TrendingDown className="h-5 w-5 text-red-500" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{factor.name}</span>
                        <Badge 
                          variant="outline" 
                          className="border-border/50 bg-secondary/30 text-xs font-medium"
                        >
                          {factor.weight}% weight
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{factor.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
