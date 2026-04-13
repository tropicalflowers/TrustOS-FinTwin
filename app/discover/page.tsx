"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  Newspaper,
  ChevronRight,
  Home,
  Sparkles,
  Globe,
  Briefcase,
  Laptop,
  Heart,
  Trophy,
  Music,
  Atom,
  Lightbulb,
  DollarSign,
  LineChart,
  Search,
  BarChart,
  Users,
  FileText,
  Moon,
  Sun,
  Compass,
  Star,
  Share2,
} from "lucide-react"
import { useState } from "react"

const featuredArticles = [
  {
    id: 1,
    title: "South Korea's Lee to visit China next week",
    image: "/south-korea-china-diplomatic-meeting.jpg",
    sources: 59,
    timestamp: "8 minutes ago",
    featured: true,
  },
  {
    id: 2,
    title: "China orders chipmakers to use 50% domestic equipment",
    image: "/semiconductor-chip-manufacturing.jpg",
    sources: 76,
    timestamp: "1 hour ago",
  },
  {
    id: 3,
    title: "College Football Playoff quarterfinals begin Wednesday",
    image: "/college-football-playoff-stadium.jpg",
    sources: 60,
    timestamp: "2 hours ago",
  },
  {
    id: 4,
    title: "US grants Samsung, SK Hynix annual chip export licenses",
    image: "/samsung-technology-manufacturing.jpg",
    sources: 61,
    timestamp: "3 hours ago",
  },
  {
    id: 5,
    title: "2025 among three hottest years despite no El Niño",
    image: "/climate-change-global-warming.jpg",
    sources: 76,
    timestamp: "3 hours ago",
  },
  {
    id: 6,
    title: "Taiwan's Lai vows no escalation as China drills enter second day",
    image: "/taiwan-military-defense.jpg",
    sources: 72,
    timestamp: "6 hours ago",
  },
]

const trendingCompanies = [
  { name: "NVIDIA", ticker: "NVDA", price: "$188.22", change: "-1.21%", negative: true },
  { name: "Tesla", ticker: "TSLA", price: "$459.64", change: "-3.27%", negative: true },
  { name: "Micron", ticker: "MU", price: "$294.37", change: "+3.36%", negative: false },
  { name: "Meta", ticker: "META", price: "$658.69", change: "-0.69%", negative: true },
]

const navMenus = {
  home: {
    title: "Discover Home",
    icon: Home,
    links: [
      { label: "Featured Stories", href: "#" },
      { label: "Today's Highlights", href: "#" },
      { label: "Editor's Picks", href: "#" },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  forYou: {
    title: "For You",
    icon: Sparkles,
    links: [
      { label: "Personalized Feed", href: "#", icon: ChevronRight },
      { label: "Recommended Topics", href: "#", icon: Star },
      { label: "Your Interests", href: "#", icon: Users },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  topNews: {
    title: "Top News",
    icon: Newspaper,
    links: [
      { label: "Breaking News", href: "#", icon: Newspaper },
      { label: "Most Popular", href: "#", icon: TrendingUp },
      { label: "Trending Now", href: "#", icon: BarChart },
      { label: "Editor's Choice", href: "#", icon: FileText },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  world: {
    title: "World",
    icon: Globe,
    links: [
      { label: "International", href: "#", icon: Globe },
      { label: "Asia Pacific", href: "#", icon: DollarSign },
      { label: "Europe", href: "#", icon: Users },
      { label: "Americas", href: "#", icon: Globe },
      { label: "Middle East", href: "#", icon: Users },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  business: {
    title: "Business",
    icon: Briefcase,
    links: [
      { label: "Markets", href: "#", icon: DollarSign },
      { label: "Economy", href: "#", icon: TrendingUp },
      { label: "Finance", href: "#", icon: DollarSign },
      { label: "Startups", href: "#", icon: Users },
      { label: "Real Estate", href: "#", icon: DollarSign },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  technology: {
    title: "Technology",
    icon: Laptop,
    links: [
      { label: "AI & Machine Learning", href: "#", icon: Laptop },
      { label: "Software", href: "#", icon: Laptop },
      { label: "Hardware", href: "#", icon: Laptop },
      { label: "Cybersecurity", href: "#", icon: Laptop },
      { label: "Gadgets", href: "#", icon: Laptop },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  science: {
    title: "Science",
    icon: Atom,
    links: [
      { label: "Space", href: "#", icon: Atom },
      { label: "Physics", href: "#", icon: Atom },
      { label: "Biology", href: "#", icon: Atom },
      { label: "Environment", href: "#", icon: Atom },
      { label: "Research", href: "#", icon: Atom },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  innovation: {
    title: "Innovation",
    icon: Lightbulb,
    links: [
      { label: "Emerging Tech", href: "#", icon: Lightbulb },
      { label: "Future Trends", href: "#", icon: LineChart },
      { label: "Design", href: "#", icon: Lightbulb },
      { label: "Inventions", href: "#", icon: Lightbulb },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  health: {
    title: "Health",
    icon: Heart,
    links: [
      { label: "Medical News", href: "#", icon: Heart },
      { label: "Wellness", href: "#", icon: Heart },
      { label: "Nutrition", href: "#", icon: Heart },
      { label: "Mental Health", href: "#", icon: Heart },
      { label: "Fitness", href: "#", icon: Heart },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  sports: {
    title: "Sports",
    icon: Trophy,
    links: [
      { label: "Football", href: "#", icon: Trophy },
      { label: "Basketball", href: "#", icon: Trophy },
      { label: "Baseball", href: "#", icon: Trophy },
      { label: "Soccer", href: "#", icon: Trophy },
      { label: "Olympics", href: "#", icon: Trophy },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
  entertainment: {
    title: "Entertainment",
    icon: Music,
    links: [
      { label: "Movies", href: "#", icon: Music },
      { label: "TV Shows", href: "#", icon: Music },
      { label: "Music", href: "#", icon: Music },
      { label: "Celebrity News", href: "#", icon: Music },
      { label: "Gaming", href: "#", icon: Music },
    ],
    starterLinks: ["Quick search", "Trending topics", "Saved articles"],
  },
}

const getNavTitle = (nav: string | null) => {
  if (nav) {
    return navMenus[nav as keyof typeof navMenus].title
  }
  return ""
}

function getNavLinks(nav: string) {
  switch (nav) {
    case "home":
      return [
        { icon: <Home className="h-4 w-4" />, label: "Home" },
        { icon: <Sparkles className="h-4 w-4" />, label: "For You" },
      ]
    case "forYou":
      return [
        { icon: <Sparkles className="h-4 w-4" />, label: "Personalized Feed" },
        { icon: <Star className="h-4 w-4" />, label: "Saved" },
      ]
    case "topNews":
      return [
        { icon: <Newspaper className="h-4 w-4" />, label: "Top Stories" },
        { icon: <TrendingUp className="h-4 w-4" />, label: "Trending" },
      ]
    case "world":
      return [
        { icon: <Globe className="h-4 w-4" />, label: "International" },
        { icon: <Newspaper className="h-4 w-4" />, label: "Regional" },
      ]
    case "business":
      return [
        { icon: <Briefcase className="h-4 w-4" />, label: "Markets" },
        { icon: <DollarSign className="h-4 w-4" />, label: "Economy" },
      ]
    case "technology":
      return [
        { icon: <Laptop className="h-4 w-4" />, label: "Tech News" },
        { icon: <Users className="h-4 w-4" />, label: "Startups" },
      ]
    case "science":
      return [
        { icon: <Atom className="h-4 w-4" />, label: "Research" },
        { icon: <Globe className="h-4 w-4" />, label: "Space" },
      ]
    case "innovation":
      return [
        { icon: <Lightbulb className="h-4 w-4" />, label: "Ideas" },
        { icon: <LineChart className="h-4 w-4" />, label: "Trends" },
      ]
    case "health":
      return [
        { icon: <Heart className="h-4 w-4" />, label: "Wellness" },
        { icon: <ChevronRight className="h-4 w-4" />, label: "Medical" },
      ]
    case "sports":
      return [
        { icon: <Trophy className="h-4 w-4" />, label: "Live Scores" },
        { icon: <Users className="h-4 w-4" />, label: "Teams" },
      ]
    case "entertainment":
      return [
        { icon: <Music className="h-4 w-4" />, label: "Music" },
        { icon: <Star className="h-4 w-4" />, label: "Movies" },
      ]
    default:
      return []
  }
}

const getNavStarterLinks = (nav: string | null) => {
  if (nav) {
    return navMenus[nav as keyof typeof navMenus].starterLinks
  }
  return []
}

export default function DiscoverPage() {
  const [activeNav, setActiveNav] = useState<string | null>(null)
  const [theme, setTheme] = useState<"light" | "dark">("light")

  const isDark = theme === "dark"
  const bgClass = isDark ? "bg-black" : "bg-background"
  const textClass = isDark ? "text-white" : "text-foreground"
  const borderClass = "border-transparent"
  const cardBgClass = isDark ? "bg-black" : "bg-card"
  const hoverBgClass = isDark ? "hover:bg-gray-900" : "hover:bg-muted"
  const mutedBgClass = isDark ? "bg-black" : "bg-muted"
  const mutedTextClass = isDark ? "text-gray-300" : "text-muted-foreground"
  const headingTextClass = isDark ? "text-white" : "text-foreground"

  return (
    <div className={`min-h-screen ${bgClass} ${textClass}`}>
      {/* Header */}
      <header
        className={`sticky top-0 z-50 w-full border-b ${borderClass} ${bgClass}/95 backdrop-blur supports-[backdrop-filter]:${bgClass}/60`}
      >
        <div className="flex h-16 items-center justify-between px-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Compass className={`w-8 h-8 ${headingTextClass}`} />
              <h1 className={`text-lg font-semibold ${headingTextClass}`}>Discover</h1>
            </div>
            <nav className="hidden md:flex gap-1">
              <Button variant="ghost" size="sm" className={`font-medium ${mutedBgClass}`}>
                Top
              </Button>
              <Button variant="ghost" size="sm">
                Topics
              </Button>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Make it yours
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Layout Container */}
      <div className="flex">
        {/* Left Navigation Sidebar */}
        <aside className={`hidden lg:block w-14 ${borderClass} min-h-[calc(100vh-4rem)] sticky top-16 ${bgClass}`}>
          <nav className="flex flex-col items-center py-4 gap-1">
            {/* Site Icon at the top */}
            <div className="w-12 h-12 mb-4 flex items-center justify-center">
              <Compass className={`w-8 h-8 ${headingTextClass}`} />
            </div>

            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg ${mutedBgClass} flex flex-col items-center justify-center gap-0.5 px-0`}
              onMouseEnter={() => setActiveNav("home")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Home className="w-4 h-4" />
              <span className="text-[10px] leading-none">Home</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("forYou")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] leading-none">For You</span>
            </Button>

            <div className={`w-8 border-t ${borderClass} my-2`} />

            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("topNews")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Newspaper className="w-4 h-4" />
              <span className="text-[10px] leading-none">News</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("world")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Globe className="w-4 h-4" />
              <span className="text-[10px] leading-none">World</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("business")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Briefcase className="w-4 h-4" />
              <span className="text-[10px] leading-none">Business</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("technology")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Laptop className="w-4 h-4" />
              <span className="text-[10px] leading-none">Tech</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("science")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Atom className="w-4 h-4" />
              <span className="text-[10px] leading-none">Science</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("innovation")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Lightbulb className="w-4 h-4" />
              <span className="text-[10px] leading-none">Ideas</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("health")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Heart className="w-4 h-4" />
              <span className="text-[10px] leading-none">Health</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("sports")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Trophy className="w-4 h-4" />
              <span className="text-[10px] leading-none">Sports</span>
            </Button>
            <Button
              variant="ghost"
              className={`w-12 h-14 rounded-lg flex flex-col items-center justify-center gap-0.5 px-0 ${hoverBgClass}`}
              onMouseEnter={() => setActiveNav("entertainment")}
              onMouseLeave={() => setActiveNav(null)}
            >
              <Music className="w-4 h-4" />
              <span className="text-[10px] leading-none">Fun</span>
            </Button>
          </nav>
        </aside>

        {/* Flyout Menu */}
        {activeNav && (
          <div
            className={`fixed left-14 top-16 w-80 h-[calc(100vh-4rem)] ${cardBgClass} ${borderClass} z-40 shadow-lg`}
            onMouseEnter={() => setActiveNav(activeNav)}
            onMouseLeave={() => setActiveNav(null)}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-xl font-semibold ${headingTextClass}`}>{getNavTitle(activeNav)}</h2>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Main Links */}
                <div className="space-y-1">
                  {getNavLinks(activeNav).map((link, index) => (
                    <Button key={index} variant="ghost" className={`w-full justify-start ${hoverBgClass}`}>
                      {link.icon}
                      <span className="ml-3">{link.label}</span>
                    </Button>
                  ))}
                </div>

                {/* Get Started Section */}
                <div>
                  <h3 className={`text-sm font-medium mb-2 ${mutedTextClass}`}>Get started</h3>
                  <div className="space-y-1">
                    {getNavStarterLinks(activeNav).map((link, index) => (
                      <Button key={index} variant="ghost" className={`w-full justify-start ${hoverBgClass}`}>
                        <Search className="h-4 w-4" />
                        <span className="ml-3">{link}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area - Centered */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-7xl px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Featured Article */}
                <Card className={`overflow-hidden ${cardBgClass} border-0`}>
                  <CardContent className="p-0">
                    <div className="relative aspect-video">
                      <img
                        src="/south-korea-china-diplomatic-meeting.jpg"
                        alt="Featured article"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className={`text-2xl font-bold mb-2 text-balance ${headingTextClass}`}>
                        Investors shift to value stocks amid inflation fears
                      </h2>
                      <p className={`${mutedTextClass} mb-4`}>
                        Market analysts note that surging AI data center investments are fueling inflation concerns,
                        prompting a pivot to small-cap stocks, gold, and bonds.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm ${mutedTextClass}`}>Published 2 hours ago</span>
                        </div>
                        <span className={`text-sm ${mutedTextClass}`}>127 sources</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Article Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      image: "/semiconductor-chip-manufacturing.jpg",
                      title: "Taiwan captures Venezuelan President Maduro",
                      sources: 54,
                    },
                    {
                      image: "/college-football-playoff-stadium.jpg",
                      title: "Trump warns Venezuela of 'second strike' if cooperation fails",
                      sources: 91,
                    },
                  ].map((article, index) => (
                    <Card key={index} className={`overflow-hidden ${cardBgClass} border-0`}>
                      <CardContent className="p-0">
                        <div className="relative aspect-video">
                          <img
                            src={article.image || "/placeholder.svg"}
                            alt={article.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className={`font-semibold mb-2 text-balance ${headingTextClass}`}>{article.title}</h3>
                          <span className={`text-sm ${mutedTextClass}`}>{article.sources} sources</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Additional Featured Article */}
                <Card className={`overflow-hidden ${cardBgClass} border-0`}>
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative aspect-square md:aspect-auto">
                        <img
                          src="/samsung-technology-manufacturing.jpg"
                          alt="Tech article"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-center">
                        <h2 className={`text-2xl font-bold mb-4 text-balance ${headingTextClass}`}>
                          Tech stocks drive global markets higher after Venezuela operation
                        </h2>
                        <p className={`${mutedTextClass} mb-4`}>
                          Asian markets surged Monday with chipmakers leading gains as investors absorbed news of the
                          U.S. military capture of Venezuelan President Nicolás Maduro.
                        </p>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${mutedTextClass}`}>Published 6 hours ago</span>
                          <span className={`text-sm ${mutedTextClass}`}>74 sources</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Weather Widget */}
                <Card className={`${cardBgClass} border-0`}>
                  <CardContent className="p-6">
                    <h3 className={`text-sm font-medium mb-4 ${headingTextClass}`}>Weather</h3>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className={`text-sm ${mutedTextClass}`}>San Francisco, CA</p>
                        <p className={`text-3xl font-bold ${headingTextClass}`}>72°F</p>
                        <p className={`text-sm ${mutedTextClass}`}>Partly Cloudy</p>
                      </div>
                      <Sun className="h-12 w-12 text-yellow-500" />
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
                        <div key={index} className="text-center">
                          <p className={`text-xs ${mutedTextClass}`}>{day}</p>
                          <Sun className="h-4 w-4 mx-auto my-1 text-yellow-500" />
                          <p className={`text-xs ${headingTextClass}`}>75°</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Market Outlook */}
                <Card className={`${cardBgClass} border-0`}>
                  <CardContent className="p-6">
                    <h3 className={`text-sm font-medium mb-4 ${headingTextClass}`}>Market Outlook</h3>
                    <div className="space-y-4">
                      {[
                        { name: "S&P 500", value: "4,783.45", change: "+1.2%", positive: true },
                        { name: "NASDAQ", value: "15,310.97", change: "+1.8%", positive: true },
                        { name: "DOW", value: "37,863.80", change: "+0.8%", positive: true },
                      ].map((index, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <div>
                            <p className={`font-medium ${headingTextClass}`}>{index.name}</p>
                            <p className={`text-sm ${mutedTextClass}`}>{index.value}</p>
                          </div>
                          <span className={`text-sm font-medium ${index.positive ? "text-green-600" : "text-red-600"}`}>
                            {index.change}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Trending Companies */}
                <Card className={`${cardBgClass} border-0`}>
                  <CardContent className="p-6">
                    <h3 className={`text-sm font-medium mb-4 ${headingTextClass}`}>Trending Companies</h3>
                    <div className="space-y-4">
                      {[
                        { name: "NVDA", fullName: "NVIDIA Corp", price: "$875.28", change: "+3.4%", positive: true },
                        { name: "TSLA", fullName: "Tesla Inc", price: "$248.48", change: "-1.2%", positive: false },
                        { name: "AAPL", fullName: "Apple Inc", price: "$185.92", change: "+0.9%", positive: true },
                      ].map((company, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <div>
                            <p className={`font-medium ${headingTextClass}`}>{company.name}</p>
                            <p className={`text-xs ${mutedTextClass}`}>{company.fullName}</p>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${headingTextClass}`}>{company.price}</p>
                            <p className={`text-xs ${company.positive ? "text-green-600" : "text-red-600"}`}>
                              {company.change}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
