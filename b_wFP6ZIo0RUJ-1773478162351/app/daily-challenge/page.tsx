"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useUserProgress } from "@/hooks/use-local-storage"
import questionsData from "@/data/questions.json"
import motivationData from "@/data/motivation.json"
import {
  Zap,
  ChevronRight,
  ChevronLeft,
  Clock,
  Trophy,
  Flame,
  Star,
  Lock,
  CheckCircle2,
  Share2,
} from "lucide-react"

type QuestionsDataType = Record<string, Array<{
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}>>

// الحصول على أسئلة التحدي اليومي (5 أسئلة عشوائية)
function getDailyChallengeQuestions() {
  const allQuestions: Array<{
    id: string
    question: string
    options: string[]
    correct: number
    explanation: string
  }> = []
  
  Object.values(questionsData as QuestionsDataType).forEach((questions) => {
    allQuestions.push(...questions)
  })
  
  // استخدام التاريخ كـ seed للحصول على نفس الأسئلة في نفس اليوم
  const today = new Date().toDateString()
  const seed = today.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  
  // خلط الأسئلة بناءً على الـ seed
  const shuffled = [...allQuestions].sort(() => {
    return Math.sin(seed++) - 0.5
  })
  
  return shuffled.slice(0, 5)
}

export default function DailyChallengePage() {
  const router = useRouter()
  const { progress, addPoints, updateStreak, isLoaded } = useUserProgress()
  
  const [questions] = useState(getDailyChallengeQuestions)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [isFinished, setIsFinished] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [mounted, setMounted] = useState(false)

  // التحقق مما إذا كان التحدي قد أُكمل اليوم
  const [challengeCompleted, setChallengeCompleted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const lastChallenge = localStorage.getItem("toquiz-daily-challenge")
    if (lastChallenge) {
      const { date } = JSON.parse(lastChallenge)
      if (date === new Date().toDateString()) {
        setChallengeCompleted(true)
      }
    }
  }, [])

  const currentQuestion = questions[currentIndex]
  const progressValue = ((currentIndex + 1) / questions.length) * 100
  const answeredCount = Object.keys(answers).length

  const handleOptionSelect = useCallback((optionIndex: number) => {
    if (isAnimating || isFinished) return

    setSelectedOption(optionIndex)
    setIsAnimating(true)

    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }))

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1)
        setSelectedOption(null)
      } else {
        finishChallenge({
          ...answers,
          [currentIndex]: optionIndex,
        })
      }
      setIsAnimating(false)
    }, 300)
  }, [isAnimating, isFinished, currentIndex, questions.length, answers])

  const finishChallenge = (finalAnswers: Record<number, number>) => {
    let correctCount = 0
    questions.forEach((q, index) => {
      if (finalAnswers[index] === q.correct) {
        correctCount++
      }
    })

    // إضافة النقاط
    const points = correctCount * 10 + 20 // مكافأة إكمال التحدي
    addPoints(points)

    // تحديث السلسلة
    updateStreak()

    // حفظ أن التحدي أُكمل اليوم
    localStorage.setItem("toquiz-daily-challenge", JSON.stringify({
      date: new Date().toDateString(),
      score: correctCount,
      total: questions.length,
    }))

    setIsFinished(true)
  }

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
      setSelectedOption(answers[currentIndex - 1] ?? null)
    }
  }

  const goToNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOption(answers[currentIndex + 1] ?? null)
    }
  }

  const getScore = () => {
    let correct = 0
    questions.forEach((q, index) => {
      if (answers[index] === q.correct) {
        correct++
      }
    })
    return correct
  }

  const shareResult = () => {
    const score = getScore()
    const text = `حصلت على ${score}/${questions.length} في التحدي اليومي على توكويز! 🎯\n\nجرب أنت أيضاً: ${window.location.origin}`
    
    if (navigator.share) {
      navigator.share({ text })
    } else {
      navigator.clipboard.writeText(text)
      alert("تم نسخ النتيجة!")
    }
  }

  if (!mounted) return null

  // إذا كان التحدي قد أُكمل اليوم
  if (challengeCompleted && !isFinished) {
    const savedChallenge = JSON.parse(localStorage.getItem("toquiz-daily-challenge") || "{}")
    
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-8">
          <Card className="max-w-md mx-4 text-center p-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">أكملت تحدي اليوم!</h2>
            <p className="text-muted-foreground mb-6">
              نتيجتك: {savedChallenge.score}/{savedChallenge.total}
              <br />
              عد غداً لتحدٍ جديد!
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/subjects">
                <Button className="w-full bg-[#0b3b6f]">
                  تدرب على المواد
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full">
                  العودة للرئيسية
                </Button>
              </Link>
            </div>
          </Card>
        </main>
      </div>
    )
  }

  // صفحة النتيجة
  if (isFinished) {
    const score = getScore()
    const percentage = Math.round((score / questions.length) * 100)
    const randomVerse = motivationData.verses[Math.floor(Math.random() * motivationData.verses.length)]

    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8">
          <div className="container px-4 max-w-lg">
            <Card className="overflow-hidden">
              <div className="h-2 bg-gradient-to-l from-[#d4a853] to-[#0b3b6f]" />
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-[#d4a853]/20 flex items-center justify-center mb-6 animate-pulse-gold">
                  <Zap className="h-12 w-12 text-[#d4a853]" />
                </div>
                
                <h2 className="text-2xl font-bold mb-2">أكملت التحدي اليومي!</h2>
                
                <div className="text-6xl font-bold text-[#0b3b6f] my-6">
                  {percentage}%
                </div>
                
                <p className="text-muted-foreground mb-6">
                  أجبت على {score} من {questions.length} أسئلة بشكل صحيح
                </p>

                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="text-center">
                    <Trophy className="h-8 w-8 mx-auto text-[#d4a853] mb-1" />
                    <div className="text-xl font-bold">+{score * 10 + 20}</div>
                    <div className="text-xs text-muted-foreground">نقطة</div>
                  </div>
                  <div className="text-center">
                    <Flame className="h-8 w-8 mx-auto text-orange-500 mb-1" />
                    <div className="text-xl font-bold">{progress.streak + 1}</div>
                    <div className="text-xs text-muted-foreground">يوم متتالي</div>
                  </div>
                </div>

                {/* Verse */}
                <div className="p-4 bg-muted/50 rounded-xl mb-6">
                  <Star className="h-6 w-6 mx-auto text-[#d4a853] mb-2" />
                  <p className="text-sm leading-relaxed">{randomVerse.text}</p>
                  <p className="text-xs text-muted-foreground mt-2">{randomVerse.source}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <Button onClick={shareResult} className="bg-[#0b3b6f] gap-2">
                    <Share2 className="h-4 w-4" />
                    شارك نتيجتك
                  </Button>
                  <Link href="/">
                    <Button variant="outline" className="w-full">
                      العودة للرئيسية
                    </Button>
                  </Link>
                </div>

                <p className="text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                  <Lock className="h-3 w-3" />
                  سجّل دخولك لحفظ النقاط في لوحة المتصدرين
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Challenge Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-l from-[#d4a853] to-[#0b3b6f] text-white shadow-lg">
        <div className="container px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              <span className="font-bold">التحدي اليومي</span>
            </div>
            <Badge className="bg-white/20 text-white">
              {new Date().toLocaleDateString("ar-JO", { weekday: "long" })}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>السؤال {currentIndex + 1} من {questions.length}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {answeredCount} إجابة
              </span>
            </div>
            <Progress value={progressValue} className="h-2 bg-white/20" />
          </div>
        </div>
      </header>

      <main className="flex-1 py-6">
        <div className="container px-4 max-w-2xl">
          {/* Question Card */}
          <Card className="overflow-hidden bg-white dark:bg-card shadow-lg mb-6">
            <div className="h-1 bg-gradient-to-l from-[#d4a853] to-[#0b3b6f]" />
            <CardContent className="p-6 bg-white dark:bg-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shrink-0 bg-gradient-to-br from-[#d4a853] to-[#0b3b6f]">
                  {currentIndex + 1}
                </div>
                <p className="text-lg md:text-xl font-medium leading-relaxed">
                  {currentQuestion.question}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Options */}
          <div className="grid gap-3 mb-6">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index
              const wasAnswered = answers[currentIndex] === index

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={isAnimating}
                  className={`quiz-option w-full text-right p-4 md:p-5 rounded-xl border-2 transition-all duration-200 ${
                    isSelected || wasAnswered
                      ? "border-[#0b3b6f] bg-[#0b3b6f]/5"
                      : "border-border hover:border-[#0b3b6f]/50 bg-white dark:bg-card"
                  } ${isAnimating ? "pointer-events-none" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold shrink-0 ${
                        isSelected || wasAnswered
                          ? "bg-[#0b3b6f] text-white"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-base md:text-lg">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              className="gap-2"
            >
              <ChevronRight className="h-4 w-4" />
              السابق
            </Button>

            {currentIndex === questions.length - 1 ? (
              <Button
                onClick={() => finishChallenge(answers)}
                className="bg-green-600 hover:bg-green-700 gap-2"
                disabled={answeredCount < questions.length}
              >
                إنهاء التحدي
                <ChevronLeft className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={goToNext}
                className="gap-2"
              >
                التالي
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Login Reminder */}
          <p className="text-center text-xs text-muted-foreground mt-6 flex items-center justify-center gap-1">
            <Lock className="h-3 w-3" />
            سجّل دخولك لاحتساب النقاط في سلسلة النشاط
          </p>
        </div>
      </main>
    </div>
  )
}
