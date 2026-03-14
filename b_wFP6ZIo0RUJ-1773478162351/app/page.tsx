"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUserProgress } from "@/hooks/use-local-storage"
import subjectsData from "@/data/subjects.json"
import motivationData from "@/data/motivation.json"
import {
  Calculator,
  BookOpen,
  Moon,
  Landmark,
  Clock,
  Trophy,
  Flame,
  Star,
  ChevronLeft,
  Play,
  Target,
  TrendingUp,
  CheckCircle2,
  Quote,
  Zap,
  Lock,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    // تاريخ افتراضي للامتحان الوزاري - يمكن تعديله
    const examDate = new Date("2026-06-01T08:00:00")

    const timer = setInterval(() => {
      const now = new Date()
      const difference = examDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      {[
        { value: timeLeft.days, label: "يوم" },
        { value: timeLeft.hours, label: "ساعة" },
        { value: timeLeft.minutes, label: "دقيقة" },
        { value: timeLeft.seconds, label: "ثانية" },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur rounded-xl p-3 md:p-4 text-center"
        >
          <div className="text-2xl md:text-4xl font-bold text-white">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-xs md:text-sm text-white/70">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function HomePage() {
  const { progress, isLoaded, updateStreak } = useUserProgress()
  const [dailyTip, setDailyTip] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (isLoaded) {
      updateStreak()
    }
    // اختيار نصيحة يومية عشوائية
    const tipIndex = new Date().getDate() % motivationData.dailyTips.length
    setDailyTip(motivationData.dailyTips[tipIndex])
  }, [isLoaded, updateStreak])

  if (!mounted) return null

  const totalQuestions = subjectsData.subjects.reduce(
    (acc, s) => acc + s.questionsCount,
    0
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#0b3b6f] via-[#0d4a8a] to-[#0b3b6f] text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
          <div className="container px-4 py-16 md:py-24 relative">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <Badge className="bg-[#d4a853] text-[#0b3b6f] hover:bg-[#d4a853]/90 text-sm px-4 py-1">
                  جيل 2009 و 2010
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-balance">
                  استعد للتوجيهي مع
                  <span className="text-[#d4a853]"> توكويز</span>
                </h1>
                <p className="text-lg text-white/80 leading-relaxed max-w-xl">
                  منصة تعليمية تفاعلية تساعدك على التدرب على أسئلة التوجيهي
                  بطريقة تشبه الامتحان الحقيقي، مع تتبع تقدمك ومراجعة أخطائك.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/subjects">
                    <Button
                      size="lg"
                      className="bg-[#d4a853] text-[#0b3b6f] hover:bg-[#e6c47a] font-bold gap-2"
                    >
                      ابدأ الآن
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/exam-simulation">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10 gap-2"
                    >
                      <Play className="h-5 w-5" />
                      محاكاة امتحان
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Countdown */}
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="h-6 w-6 text-[#d4a853]" />
                    الوقت المتبقي للامتحان الوزاري
                  </h3>
                  <CountdownTimer />
                </div>

                {/* Stats */}
                {isLoaded && (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                      <Trophy className="h-6 w-6 mx-auto mb-2 text-[#d4a853]" />
                      <div className="text-2xl font-bold">{progress.points}</div>
                      <div className="text-xs text-white/70">نقطة</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                      <Flame className="h-6 w-6 mx-auto mb-2 text-orange-400" />
                      <div className="text-2xl font-bold">{progress.streak}</div>
                      <div className="text-xs text-white/70">يوم متتالي</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                      <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-green-400" />
                      <div className="text-2xl font-bold">
                        {progress.completedLessons.length}
                      </div>
                      <div className="text-xs text-white/70">درس مكتمل</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Daily Tip */}
        {dailyTip && (
          <section className="bg-[#d4a853]/10 border-y border-[#d4a853]/20">
            <div className="container px-4 py-4">
              <div className="flex items-center gap-3 text-[#0b3b6f]">
                <div className="bg-[#d4a853] rounded-full p-2">
                  <Star className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="font-bold">نصيحة اليوم: </span>
                  <span className="text-foreground/80">{dailyTip}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Daily Challenge Section */}
        <section className="py-12 bg-background">
          <div className="container px-4">
            <Card className="overflow-hidden border-2 border-[#d4a853]/30 bg-gradient-to-br from-[#d4a853]/5 to-transparent">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-[#d4a853]/20 flex items-center justify-center animate-pulse-gold">
                      <Zap className="h-10 w-10 text-[#d4a853]" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-right">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      التحدي اليومي
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      أكمل التحدي اليومي للحفاظ على سلسلة نشاطك واكتساب نقاط إضافية! 
                      <span className="block text-sm mt-1">5 أسئلة سريعة كل يوم</span>
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <Link href="/daily-challenge">
                        <Button className="bg-[#d4a853] text-[#0b3b6f] hover:bg-[#e6c47a] font-bold gap-2">
                          <Zap className="h-4 w-4" />
                          ابدأ التحدي
                        </Button>
                      </Link>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Lock className="h-4 w-4" />
                        <span>يتطلب تسجيل الدخول لاحتساب النقاط</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-center">
                    <div className="bg-[#0b3b6f] text-white rounded-xl p-4 min-w-[100px]">
                      <Flame className="h-8 w-8 mx-auto mb-1 text-orange-400" />
                      <div className="text-2xl font-bold">{progress.streak}</div>
                      <div className="text-xs text-white/70">يوم متتالي</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Subjects Section */}
        <section className="py-16 bg-background">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                اختر المادة الدراسية
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                اختر المادة التي تريد التدرب عليها وابدأ بحل أسئلة من امتحانات
                الوزارة السابقة
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjectsData.subjects.map((subject) => {
                const Icon = iconMap[subject.icon] || BookOpen
                const completedLessons =
                  progress.completedLessons.filter((l) =>
                    l.startsWith(subject.id)
                  ).length
                const totalLessons = subject.lessonsCount

                return (
                  <Link key={subject.id} href={`/subjects/${subject.id}`}>
                    <Card className="group h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#0b3b6f]/50 cursor-pointer overflow-hidden">
                      <div
                        className="h-2 w-full"
                        style={{ backgroundColor: subject.color }}
                      />
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div
                            className="p-3 rounded-xl"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <Icon
                              className="h-8 w-8"
                              style={{ color: subject.color }}
                            />
                          </div>
                          {completedLessons > 0 && (
                            <Badge
                              variant="secondary"
                              className="text-xs"
                            >
                              {completedLessons}/{totalLessons}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl mt-4 group-hover:text-[#0b3b6f] transition-colors">
                          {subject.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{subject.lessonsCount} درس</span>
                          <span>{subject.questionsCount} سؤال</span>
                        </div>
                        {completedLessons > 0 && (
                          <div className="mt-3">
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${(completedLessons / totalLessons) * 100}%`,
                                  backgroundColor: subject.color,
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                لماذا توكويز؟
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Target,
                  title: "أسئلة وزارية",
                  description: "أسئلة من امتحانات الوزارة الفعلية",
                  color: "#3b82f6",
                },
                {
                  icon: TrendingUp,
                  title: "تتبع التقدم",
                  description: "راقب تقدمك وتحسن مستواك",
                  color: "#22c55e",
                },
                {
                  icon: Clock,
                  title: "محاكاة حقيقية",
                  description: "امتحانات بوقت محدد كالامتحان الحقيقي",
                  color: "#d4a853",
                },
                {
                  icon: BookOpen,
                  title: "مراجعة الأخطاء",
                  description: "راجع أخطاءك وتعلم منها",
                  color: "#8b5cf6",
                },
              ].map((feature, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <div
                    className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <feature.icon
                      className="h-8 w-8"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="py-16 bg-[#0b3b6f] text-white">
          <div className="container px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: totalQuestions + "+", label: "سؤال متاح" },
                { value: subjectsData.subjects.length, label: "مادة دراسية" },
                { value: "100%", label: "أسئلة وزارية" },
                { value: "مجاني", label: "الاستخدام" },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl md:text-4xl font-bold text-[#d4a853] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-background">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                آراء الطلاب
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {motivationData.testimonials.slice(0, 3).map((testimonial, index) => (
                <Card key={index} className="p-6">
                  <Quote className="h-8 w-8 text-[#d4a853] mb-4" />
                  <p className="text-foreground/80 mb-4 leading-relaxed">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0b3b6f] flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{testimonial.name}</div>
                      <div className="flex gap-0.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#d4a853] text-[#d4a853]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#0b3b6f] to-[#0d4a8a] text-white">
          <div className="container px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ابدأ رحلتك نحو التفوق الآن!
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              لا تضيع وقتك، كل دقيقة تقضيها في التدريب تقربك من النجاح
            </p>
            <Link href="/subjects">
              <Button
                size="lg"
                className="bg-[#d4a853] text-[#0b3b6f] hover:bg-[#e6c47a] font-bold gap-2"
              >
                ابدأ التدريب
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
