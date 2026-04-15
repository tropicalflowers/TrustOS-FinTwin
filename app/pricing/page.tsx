"use client"

import Link from "next/link"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, Brain, Moon, Sun, Shield, Layers, Zap, CheckCircle2 } from "lucide-react"

function Navigation() {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const isDark = theme === "dark"
  const textClass = isDark ? "text-white" : "text-foreground"
  const bgClass = isDark ? "bg-black/70" : "bg-background/70"

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b border-border/20 backdrop-blur-xl ${bgClass}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className={`text-lg font-bold ${textClass}`}>TrustOS FinTwin</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-foreground">
            Pricing
          </Link>
          <Link href="/docs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Docs
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-sm">
            Sign in
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-lg bg-gradient-to-r from-primary to-accent text-sm font-semibold shadow-lg"
          >
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setTheme(isDark ? "light" : "dark")}> 
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </nav>
  )
}

const pricingPlans = [
  {
    title: "Starter",
    price: "$29",
    cadence: "per month",
    description: "Ideal for small teams and pilot programs that need fast underwriting with clear AI guidance.",
    features: [
      "Credit risk scoring",
      "Decision explainability",
      "Basic compliance alerts",
      "Dashboard reporting",
    ],
    accent: "from-primary to-accent",
  },
  {
    title: "Growth",
    price: "$99",
    cadence: "per month",
    description: "For scaling lenders that need portfolio simulation, approval workflow, and more robust regulatory checks.",
    features: [
      "Advanced loan analytics",
      "Digital twin scenarios",
      "Human + AI review workflows",
      "Priority support",
    ],
    accent: "from-success to-teal-500",
  },
  {
    title: "Enterprise",
    price: "Custom",
    cadence: "tailored plan",
    description: "Designed for large institutions with custom policies, data integrations, and enterprise-level compliance.",
    features: [
      "Full API access",
      "Custom policy engine",
      "Dedicated onboarding",
      "Regulatory audit export",
    ],
    accent: "from-accent to-fuchsia-500",
  },
]

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="relative pt-24">
        <div className="relative overflow-hidden py-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-gradient opacity-20" />
          <div className="relative mx-auto max-w-7xl flex flex-col items-center justify-center px-6 text-center">
            <Badge className="mb-5 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
              Pricing
            </Badge>
            <h1 className="heading-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Straightforward pricing for every stage of growth.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Choose the plan that matches your current evaluation cycle, from small pilots to enterprise adoption. Every tier includes AI-powered decision support and built-in compliance.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="/features" className="flex items-center gap-2">
                  View Features
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.title} className="glass-card-elevated rounded-3xl border-border/30 p-5">
                <CardHeader className="space-y-4 p-0">
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br ${plan.accent} text-white`}>
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{plan.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">{plan.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                  <div className="mb-6">
                    <div className="text-5xl font-semibold">{plan.price}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{plan.cadence}</p>
                  </div>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild size="lg" className="mt-8 w-full rounded-2xl bg-gradient-to-r from-primary to-accent text-white">
                    <Link href="/dashboard">Choose plan</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 grid gap-6 rounded-3xl border border-border/30 bg-secondary/5 p-8 text-center">
            <p className="text-lg font-semibold text-foreground">Need something more customized?</p>
            <p className="max-w-2xl mx-auto text-sm leading-7 text-muted-foreground">
              Our enterprise plan supports custom policy engines, systems integration, and dedicated regulatory onboarding for financial institutions that require tailored compliance workflows.
            </p>
            <Button asChild size="lg" className="mx-auto rounded-xl bg-gradient-to-r from-primary to-accent text-white px-10 py-4">
              <Link href="/dashboard">Contact Sales</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
