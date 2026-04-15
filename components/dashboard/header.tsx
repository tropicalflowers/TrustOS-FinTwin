"use client"

import { useTheme } from "next-themes"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, Moon, Sun, Search, Command, Sparkles, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

interface HeaderProps {
  onToggleChatbot?: () => void
}

export function Header({ onToggleChatbot }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const userInitial = user?.email ? user.email.charAt(0).toUpperCase() : 'U'
  const userName = user?.email ? user.email.split('@')[0] : 'User'

  return (
    <header className="glass-card flex h-20 items-center justify-between border-b border-border/30 px-8">
      {/* Search */}
      <div className="group relative flex items-center">
        <div className="glass-card flex items-center gap-3 rounded-xl border border-border/50 px-4 py-2.5 transition-all duration-300 focus-within:border-primary/50 focus-within:shadow-[0_0_20px_rgba(139,92,246,0.15)]">
          <Search className="h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-72 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
          />
          <div className="flex items-center gap-1 rounded-lg bg-secondary/50 px-2 py-1">
            <Command className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">K</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* AI Status */}
        <Button
          variant="ghost"
          onClick={onToggleChatbot}
          className="mr-2 flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 hover:bg-primary/20 transition-all duration-300 cursor-pointer"
        >
          <div className="relative">
            <Sparkles className="h-4 w-4 text-primary" />
            <div className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-green-500" />
          </div>
          <span className="text-xs font-medium text-primary">AI Online</span>
        </Button>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative h-11 w-11 rounded-xl bg-secondary/30 transition-all duration-300 hover:bg-secondary/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative h-11 w-11 rounded-xl bg-secondary/30 transition-all duration-300 hover:bg-secondary/50"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="sr-only">Notifications</span>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className={cn(
                "relative h-11 rounded-xl bg-secondary/30 px-2 transition-all duration-300",
                "hover:bg-secondary/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.15)]",
                "flex items-center gap-3"
              )}
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/50 to-accent/50 opacity-0 blur transition-opacity group-hover:opacity-100" />
                <Avatar className="relative h-8 w-8 border-2 border-primary/30">
                  <AvatarImage src="/avatar.jpg" alt="User" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-xs font-semibold text-primary-foreground">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium">{userName}</span>
                <span className="text-[10px] text-muted-foreground">User</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-card-elevated w-56 rounded-xl border-border/50" align="end">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuItem className="rounded-lg focus:bg-secondary/50">Profile</DropdownMenuItem>
            <DropdownMenuItem className="rounded-lg focus:bg-secondary/50">Settings</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuItem 
              className="rounded-lg text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
