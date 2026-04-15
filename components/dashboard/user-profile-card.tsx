"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Wallet, CreditCard, Building2, Sparkles } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function UserProfileCard() {
  const { user } = useAuth()

  const userInitial = user?.email ? user.email.charAt(0).toUpperCase() : 'U'
  const userName = user?.email ? user.email.split('@')[0] : 'User'

  return (
    <Card className="glass-card-elevated card-interactive relative overflow-hidden border-border/30">
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <CardHeader className="relative pb-4">
        <div className="flex items-center gap-5">
          <div className="relative">
            {/* Glow effect behind avatar */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary/40 to-accent/40 opacity-50 blur-xl" />
            <Avatar className="relative h-18 w-18 border-2 border-primary/30 shadow-lg">
              <AvatarImage src="/avatar.jpg" alt="User" />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-lg font-bold text-primary-foreground">
                {userInitial}
              </AvatarFallback>
            </Avatar>
            {/* Status indicator */}
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="heading-display text-xl">{userName}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Premium Member</p>
            <Badge 
              variant="secondary" 
              className="mt-2 border border-primary/20 bg-primary/10 text-primary shadow-sm"
            >
              <TrendingUp className="mr-1.5 h-3 w-3" />
              Active
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="group relative overflow-hidden rounded-xl bg-secondary/30 p-4 transition-all duration-300 hover:bg-secondary/50">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative flex items-center gap-2.5 text-muted-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Wallet className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs font-medium">Annual Income</span>
            </div>
            <p className="relative mt-2 text-xl font-bold tracking-tight">$125,000</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl bg-secondary/30 p-4 transition-all duration-300 hover:bg-secondary/50">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative flex items-center gap-2.5 text-muted-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
                <CreditCard className="h-4 w-4 text-success" />
              </div>
              <span className="text-xs font-medium">Credit Score</span>
            </div>
            <p className="relative mt-2 text-xl font-bold tracking-tight text-success">742</p>
          </div>
        </div>
        <div className="group relative overflow-hidden rounded-xl bg-secondary/30 p-4 transition-all duration-300 hover:bg-secondary/50">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="relative flex items-center gap-2.5 text-muted-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs font-medium">Employment</span>
          </div>
          <p className="relative mt-2 font-semibold">Senior Software Engineer</p>
          <p className="relative text-sm text-muted-foreground">TechCorp Inc. - 5 years</p>
        </div>
      </CardContent>
    </Card>
  )
}
