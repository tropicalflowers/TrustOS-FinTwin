"use client"

import Link from "next/link"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, Brain, Moon, Sun, BookOpen, Code, Zap, Users } from "lucide-react"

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
          <Button variant="ghost" size="icon" onClick={() => setTheme(isDark ? "light" : "dark")}> 
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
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
                    <CardDescription className="text-muted-foreground mb-4">{section.description}</CardDescription>
                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                      <Link href={section.href}>Read more</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Detailed Documentation Sections */}
          <div className="mt-16 space-y-16">
            {/* Project Overview */}
            <div id="overview" className="space-y-6">
              <h2 className="text-3xl font-bold">What is TrustOS FinTwin?</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  TrustOS FinTwin is an AI-powered financial decision platform that revolutionizes loan underwriting
                  through advanced machine learning and digital twin technology. Our platform combines predictive analytics,
                  real-time risk assessment, and human-AI collaboration to deliver unprecedented accuracy in financial decision-making.
                </p>
                <p>
                  Built for modern financial institutions, TrustOS FinTwin processes loan applications with 94%+ accuracy,
                  reduces approval times by 75%, and ensures full regulatory compliance. The platform serves over 500 institutions
                  across 50+ countries, handling millions of loan evaluations annually.
                </p>
              </div>
            </div>

            {/* Getting Started */}
            <div id="getting-started" className="space-y-6">
              <h2 className="text-3xl font-bold">Getting Started</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">1. Create Your Account</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Sign up for a free trial account. Choose from Starter, Growth, or Enterprise plans based on your evaluation volume.
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">2. Connect Your Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Integrate your loan application data through our secure API or upload CSV files for batch processing.
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">3. Configure Policies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Set up your lending criteria, risk thresholds, and compliance rules in the dashboard.
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">4. Start Evaluating</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Begin processing loan applications with AI-powered recommendations and real-time risk scoring.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* AI Decision Engine */}
            <div id="ai-engine" className="space-y-6">
              <h2 className="text-3xl font-bold">AI Decision Engine</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Our proprietary AI decision engine uses ensemble machine learning models trained on millions of
                  historical loan outcomes. The system combines multiple algorithms including gradient boosting,
                  neural networks, and custom risk models to deliver industry-leading accuracy.
                </p>
                <h3 className="text-2xl font-semibold text-foreground">Key Features:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Real-time Scoring:</strong> Instant risk assessment with confidence scores</li>
                  <li><strong>Explainable AI:</strong> Clear reasoning behind every decision with factor importance</li>
                  <li><strong>Continuous Learning:</strong> Models improve with each decision and feedback</li>
                  <li><strong>Multi-factor Analysis:</strong> Considers credit history, income stability, market conditions</li>
                  <li><strong>Fraud Detection:</strong> Advanced anomaly detection for suspicious applications</li>
                </ul>
                <h3 className="text-2xl font-semibold text-foreground">Accuracy Metrics:</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="text-center p-4 bg-secondary/20 rounded-lg">
                    <div className="text-2xl font-bold text-primary">94.2%</div>
                    <div className="text-sm">Prediction Accuracy</div>
                  </div>
                  <div className="text-center p-4 bg-secondary/20 rounded-lg">
                    <div className="text-2xl font-bold text-primary">75%</div>
                    <div className="text-sm">Faster Processing</div>
                  </div>
                  <div className="text-center p-4 bg-secondary/20 rounded-lg">
                    <div className="text-2xl font-bold text-primary">60%</div>
                    <div className="text-sm">Risk Reduction</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Digital Twin Simulation */}
            <div id="digital-twins" className="space-y-6">
              <h2 className="text-3xl font-bold">Digital Twin Simulation</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Digital twins are virtual representations of your loan portfolio that allow you to simulate
                  various scenarios and predict outcomes before making real-world decisions. Our platform creates
                  dynamic models that evolve with market conditions and borrower behavior.
                </p>
                <h3 className="text-2xl font-semibold text-foreground">Simulation Capabilities:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Portfolio Stress Testing:</strong> Simulate economic downturns and market shocks</li>
                  <li><strong>Rate Optimization:</strong> Test different interest rate scenarios</li>
                  <li><strong>Risk Distribution:</strong> Analyze concentration risk across borrower segments</li>
                  <li><strong>Payment Behavior:</strong> Model prepayment and default probabilities</li>
                  <li><strong>Regulatory Impact:</strong> Assess effects of policy changes</li>
                </ul>
                <p>
                  Each digital twin is built using historical data, current market conditions, and predictive
                  algorithms to provide accurate scenario planning for your lending decisions.
                </p>
              </div>
            </div>

            {/* Compliance & Security */}
            <div id="compliance" className="space-y-6">
              <h2 className="text-3xl font-bold">Compliance & Security</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  TrustOS FinTwin maintains the highest standards of data security and regulatory compliance.
                  Our platform is SOC 2 Type II certified and compliant with GDPR, CCPA, and major financial regulations.
                </p>
                <h3 className="text-2xl font-semibold text-foreground">Security Features:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>End-to-end Encryption:</strong> All data encrypted in transit and at rest</li>
                  <li><strong>Role-based Access:</strong> Granular permissions and audit logging</li>
                  <li><strong>Data Anonymization:</strong> PII protection for model training</li>
                  <li><strong>Regular Audits:</strong> Third-party security assessments</li>
                  <li><strong>Incident Response:</strong> 24/7 monitoring and rapid response</li>
                </ul>
                <h3 className="text-2xl font-semibold text-foreground">Compliance Standards:</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div className="text-center p-3 bg-secondary/20 rounded-lg">
                    <div className="font-semibold">SOC 2</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/20 rounded-lg">
                    <div className="font-semibold">GDPR</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/20 rounded-lg">
                    <div className="font-semibold">CCPA</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/20 rounded-lg">
                    <div className="font-semibold">ISO 27001</div>
                  </div>
                </div>
              </div>
            </div>

            {/* API Integration */}
            <div id="api-integration" className="space-y-6">
              <h2 className="text-3xl font-bold">API Integration</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Integrate TrustOS FinTwin seamlessly into your existing loan management systems using our
                  comprehensive REST API. Process applications in real-time or batch mode with full webhook support.
                </p>
                <h3 className="text-2xl font-semibold text-foreground">API Endpoints:</h3>
                <div className="bg-secondary/20 p-4 rounded-lg font-mono text-sm">
                  <div className="space-y-2">
                    <div><span className="text-primary">POST</span> /api/v1/applications - Submit loan application</div>
                    <div><span className="text-primary">GET</span> /api/v1/applications/:id - Get application status</div>
                    <div><span className="text-primary">POST</span> /api/v1/simulate - Run portfolio simulation</div>
                    <div><span className="text-primary">GET</span> /api/v1/compliance/report - Generate compliance report</div>
                  </div>
                </div>
                <p>
                  All API calls include comprehensive error handling, rate limiting, and detailed response schemas.
                  Webhook notifications keep your systems updated in real-time.
                </p>
              </div>
            </div>

            {/* Architecture Overview */}
            <div id="architecture" className="space-y-6">
              <h2 className="text-3xl font-bold">Architecture Overview</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  TrustOS FinTwin runs on a modern microservices architecture designed for scalability,
                  reliability, and real-time processing. Our infrastructure handles millions of requests daily
                  with sub-second response times.
                </p>
                <h3 className="text-2xl font-semibold text-foreground">Core Components:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Frontend Dashboard:</strong> React/Next.js application with real-time updates</li>
                  <li><strong>ML Engine:</strong> Python-based microservices with TensorFlow and scikit-learn</li>
                  <li><strong>Data Pipeline:</strong> Apache Kafka for real-time data streaming</li>
                  <li><strong>Database Layer:</strong> PostgreSQL with Redis caching</li>
                  <li><strong>API Gateway:</strong> Load-balanced REST endpoints with authentication</li>
                  <li><strong>Monitoring:</strong> ELK stack with custom dashboards</li>
                </ul>
                <p>
                  The system is deployed on cloud infrastructure with auto-scaling, multi-region redundancy,
                  and comprehensive monitoring to ensure 99.9% uptime.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
