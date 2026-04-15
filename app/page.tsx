"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useRef, useState } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Zap,
  Shield,
  LineChart,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Play,
  ChevronRight,
  Users,
  Building2,
  Globe,
  LogOut,
} from "lucide-react"

// Animated background orbs
function BackgroundOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="bg-orb bg-orb-primary absolute left-[10%] top-[20%] h-[500px] w-[500px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-orb bg-orb-cyan absolute right-[15%] top-[40%] h-[400px] w-[400px]"
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 30, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-orb bg-orb-accent absolute bottom-[20%] left-[30%] h-[350px] w-[350px]"
        animate={{
          x: [0, 30, -40, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-radial-gradient absolute inset-0" />
    </div>
  )
}

// 3D Floating Card Component
function FloatingCard({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="absolute"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
    >
      <motion.div
        className="glass-card-elevated rounded-2xl p-6 shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/20">
            <CheckCircle2 className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Loan Approved</p>
            <p className="text-xs text-muted-foreground">Confidence: 94.2%</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Hero Section
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden pt-20">
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                AI-Powered Financial Intelligence
              </Badge>
            </motion.div>

            <motion.h1
              className="heading-display text-balance text-5xl tracking-tight md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-foreground">Financial decisions</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                powered by AI.
              </span>
            </motion.h1>

            <motion.p
              className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              TrustOS FinTwin uses advanced machine learning to analyze loan applications with 
              unprecedented accuracy. Make smarter, faster, and more transparent financial decisions.
            </motion.p>

            <motion.div
              className="flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-6 text-base font-semibold shadow-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]"
              >
                <Link href="/dashboard">
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group rounded-xl border-border/50 bg-secondary/30 px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all hover:bg-secondary/50"
              >
                <Link href="/features">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Features
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="group rounded-xl px-8 py-6 text-base font-semibold transition-all hover:bg-secondary/50"
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex items-center gap-8 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>10,000+ Users</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>500+ Institutions</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="h-4 w-4" />
                <span>50+ Countries</span>
              </div>
            </motion.div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden lg:block">
            <motion.div
              className="relative h-[500px] w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Main Dashboard Preview */}
              <div className="glass-card-elevated absolute inset-0 rounded-3xl p-1 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-2xl bg-background/50">
                  {/* Mock Dashboard UI */}
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-destructive/70" />
                      <div className="h-3 w-3 rounded-full bg-warning/70" />
                      <div className="h-3 w-3 rounded-full bg-success/70" />
                    </div>
                    <div className="mt-6 space-y-4">
                      <div className="h-8 w-48 rounded-lg bg-secondary/50" />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-24 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5" />
                        <div className="h-24 rounded-xl bg-gradient-to-br from-success/20 to-success/5" />
                        <div className="h-24 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5" />
                      </div>
                      <div className="h-40 rounded-xl bg-secondary/30" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -left-16 top-20">
                <FloatingCard delay={0.5} />
              </div>
              <div className="absolute -right-8 bottom-32">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <motion.div
                    className="glass-card-elevated rounded-2xl p-4 shadow-2xl"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                        <Brain className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">AI Analysis</p>
                        <p className="text-xs text-muted-foreground">Processing...</p>
                      </div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary/50">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "75%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

// Features Section
const features = [
  {
    icon: Brain,
    title: "AI Decision Engine",
    description: "Advanced ML models analyze applications with 95%+ accuracy, providing instant, explainable decisions.",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    icon: Zap,
    title: "Real-Time Processing",
    description: "Process thousands of applications per second with sub-100ms response times.",
    gradient: "from-warning/20 to-warning/5",
  },
  {
    icon: Shield,
    title: "Regulatory Compliant",
    description: "Built-in compliance with GDPR, FCRA, and ECOA. Full audit trails for every decision.",
    gradient: "from-success/20 to-success/5",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description: "Financial digital twins simulate scenarios and predict outcomes before they happen.",
    gradient: "from-accent/20 to-primary/10",
  },
]

function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
            Features
          </Badge>
          <h2 className="heading-display text-balance text-3xl md:text-4xl lg:text-5xl">
            Everything you need for{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              intelligent lending
            </span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            A complete platform for AI-powered financial decision making, from application to approval.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="glass-card group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-50`} />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// How It Works Section
const steps = [
  {
    number: "01",
    title: "Submit Application",
    description: "Enter applicant data through our secure interface or API integration.",
  },
  {
    number: "02",
    title: "AI Analysis",
    description: "Our ML models analyze 100+ factors in milliseconds with full explainability.",
  },
  {
    number: "03",
    title: "Decision & Insights",
    description: "Receive instant decisions with confidence scores and detailed factor breakdown.",
  },
]

function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary">
            How It Works
          </Badge>
          <h2 className="heading-display text-balance text-3xl md:text-4xl lg:text-5xl">
            From application to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              decision in seconds
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-12 hidden h-px w-full bg-gradient-to-r from-border to-transparent md:block" />
              )}
              <div className="glass-card relative rounded-2xl p-8">
                <span className="heading-display bg-gradient-to-br from-primary/40 to-transparent bg-clip-text text-6xl text-transparent">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="glass-card-elevated relative overflow-hidden rounded-3xl p-12 lg:p-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="heading-display text-balance text-3xl md:text-4xl lg:text-5xl">
              Ready to transform your{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                lending decisions?
              </span>
            </h2>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Join hundreds of financial institutions using TrustOS FinTwin to make smarter, 
              faster, and more transparent decisions.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-6 text-base font-semibold shadow-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]"
              >
                <Link href="/dashboard">
                  <span className="relative z-10 flex items-center gap-2">
                    Launch Dashboard
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-xl border-border/50 bg-secondary/30 px-8 py-6 text-base font-semibold"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/30 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">TrustOS FinTwin</span>
          </div>
          <p className="text-sm text-muted-foreground">
            2026 TrustOS FinTwin. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Navigation
function Navigation({ user, onLogout }: { user: any, onLogout: () => void }) {
  return (
    <motion.nav
      className="fixed left-0 right-0 top-0 z-50 border-b border-border/20 bg-background/50 backdrop-blur-xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">TrustOS FinTwin</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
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
          {user ? (
            <>
              <Button
                asChild
                size="sm"
                className="rounded-lg bg-gradient-to-r from-primary to-accent text-sm font-semibold shadow-lg"
              >
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={onLogout} className="text-sm">
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="text-sm" asChild>
                <Link href="/auth/login">Sign in</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="rounded-lg bg-gradient-to-r from-primary to-accent text-sm font-semibold shadow-lg"
              >
                <Link href="/auth/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  )
}

// Main Page Component
export default function LandingPage() {
  const { user, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push('/dashboard')
    }
  }, [user, router])

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <BackgroundOrbs />
      <Navigation user={user} onLogout={handleLogout} />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
