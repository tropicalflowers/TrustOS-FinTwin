"use client"

import Link from "next/link"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Brain,
  Zap,
  Sparkles,
  Layers,
  Shield,
  Users,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react"

const featureSections = [
  {
    title: "AI Decision Engine",
    description:
      "Evaluate applications with machine learning, generate approval and rejection recommendations, and surface the confidence score plus the key factors behind each decision.",
    icon: Brain,
  },
  {
    title: "Digital Twin Simulation",
    description:
      "Build digital financial models to test borrower and portfolio outcomes, run what-if scenarios, and compare results before taking action.",
    icon: Layers,
  },
  {
    title: "Compliance Monitoring",
    description:
      "Keep every decision audit-ready with policy alerts, regulatory scorecards, and a full trail of reviews and approvals.",
    icon: Shield,
  },
  {
    title: "Human + AI Review",
    description:
      "Bring together underwriters and AI recommendations in one workflow, capture reviewer feedback, and improve future predictions over time.",
    icon: Users,
  },
]

function Navigation() {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const isDark = theme === "dark"
  const textClass = isDark ? "text-white" : "text-foreground"
  const bgClass = isDark ? "bg-black/70" : "bg-background/70"

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b border-border/20 backdrop-blur-xl ${bgClass}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-primary to-accent">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className={`text-lg font-bold ${textClass}`}>TrustOS FinTwin</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm font-medium text-foreground">
            Features
          </Link>
          <Link href="/pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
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
            className="rounded-lg bg-linear-to-r from-primary to-accent text-sm font-semibold shadow-lg"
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

export default function FeaturesPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="relative pt-24">
        <div className="relative overflow-hidden py-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-gradient opacity-20" />
          <div className="relative mx-auto max-w-7xl flex flex-col items-center justify-center px-6 text-center">
            <Badge className="mb-5 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Explore
            </Badge>
            <h1 className="heading-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Explore the core features of TrustOS FinTwin.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              A clean, centered overview of the website capabilities, powered by the same landing navigation and built for easy browsing.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="/dashboard" className="flex items-center gap-2">
                  View Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="/" className="flex items-center gap-2">
                  Back to Landing
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
            {featureSections.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="glass-card-elevated rounded-3xl border-border/30 p-5">
                  <CardHeader className="space-y-3 p-0">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary/20 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 pt-3">
                    <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
