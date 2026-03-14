"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Trophy,
  Medal,
  Crown,
  User,
  Flame,
  Star,
  Calendar,
  Lock,
} from "lucide-react"

export default function LeaderboardPage() {
  const [mounted, setMounted] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState("current")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // بيانات فارغة حالياً - ستُملأ لاحقاً عند تفعيل نظام تسجيل الدخول
  const leaderboardData: Array<{
    rank: number
    name: string
    points: number
    streak: number
    avatar: string
  }> = []

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">{rank}</span>
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-200 dark:border-yellow-800"
      case 2:
        return "bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 border-gray-200 dark:border-gray-700"
      case 3:
        return "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-200 dark:border-amber-800"
      default:
        return "bg-card border-border"
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#d4a853]/20 mb-4">
              <Trophy className="h-10 w-10 text-[#d4a853]" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">أفضل الطلاب</h1>
            <p className="text-muted-foreground">
              تنافس مع زملائك واحصل على أعلى النقاط
            </p>
          </div>

          {/* Month Selection */}
          <div className="flex justify-center gap-2 mb-8">
            <Button
              variant={selectedMonth === "current" ? "default" : "outline"}
              onClick={() => setSelectedMonth("current")}
              className={selectedMonth === "current" ? "bg-[#0b3b6f]" : ""}
            >
              <Calendar className="h-4 w-4 ml-2" />
              هذا الشهر
            </Button>
            <Button
              variant={selectedMonth === "all" ? "default" : "outline"}
              onClick={() => setSelectedMonth("all")}
              className={selectedMonth === "all" ? "bg-[#0b3b6f]" : ""}
            >
              <Star className="h-4 w-4 ml-2" />
              الكل
            </Button>
          </div>

          {leaderboardData.length === 0 ? (
            /* Empty State */
            <Card className="max-w-lg mx-auto text-center p-8">
              <div className="w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center mb-6">
                <Lock className="h-12 w-12 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold mb-2">لوحة المتصدرين فارغة حالياً</h2>
              <p className="text-muted-foreground mb-6">
                سجّل دخولك وابدأ بحل الاختبارات لتظهر في لوحة المتصدرين!
                <br />
                <span className="text-sm">يتم احتساب النقاط للمستخدمين المسجلين فقط.</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/login">
                  <Button className="bg-[#0b3b6f] hover:bg-[#0b3b6f]/90 gap-2">
                    <User className="h-4 w-4" />
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/subjects">
                  <Button variant="outline">ابدأ التدريب</Button>
                </Link>
              </div>
            </Card>
          ) : (
            /* Leaderboard List */
            <div className="max-w-2xl mx-auto space-y-3">
              {/* Top 3 Podium */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[2, 1, 3].map((rank) => {
                  const student = leaderboardData.find((s) => s.rank === rank)
                  if (!student) return <div key={rank} />

                  return (
                    <Card
                      key={rank}
                      className={`text-center p-4 ${rank === 1 ? "md:-mt-4" : ""} ${getRankBg(rank)}`}
                    >
                      <div className="flex justify-center mb-2">
                        {getRankIcon(rank)}
                      </div>
                      <div className="w-16 h-16 mx-auto rounded-full bg-[#0b3b6f] flex items-center justify-center text-white text-2xl font-bold mb-2">
                        {student.avatar}
                      </div>
                      <h3 className="font-bold truncate">{student.name}</h3>
                      <div className="text-[#d4a853] font-bold">{student.points} نقطة</div>
                      <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mt-1">
                        <Flame className="h-3 w-3 text-orange-500" />
                        {student.streak} يوم
                      </div>
                    </Card>
                  )
                })}
              </div>

              {/* Rest of the list */}
              {leaderboardData.slice(3).map((student) => (
                <Card
                  key={student.rank}
                  className={`border-2 ${getRankBg(student.rank)}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getRankIcon(student.rank)}
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#0b3b6f] flex items-center justify-center text-white font-bold">
                        {student.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold">{student.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Flame className="h-4 w-4 text-orange-500" />
                          {student.streak} يوم متتالي
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-bold text-[#d4a853]">
                          {student.points}
                        </div>
                        <div className="text-xs text-muted-foreground">نقطة</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* How Points Work */}
          <Card className="max-w-2xl mx-auto mt-12">
            <CardHeader>
              <CardTitle className="text-lg">كيف تُحسب النقاط؟</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="text-2xl font-bold text-green-500 mb-1">+10</div>
                  <div className="text-sm text-muted-foreground">لكل إجابة صحيحة</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="text-2xl font-bold text-[#d4a853] mb-1">+50</div>
                  <div className="text-sm text-muted-foreground">عند إكمال درس</div>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="text-2xl font-bold text-orange-500 mb-1">+20</div>
                  <div className="text-sm text-muted-foreground">التحدي اليومي</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
