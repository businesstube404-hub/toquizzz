"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import motivationData from "@/data/motivation.json"
import subjectsData from "@/data/subjects.json"
import {
  Trophy,
  RotateCcw,
  Share2,
  Home,
  ChevronLeft,
  BookOpen,
  Star,
  Sparkles,
} from "lucide-react"

function ResultsContent() {
  const searchParams = useSearchParams()
  const [randomVerse, setRandomVerse] = useState<typeof motivationData.quranVerses[0] | null>(null)
  const [randomMessage, setRandomMessage] = useState("")

  const score = parseInt(searchParams.get("score") || "0")
  const total = parseInt(searchParams.get("total") || "1")
  const subjectId = searchParams.get("subject") || ""
  const lessonId = searchParams.get("lesson") || ""

  const percentage = Math.round((score / total) * 100)

  const subject = subjectsData.subjects.find((s) => s.id === subjectId)
  const lessons = subjectsData.lessons[subjectId as keyof typeof subjectsData.lessons]
  const lesson = lessons?.find((l) => l.id === lessonId)

  useEffect(() => {
    // اختيار آية عشوائية
    const verseIndex = Math.floor(Math.random() * motivationData.quranVerses.length)
    setRandomVerse(motivationData.quranVerses[verseIndex])

    // اختيار رسالة تحفيزية عشوائية
    const messageIndex = Math.floor(Math.random() * motivationData.motivationalMessages.length)
    setRandomMessage(motivationData.motivationalMessages[messageIndex])
  }, [])

  const getResultColor = () => {
    if (percentage >= 80) return "#22c55e" // أخضر
    if (percentage >= 60) return "#d4a853" // ذهبي
    if (percentage >= 40) return "#f97316" // برتقالي
    return "#0b3b6f" // كحلي
  }

  const shareResult = async () => {
    const text = `حصلت على ${percentage}% في اختبار ${lesson?.name || "توكويز"} - ${subject?.name || ""}\n\nجرب أنت أيضاً على توكويز!\n${window.location.origin}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "نتيجتي على توكويز",
          text,
        })
      } catch {
        // المستخدم ألغى المشاركة
      }
    } else {
      // نسخ للحافظة
      navigator.clipboard.writeText(text)
      alert("تم نسخ النتيجة!")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto">
            {/* Result Card */}
            <Card className="overflow-hidden text-center">
              <div
                className="py-12 px-6"
                style={{
                  background: `linear-gradient(135deg, ${getResultColor()} 0%, ${getResultColor()}dd 100%)`,
                }}
              >
                {/* Trophy Icon */}
                <div className="w-24 h-24 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <Trophy className="h-12 w-12 text-white" />
                </div>

                {/* Score */}
                <div className="text-white">
                  <div className="text-6xl md:text-8xl font-bold mb-2">
                    {percentage}%
                  </div>
                  <p className="text-white/80 text-lg">
                    {score} من {total} إجابة صحيحة
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-6">
                {/* Lesson Info */}
                {lesson && subject && (
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <BookOpen className="h-5 w-5" />
                    <span>{subject.name}</span>
                    <span>-</span>
                    <span>{lesson.name}</span>
                  </div>
                )}

                {/* Motivational Message */}
                <div className="bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center justify-center gap-2 text-[#d4a853] mb-3">
                    <Sparkles className="h-5 w-5" />
                    <span className="font-bold">رسالة تحفيزية</span>
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-medium text-foreground">
                    {randomMessage}
                  </p>
                </div>

                {/* Quran Verse */}
                {randomVerse && (
                  <div className="bg-[#0b3b6f]/5 rounded-xl p-6 border border-[#0b3b6f]/20">
                    <div className="flex items-center justify-center gap-2 text-[#0b3b6f] mb-3">
                      <Star className="h-5 w-5" />
                      <span className="font-bold">آية قرآنية</span>
                      <Star className="h-5 w-5" />
                    </div>
                    <p className="text-xl font-bold text-[#0b3b6f] mb-2 leading-relaxed">
                      {`"${randomVerse.verse}"`}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      سورة {randomVerse.surah} - الآية {randomVerse.ayah}
                    </p>
                  </div>
                )}

                {/* Points Earned */}
                <div className="flex items-center justify-center gap-2 text-[#d4a853]">
                  <Trophy className="h-5 w-5" />
                  <span className="font-bold">
                    حصلت على {score * 10} نقطة!
                  </span>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                  <Link href={`/subjects/${subjectId}/${lessonId}`}>
                    <Button variant="outline" className="w-full gap-2">
                      <RotateCcw className="h-4 w-4" />
                      إعادة الاختبار
                    </Button>
                  </Link>
                  <Button
                    onClick={shareResult}
                    className="w-full gap-2 bg-[#25D366] hover:bg-[#25D366]/90"
                  >
                    <Share2 className="h-4 w-4" />
                    مشاركة النتيجة
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href={`/subjects/${subjectId}`}>
                    <Button variant="outline" className="w-full gap-2">
                      <BookOpen className="h-4 w-4" />
                      دروس أخرى
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button
                      className="w-full gap-2 bg-[#0b3b6f] hover:bg-[#0b3b6f]/90"
                    >
                      <Home className="h-4 w-4" />
                      الصفحة الرئيسية
                    </Button>
                  </Link>
                </div>

                {/* Review Mistakes */}
                {score < total && (
                  <Link href="/mistakes">
                    <Button
                      variant="link"
                      className="text-[#0b3b6f] gap-2"
                    >
                      راجع أخطاءك وتعلم منها
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0b3b6f]"></div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
