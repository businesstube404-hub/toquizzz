"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUserProgress } from "@/hooks/use-local-storage"
import subjectsData from "@/data/subjects.json"
import questionsData from "@/data/questions.json"
import {
  Calculator,
  BookOpen,
  Moon,
  Landmark,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
}

type QuestionsDataType = Record<string, Array<{
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}>>

export default function MyMistakesPage() {
  const { progress, isLoaded, removeMistake } = useUserProgress()
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isLoaded) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">جاري التحميل...</div>
        </main>
        <Footer />
      </div>
    )
  }

  // تجميع الأخطاء حسب المادة
  const mistakesBySubject: Record<string, typeof progress.mistakes> = {}
  
  progress.mistakes.forEach((mistake) => {
    const subjectId = mistake.lessonId.split("-")[0]
    if (!mistakesBySubject[subjectId]) {
      mistakesBySubject[subjectId] = []
    }
    mistakesBySubject[subjectId].push(mistake)
  })

  const selectedMistakes = selectedSubject ? mistakesBySubject[selectedSubject] || [] : []
  const selectedSubjectData = subjectsData.subjects.find((s) => s.id === selectedSubject)

  // الحصول على تفاصيل السؤال من البيانات
  const getQuestionDetails = (mistake: typeof progress.mistakes[0]) => {
    const questions = (questionsData as QuestionsDataType)[mistake.lessonId] || []
    return questions.find((q) => q.id === mistake.questionId)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">أخطائي</h1>
            <p className="text-muted-foreground">
              راجع الأسئلة التي أخطأت فيها وتعلم من أخطائك
            </p>
          </div>

          {!selectedSubject ? (
            <>
              {/* Subject Selection */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">اختر المادة</h2>
                
                {progress.mistakes.length === 0 ? (
                  <Card className="p-8 text-center">
                    <CheckCircle2 className="h-16 w-16 mx-auto text-green-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">أحسنت!</h3>
                    <p className="text-muted-foreground mb-4">
                      لم تسجل أي أخطاء بعد. استمر في حل الاختبارات!
                    </p>
                    <Link href="/subjects">
                      <Button>ابدأ اختبار جديد</Button>
                    </Link>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {subjectsData.subjects.map((subject) => {
                      const Icon = iconMap[subject.icon] || BookOpen
                      const mistakesCount = mistakesBySubject[subject.id]?.length || 0

                      return (
                        <button
                          key={subject.id}
                          onClick={() => setSelectedSubject(subject.id)}
                          disabled={mistakesCount === 0}
                          className={`p-6 rounded-xl border-2 text-right transition-all ${
                            mistakesCount > 0
                              ? "hover:border-[#0b3b6f] hover:shadow-lg cursor-pointer"
                              : "opacity-50 cursor-not-allowed"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <div
                              className="p-3 rounded-xl"
                              style={{ backgroundColor: `${subject.color}20` }}
                            >
                              <Icon className="h-6 w-6" style={{ color: subject.color }} />
                            </div>
                            {mistakesCount > 0 && (
                              <Badge variant="destructive">{mistakesCount} خطأ</Badge>
                            )}
                          </div>
                          <h3 className="font-bold text-lg">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {mistakesCount > 0
                              ? `${mistakesCount} سؤال للمراجعة`
                              : "لا توجد أخطاء"}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Summary Stats */}
              {progress.mistakes.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-bold mb-4">ملخص الأخطاء</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                      <div className="text-2xl font-bold text-red-600">
                        {progress.mistakes.length}
                      </div>
                      <div className="text-sm text-muted-foreground">إجمالي الأخطاء</div>
                    </div>
                    {Object.entries(mistakesBySubject).map(([subjectId, mistakes]) => {
                      const subject = subjectsData.subjects.find((s) => s.id === subjectId)
                      if (!subject) return null
                      return (
                        <div
                          key={subjectId}
                          className="p-4 rounded-xl"
                          style={{ backgroundColor: `${subject.color}10` }}
                        >
                          <div className="text-2xl font-bold" style={{ color: subject.color }}>
                            {mistakes.length}
                          </div>
                          <div className="text-sm text-muted-foreground">{subject.name}</div>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              )}
            </>
          ) : (
            <>
              {/* Back Button */}
              <Button
                variant="outline"
                onClick={() => setSelectedSubject(null)}
                className="mb-6 gap-2"
              >
                <ChevronRight className="h-4 w-4" />
                العودة لاختيار المادة
              </Button>

              {/* Subject Header */}
              <div className="flex items-center gap-4 mb-8">
                {selectedSubjectData && (
                  <>
                    <div
                      className="p-4 rounded-xl"
                      style={{ backgroundColor: `${selectedSubjectData.color}20` }}
                    >
                      {(() => {
                        const Icon = iconMap[selectedSubjectData.icon] || BookOpen
                        return (
                          <Icon
                            className="h-8 w-8"
                            style={{ color: selectedSubjectData.color }}
                          />
                        )
                      })()}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedSubjectData.name}</h2>
                      <p className="text-muted-foreground">
                        {selectedMistakes.length} خطأ للمراجعة
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Mistakes List */}
              <div className="space-y-4">
                {selectedMistakes.map((mistake, index) => {
                  const questionDetails = getQuestionDetails(mistake)
                  if (!questionDetails) return null

                  const lesson = subjectsData.lessons[
                    selectedSubject as keyof typeof subjectsData.lessons
                  ]?.find((l) => l.id === mistake.lessonId)

                  return (
                    <Card key={mistake.questionId} className="overflow-hidden">
                      <div
                        className="h-1 w-full"
                        style={{ backgroundColor: selectedSubjectData?.color }}
                      />
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <Badge variant="outline">{lesson?.name || mistake.lessonId}</Badge>
                          <span className="text-sm text-muted-foreground">
                            سؤال {index + 1}
                          </span>
                        </div>

                        <p className="text-lg font-medium mb-6 leading-relaxed">
                          {questionDetails.question}
                        </p>

                        <div className="grid gap-3 mb-6">
                          {questionDetails.options.map((option, optIndex) => {
                            const isCorrect = optIndex === questionDetails.correct
                            const isSelected = optIndex === mistake.selectedAnswer

                            return (
                              <div
                                key={optIndex}
                                className={`p-4 rounded-xl border-2 flex items-center gap-3 ${
                                  isCorrect
                                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                                    : isSelected
                                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                                    : "border-border"
                                }`}
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold shrink-0 ${
                                    isCorrect
                                      ? "bg-green-500 text-white"
                                      : isSelected
                                      ? "bg-red-500 text-white"
                                      : "bg-secondary"
                                  }`}
                                >
                                  {String.fromCharCode(65 + optIndex)}
                                </div>
                                <span className="flex-1">{option}</span>
                                {isCorrect && (
                                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                                )}
                                {isSelected && !isCorrect && (
                                  <XCircle className="h-5 w-5 text-red-500" />
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {/* Explanation */}
                        <div className="p-4 bg-muted/50 rounded-xl mb-4">
                          <h4 className="font-bold text-sm mb-2">التفسير:</h4>
                          <p className="text-sm text-muted-foreground">
                            {questionDetails.explanation}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeMistake(mistake.questionId)}
                            className="gap-2"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            فهمت السؤال
                          </Button>
                          <Link href={`/subjects/${selectedSubject}/${mistake.lessonId}`}>
                            <Button variant="outline" size="sm" className="gap-2">
                              <RotateCcw className="h-4 w-4" />
                              إعادة الاختبار
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
