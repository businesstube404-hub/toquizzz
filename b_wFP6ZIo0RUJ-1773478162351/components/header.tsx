"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, Search, Moon, Sun, X, Home, BookOpen, BarChart3, History, Lightbulb, Info, FileQuestion, AlertCircle, Trophy, User } from "lucide-react"

const navLinks = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/subjects", label: "المواد", icon: BookOpen },
  { href: "/ministry-questions", label: "أسئلة الوزارة", icon: FileQuestion },
  { href: "/tips", label: "النصائح", icon: Lightbulb },
]

const moreLinks = [
  { href: "/exam-simulation", label: "محاكاة الامتحان", icon: History },
  { href: "/my-mistakes", label: "أخطائي", icon: AlertCircle },
  { href: "/leaderboard", label: "أفضل الطلاب", icon: Trophy },
  { href: "/statistics", label: "إحصائياتي", icon: BarChart3 },
  { href: "/login", label: "تسجيل الدخول", icon: User },
]

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-[#0b3b6f] text-white shadow-lg">
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1773422008062-4sj3jC5BOUuuyG00SEoMP6eiaaWxn1.png"
            alt="ToQuiz Logo"
            width={45}
            height={45}
            className="rounded-lg"
          />
          <span className="hidden font-bold text-xl sm:inline-block">توكويز</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          
          {/* More Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-white hover:bg-white/10 text-sm font-medium">
                المزيد
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {moreLinks.map((link) => {
                const Icon = link.icon
                return (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="flex items-center gap-2 cursor-pointer">
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          {isSearchOpen ? (
            <div className="flex items-center gap-2 animate-in slide-in-from-right">
              <Input
                type="search"
                placeholder="ابحث عن درس أو مادة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 md:w-64 bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsSearchOpen(false)
                  setSearchQuery("")
                }}
                className="text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              className="text-white hover:bg-white/10"
            >
              <Search className="h-5 w-5" />
            </Button>
          )}

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-white hover:bg-white/10"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-[#0b3b6f] text-white border-white/20">
              <div className="flex flex-col gap-4 mt-8">
                <Link href="/" className="flex items-center gap-3 mb-4">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1773422008062-4sj3jC5BOUuuyG00SEoMP6eiaaWxn1.png"
                    alt="ToQuiz Logo"
                    width={50}
                    height={50}
                    className="rounded-lg"
                  />
                  <div>
                    <span className="font-bold text-xl block">توكويز</span>
                    <span className="text-xs text-white/70">منصة تعليمية</span>
                  </div>
                </Link>
                <nav className="flex flex-col gap-1">
                  {[...navLinks, ...moreLinks].map((link) => {
                    const Icon = link.icon
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-3 text-base font-medium rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
