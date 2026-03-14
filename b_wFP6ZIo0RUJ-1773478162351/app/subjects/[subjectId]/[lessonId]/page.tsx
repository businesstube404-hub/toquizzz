"use client"

import { use, useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useUserProgress } from "@/hooks/use-local-storage"
import subjectsData from "@/data/subjects.json"
import questionsData from "@/data/questions.json"
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  AlertCircle,
} from "lucide-react"

type QuestionsDataType = Record<string, Array<{
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}>>

interface QuizState {
  currentIndex: number
  answers: Record<number, number>
  startTime: number
}

export default function QuizPage({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string }>
}) {
  const { subjectId, lessonId } = use(params)
  const router = useRouter()
  const { addMistake, addPoints, completeLesson, addQuizHistory, updateStreak } = useUserProgress()

  const [quizState, setQuizState] = useState<QuizState>({
    currentIndex: 0,
    answers: {},
    startTime: Date.now(),
  })
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const subject = subjectsData.subjects.find((s) => s.id === subjectId)
  const lessons = subjectsData.lessons[subjectId as keyof typeof subjectsData.lessons]
  const lesson = lessons?.find((l) => l.id === lessonId)
  const questions = (questionsData as QuestionsDataType)[lessonId] || []

  useEffect(() => {
    // استرجاع حالة الاختبار المحفوظة
    const savedState = localStorage.getItem(`quiz-${lessonId}`)
    if (savedState) {
      const parsed = JSON.parse(savedState)
      // التحقق من أن الحالة المحفوظة ليست قديمة جداً (أكثر من ساعة)
      if (Date.now() - parsed.startTime < 3600000) {
        setQuizState(parsed)
      } else {
        localStorage.removeItem(`quiz-${lessonId}`)
      }
    }
  }, [lessonId])

  useEffect(() => {
    // حفظ حالة الاختبار
    if (questions.length > 0) {
      localStorage.setItem(`quiz-${lessonId}`, JSON.stringify(quizState))
    }
  }, [quizState, lessonId, questions.length])

  const currentQuestion = questions[quizState.currentIndex]
  const progress = questions.length > 0
    ? ((quizState.currentIndex + 1) / questions.length) * 100
    : 0
  const answeredCount = Object.keys(quizState.answers).length

  const handleOptionSelect = useCallback((optionIndex: number) => {
    if (isAnimating) return

    setSelectedOption(optionIndex)
    setIsAnimating(true)

    // حفظ الإجابة
    setQuizState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [prev.currentIndex]: optionIndex,
      },
    }))

    // الانتقال للسؤال التالي بعد تأخير قصير
    setTimeout(() => {
      if (quizState.currentIndex < questions.length - 1) {
        setQuizState((prev) => ({
          ...prev,
          currentIndex: prev.currentIndex + 1,
        }))
        setSelectedOption(null)
      } else {
        // انتهاء الاختبار
        finishQuiz({
          ...quizState.answers,
          [quizState.currentIndex]: optionIndex,
        })
      }
      setIsAnimating(false)
    }, 300)
  }, [isAnimating, quizState.currentIndex, questions.length, quizState.answers])

  const finishQuiz = (finalAnswers: Record<number, number>) => {
    // حساب النتيجة
    let correctCount = 0
    const mistakes: Array<{
      questionId: string
      lessonId: string
      question: string
      selectedAnswer: number
      correctAnswer: number
    }> = []

    questions.forEach((q, index) => {
      const userAnswer = finalAnswers[index]
      if (userAnswer === q.correct) {
        correctCount++
      } else if (userAnswer !== undefined) {
        mistakes.push({
          questionId: q.id,
          lessonId,
          question: q.question,
          selectedAnswer: userAnswer,
          correctAnswer: q.correct,
        })
      }
    })

    // حفظ الأخطاء
    mistakes.forEach((m) => addMistake(m))

    // إضافة النقاط
    const points = correctCount * 10
    addPoints(points)

    // تحديث السلسلة
    updateStreak()

    // إكمال الدرس
    completeLesson(lessonId)

    // حفظ السجل
    addQuizHistory({
      lessonId,
      score: correctCount,
      total: questions.length,
      date: new Date().toISOString(),
    })

    // مسح حالة الاختبار المحفوظة
    localStorage.removeItem(`quiz-${lessonId}`)

    // الانتقال لصفحة النتائج
    const params = new URLSearchParams({
      score: correctCount.toString(),
      total: questions.length.toString(),
      subject: subjectId,
      lesson: lessonId,
    })
    router.push(`/results?${params.toString()}`)
  }

  const goToPrevious = () => {
    if (quizState.currentIndex > 0) {
      setQuizState((prev) => ({
        ...prev,
        currentIndex: prev.currentIndex - 1,
      }))
      setSelectedOption(quizState.answers[quizState.currentIndex - 1] ?? null)
    }
  }

  const goToNext = () => {
    if (quizState.currentIndex < questions.length - 1) {
      setQuizState((prev) => ({
        ...prev,
        currentIndex: prev.currentIndex + 1,
      }))
      setSelectedOption(quizState.answers[quizState.currentIndex + 1] ?? null)
    }
  }

  if (!subject || !lesson) {
    notFound()
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md mx-4 text-center p-8">
            <AlertCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-bold mb-2">لا توجد أسئلة</h2>
            <p className="text-muted-foreground mb-4">
              لم يتم إضافة أسئلة لهذا الدرس بعد
            </p>
            <Link href={`/subjects/${subjectId}`}>
              <Button>العودة للدروس</Button>
            </Link>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Quiz Header */}
      <header className="sticky top-0 z-50 bg-[#0b3b6f] text-white shadow-lg">
        <div className="container px-4 py-3">
          {/* Breadcrumb & Progress */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Link href={`/subjects/${subjectId}`} className="hover:text-white">
                {subject.name}
              </Link>
              <ChevronLeft className="h-4 w-4" />
              <span>{lesson.name}</span>
            </div>
            <Badge className="bg-white/20 text-white">
              جيل 2010
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>
                السؤال {quizState.currentIndex + 1} من {questions.length}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {answeredCount} إجابة
              </span>
            </div>
            <Progress value={progress} className="h-2 bg-white/20" />
          </div>
        </div>
      </header>

      <main className="flex-1 py-6">
        <div className="container px-4">
          <div className="grid lg:grid-cols-[1fr,300px] gap-6">
            {/* Question Area */}
            <div className="space-y-6">
              {/* Question Card */}
              <Card className="overflow-hidden bg-white dark:bg-card shadow-lg">
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: subject.color }}
                />
                <CardContent className="p-6 bg-white dark:bg-card">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shrink-0"
                      style={{ backgroundColor: subject.color }}
                    >
                      {quizState.currentIndex + 1}
                    </div>
                    <p className="text-lg md:text-xl font-medium leading-relaxed">
                      {currentQuestion.question}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Options */}
              <div className="grid gap-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedOption === index
                  const wasAnswered = quizState.answers[quizState.currentIndex] === index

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
              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={goToPrevious}
                  disabled={quizState.currentIndex === 0}
                  className="gap-2"
                >
                  <ChevronRight className="h-4 w-4" />
                  السابق
                </Button>

                {quizState.currentIndex === questions.length - 1 ? (
                  <Button
                    onClick={() => finishQuiz(quizState.answers)}
                    className="bg-green-600 hover:bg-green-700 gap-2"
                    disabled={answeredCount < questions.length}
                  >
                    إنهاء الاختبار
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
            </div>

            {/* Sidebar - Ad Space */}
            <div className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                {/* Question Navigator */}
                <Card className="p-4">
                  <h3 className="font-bold mb-3 text-sm text-muted-foreground">
                    التنقل بين الأسئلة
                  </h3>
                  <div className="grid grid-cols-5 gap-2">
                    {questions.map((_, index) => {
                      const isAnswered = quizState.answers[index] !== undefined
                      const isCurrent = quizState.currentIndex === index

                      return (
                        <button
                          key={index}
                          onClick={() => {
                            setQuizState((prev) => ({
                              ...prev,
                              currentIndex: index,
                            }))
                            setSelectedOption(quizState.answers[index] ?? null)
                          }}
                          className={`w-10 h-10 rounded-lg font-medium text-sm transition-colors ${
                            isCurrent
                              ? "bg-[#0b3b6f] text-white"
                              : isAnswered
                              ? "bg-green-500 text-white"
                              : "bg-secondary hover:bg-secondary/80"
                          }`}
                        >
                          {index + 1}
                        </button>
                      )
                    })}
                  </div>
                </Card>

                {/* Ad Space Placeholder */}
                <Card className="p-4 bg-muted/50">
                  <div className="aspect-[3/4] flex items-center justify-center text-muted-foreground text-sm border-2 border-dashed border-border rounded-lg">
                    مساحة إعلانية
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
