"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, Brain, BookOpen, Code, Zap, Users } from "lucide-react"

function Navigation() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/20 backdrop-blur-xl bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">TrustTwin</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="/pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Pricing
          </Link>
          <Link href="/docs" className="text-sm font-medium text-foreground">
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
        </div>

      </div>
    </nav>
  )
}

const docSections = [
  {
    title: "Getting Started",
    description: "Quick start guide to set up your first AI-powered loan evaluation workflow and connect to the TrustOS FinTwin platform.",
    icon: BookOpen,
    href: "#getting-started",
  },
  {
    title: "AI Decision Engine",
    description: "Learn how our machine learning models analyze loan applications with 94%+ accuracy and generate real-time approval recommendations.",
    icon: Code,
    href: "#ai-engine",
  },
  {
    title: "Digital Twin Simulation",
    description: "Create and manage financial models to simulate borrower outcomes, test scenarios, and optimize portfolio performance.",
    icon: Zap,
    href: "#digital-twins",
  },
  {
    title: "Compliance & Security",
    description: "Enterprise-grade security with full audit trails, regulatory compliance monitoring, and data protection standards.",
    icon: Users,
    href: "#compliance",
  },
  {
    title: "API Integration",
    description: "Complete REST API documentation for integrating TrustOS FinTwin into your existing loan management systems.",
    icon: Code,
    href: "#api-integration",
  },
  {
    title: "Architecture Overview",
    description: "Technical deep-dive into our microservices architecture, ML pipeline, and real-time data processing capabilities.",
    icon: Zap,
    href: "#architecture",
  },
]

export default function DocsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="relative pt-24">
        <div className="relative overflow-hidden py-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-gradient opacity-20" />

          <div className="relative mx-auto max-w-7xl flex flex-col items-center justify-center px-6 text-center">
            <Badge className="mb-5 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
              <BookOpen className="mr-2 h-3.5 w-3.5" />
              Documentation
            </Badge>

            <h1 className="heading-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Everything you need to know about TrustOS FinTwin.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Comprehensive guides, API references, and best practices to help you integrate AI-powered financial decision making into your workflows.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button variant="outline" asChild size="lg" className="rounded-xl px-8 py-4">
                <Link href="#getting-started" className="flex items-center gap-2">
                  Read Docs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {docSections.map((section) => {
              const Icon = section.icon
              return (
                <Card key={section.title} className="glass-card-elevated rounded-3xl border-border/30 p-5">
                  <CardHeader className="space-y-3 p-0">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary/20 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 pt-3">
                    <CardDescription className="text-muted-foreground mb-4">
                      {section.description}
                    </CardDescription>
                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                      <Link href={section.href}>Read more</Link>
                    </Button>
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
