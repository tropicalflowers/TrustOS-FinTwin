"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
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
  DollarSign,
  Briefcase,
  RefreshCw,
  MessageSquare,
} from "lucide-react"

interface DecisionFactor {
  name: string
  impact: "positive" | "negative" | "neutral"
  weight: number
  description: string
}

interface DecisionResult {
  decision: "approve" | "reject"
  confidence: number
  explanation: string
  factors: DecisionFactor[]
  aiExplanation?: string
  isLoadingExplanation?: boolean
}

interface PredictResponse {
  prediction?: number
  decision: string
  confidence?: number
  probability_approved?: number
  probability_rejected?: number
  explanation?: string
  factors?: DecisionFactor[]
  top_positive_factors?: string[]
  top_negative_factors?: string[]
  feature_importances?: Array<{ feature: string; importance: number; influence: string }>
}

export function AIDecisionPanel() {
  const [employed, setEmployed] = useState(true)
  const [bankBalance, setBankBalance] = useState(15000)
  const [annualSalary, setAnnualSalary] = useState(75000)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DecisionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const analyzeApplication = async () => {
    setIsAnalyzing(true)
    setError(null)

    try {
      console.log("🚀 Sending prediction request with:", {
        employed,
        bankBalance,
        annualSalary,
      })

      // Use Promise.race for timeout instead of AbortController
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Request timed out after 30 seconds. Make sure FastAPI backend is running on port 8000.')), 30000)
      })

      const res = await Promise.race([
        fetch("/api/predict", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            employed: employed ? 1 : 0,
            bank_balance: bankBalance,
            annual_salary: annualSalary,
          }),
        }),
        timeoutPromise
      ])

      if (!res.ok) {
        const message = await res.text()
        console.error("❌ API error response:", res.status, message)
        throw new Error(
          `API error ${res.status}: ${message.substring(0, 100)}... (Check browser console for details)`
        )
      }

      const data: PredictResponse = await res.json()
      console.log("✅ Prediction response received:", data)

      const decisionText = String(data.decision ?? "").toLowerCase()
      const isApproved =
        decisionText.includes("approve") ||
        data.prediction === 1 ||
        (typeof data.probability_approved === "number" &&
          typeof data.probability_rejected === "number" &&
          data.probability_approved >= data.probability_rejected)

      const confidence =
        data.confidence ??
        data.probability_approved ??
        0

      // Generate factors based on input data
      const factors: DecisionFactor[] = [
        {
          name: "Employment Status",
          impact: employed ? "positive" : "negative",
          weight: 35,
          description: employed ? "Currently employed - stable income source" : "Not employed - higher risk factor",
        },
        {
          name: "Bank Balance",
          impact: bankBalance >= 10000 ? "positive" : bankBalance >= 5000 ? "neutral" : "negative",
          weight: 30,
          description:
            bankBalance >= 10000
              ? "Strong financial reserves"
              : bankBalance >= 5000
                ? "Moderate financial reserves"
                : "Low financial reserves",
        },
        {
          name: "Annual Salary",
          impact: annualSalary >= 60000 ? "positive" : annualSalary >= 40000 ? "neutral" : "negative",
          weight: 25,
          description:
            annualSalary >= 60000
              ? "Above average income level"
              : annualSalary >= 40000
                ? "Average income level"
                : "Below average income level",
        },
        {
          name: "Overall Risk Profile",
          impact: isApproved ? "positive" : "negative",
          weight: 10,
          description: isApproved ? "Low risk - meets approval criteria" : "Elevated risk - requires review",
        },
      ]

      setResult({
        decision: isApproved ? "approve" : "reject",
        confidence: confidence,
        explanation: isApproved
          ? "Based on the applicant's employment status, bank balance, and annual salary, this application meets our approval criteria with acceptable risk levels."
          : "The application shows elevated risk due to one or more factors not meeting minimum thresholds. Consider additional documentation or a co-signer.",
        factors: data.factors || factors,
      })

      // Fetch AI explanation
      fetchAIExplanation(isApproved, confidence, factors)
    } catch (err) {
      console.error("❌ Prediction error:", err)
      
      // Try to parse the error response for better messages
      let errorMsg = "Failed to analyze application"
      if (err instanceof Error) {
        const msg = err.message
        if (msg.includes("503")) {
          errorMsg = "⚠️ Failed to connect to backend. FastAPI backend is not running on port 8000. Start it with: cd ml-api && uvicorn main.py:app --reload --port 8000"
        } else if (msg.includes("timeout")) {
          errorMsg = msg // Use the timeout message directly
        } else if (msg.includes("500")) {
          errorMsg = "❌ Server error. Check that backend is running and model files exist (model.pkl, scaler.pkl)"
        } else if (msg.includes("Failed to connect")) {
          errorMsg = "🔗 Cannot connect to backend API. Ensure FastAPI is running on http://localhost:8000"
        } else {
          errorMsg = msg
        }
      }
      
      setError(errorMsg)

      // Fallback to local analysis if API fails
      performLocalAnalysis()
    } finally {
      setIsAnalyzing(false)
    }
  }

  const performLocalAnalysis = () => {
    const employmentScore = employed ? 35 : 0
    const balanceScore = bankBalance >= 10000 ? 30 : bankBalance >= 5000 ? 20 : 10
    const salaryScore = annualSalary >= 60000 ? 25 : annualSalary >= 40000 ? 15 : 5
    const totalScore = employmentScore + balanceScore + salaryScore

    const isApproved = totalScore >= 60
    const confidence = Math.min(95, 50 + totalScore * 0.5)

    const factors: DecisionFactor[] = [
      {
        name: "Employment Status",
        impact: employed ? "positive" : "negative",
        weight: 35,
        description: employed ? "Currently employed - stable income source" : "Not employed - higher risk factor",
      },
      {
        name: "Bank Balance",
        impact: bankBalance >= 10000 ? "positive" : bankBalance >= 5000 ? "neutral" : "negative",
        weight: 30,
        description:
          bankBalance >= 10000
            ? "Strong financial reserves"
            : bankBalance >= 5000
              ? "Moderate financial reserves"
              : "Low financial reserves",
      },
      {
        name: "Annual Salary",
        impact: annualSalary >= 60000 ? "positive" : annualSalary >= 40000 ? "neutral" : "negative",
        weight: 25,
        description:
          annualSalary >= 60000
            ? "Above average income level"
            : annualSalary >= 40000
              ? "Average income level"
              : "Below average income level",
      },
      {
        name: "Overall Risk Profile",
        impact: isApproved ? "positive" : "negative",
        weight: 10,
        description: isApproved ? "Low risk - meets approval criteria" : "Elevated risk - requires review",
      },
    ]

    setResult({
      decision: isApproved ? "approve" : "reject",
      confidence: confidence,
      explanation: isApproved
        ? "Based on the applicant's employment status, bank balance, and annual salary, this application meets our approval criteria."
        : "The application shows elevated risk. Employment status, bank balance, or salary may not meet minimum thresholds.",
      factors,
    })

    fetchAIExplanation(isApproved, confidence, factors)
  }

  const fetchAIExplanation = async (isApproved: boolean, confidence: number, factors: DecisionFactor[]) => {
    setResult((prev) =>
      prev ? { ...prev, isLoadingExplanation: true } : null
    )

    try {
      // Use Promise.race for timeout instead of AbortController
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Explanation request timed out')), 10000)
      })

      const res = await Promise.race([
        fetch("/api/explain", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            decision: isApproved ? "approve" : "reject",
            confidence,
            employed,
            bankBalance,
            annualSalary,
            factors,
          }),
        }),
        timeoutPromise
      ]) as Response

      if (res.ok) {
        const data = await res.json()
        setResult((prev) =>
          prev
            ? {
                ...prev,
                aiExplanation: data.explanation,
                isLoadingExplanation: false,
              }
            : null
        )
      } else {
        console.warn("Explanation endpoint returned non-200 status, will use default explanation")
        setResult((prev) =>
          prev ? { ...prev, isLoadingExplanation: false } : null
        )
      }
    } catch (err) {
      console.warn("AI explanation error (non-critical):", err)
      // Silently fail - explanation is optional, main decision is already shown
      setResult((prev) =>
        prev ? { ...prev, isLoadingExplanation: false } : null
      )
    }
  }

  const resetAnalysis = () => {
    setResult(null)
    setError(null)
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
              <CardDescription className="mt-1 text-muted-foreground/80">
                Enter applicant details for analysis
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative space-y-8">
          {/* Employment Status */}
          <div className="flex items-center justify-between rounded-xl bg-secondary/30 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <Label htmlFor="employed" className="text-sm font-semibold">
                  Employment Status
                </Label>
                <p className="text-xs text-muted-foreground">Is the applicant currently employed?</p>
              </div>
            </div>
            <Switch
              id="employed"
              checked={employed}
              onCheckedChange={(checked) => {
                setEmployed(checked)
                resetAnalysis()
              }}
            />
          </div>

          {/* Bank Balance */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <DollarSign className="h-5 w-5 text-success" />
                </div>
                <label className="text-sm font-semibold">Bank Balance</label>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={bankBalance}
                  onChange={(e) => {
                    setBankBalance(Number(e.target.value))
                    resetAnalysis()
                  }}
                  className="h-10 w-32 rounded-lg border-border/50 bg-secondary/30 pl-7 text-right font-bold focus:border-primary focus:ring-primary"
                  min={0}
                  max={1000000}
                />
              </div>
            </div>
            <div className="flex gap-2">
              {[5000, 10000, 25000, 50000].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setBankBalance(amount)
                    resetAnalysis()
                  }}
                  className={cn(
                    "flex-1 text-xs",
                    bankBalance === amount && "border-primary bg-primary/10 text-primary"
                  )}
                >
                  ${(amount / 1000).toFixed(0)}k
                </Button>
              ))}
            </div>
          </div>

          {/* Annual Salary */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <label className="text-sm font-semibold">Annual Salary</label>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={annualSalary}
                  onChange={(e) => {
                    setAnnualSalary(Number(e.target.value))
                    resetAnalysis()
                  }}
                  className="h-10 w-32 rounded-lg border-border/50 bg-secondary/30 pl-7 text-right font-bold focus:border-primary focus:ring-primary"
                  min={0}
                  max={1000000}
                />
              </div>
            </div>
            <div className="flex gap-2">
              {[40000, 60000, 80000, 100000].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAnnualSalary(amount)
                    resetAnalysis()
                  }}
                  className={cn(
                    "flex-1 text-xs",
                    annualSalary === amount && "border-primary bg-primary/10 text-primary"
                  )}
                >
                  ${(amount / 1000).toFixed(0)}k
                </Button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Using local analysis as fallback.</p>
            </div>
          )}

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
      <Card
        className={cn(
          "glass-card-elevated card-interactive relative overflow-hidden border-border/30 transition-all duration-500",
          result && result.decision === "approve" && "border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.15)]",
          result && result.decision === "reject" && "border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
        )}
      >
        {/* Dynamic gradient based on result */}
        {result && (
          <div
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity duration-500",
              result.decision === "approve" && "bg-gradient-to-br from-green-500/10 via-transparent to-transparent",
              result.decision === "reject" && "bg-gradient-to-br from-red-500/10 via-transparent to-transparent"
            )}
          />
        )}

        <CardHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="heading-display text-xl">Decision Output</CardTitle>
              <CardDescription className="mt-1 text-muted-foreground/80">
                AI-powered risk assessment results
              </CardDescription>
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
              <p className="mt-6 text-sm font-medium text-muted-foreground">AI is analyzing the application...</p>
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
                  <div
                    className={cn(
                      "relative flex h-16 w-16 items-center justify-center rounded-2xl",
                      result.decision === "approve"
                        ? "bg-gradient-to-br from-green-500/20 to-emerald-500/20"
                        : "bg-gradient-to-br from-red-500/20 to-rose-500/20"
                    )}
                  >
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
                  <p
                    className={cn(
                      "heading-display text-3xl",
                      result.decision === "approve" ? "text-green-500" : "text-red-500"
                    )}
                  >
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

              {/* AI-Generated Explanation */}
              {(result.aiExplanation || result.isLoadingExplanation) && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    <span className="heading-label">AI Explanation</span>
                    <Badge variant="outline" className="ml-auto text-xs">
                      Powered by OpenAI
                    </Badge>
                  </div>
                  {result.isLoadingExplanation ? (
                    <div className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 animate-spin text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Generating detailed explanation...</p>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-foreground/90">{result.aiExplanation}</p>
                  )}
                </div>
              )}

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
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        factor.impact === "positive" && "bg-green-500/15",
                        factor.impact === "negative" && "bg-red-500/15",
                        factor.impact === "neutral" && "bg-yellow-500/15"
                      )}
                    >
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
                        <Badge variant="outline" className="border-border/50 bg-secondary/30 text-xs font-medium">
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
