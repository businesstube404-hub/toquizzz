"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUserProgress } from "@/hooks/use-local-storage"
import questionsData from "@/data/questions.json"
import subjectsData from "@/data/subjects.json"
import {
  XCircle,
  CheckCircle2,
  Trash2,
  RotateCcw,
  AlertTriangle,
  BookOpen,
  Lightbulb,
} from "lucide-react"

type QuestionsDataType = Record<string, Array<{
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}>>

export default function MistakesPage() {
  const { progress, isLoaded, removeMistake } = useUserProgress()
  const [mounted, setMounted] = useState(false)
  const [showExplanation, setShowExplanation] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0b3b6f]"></div>
      </div>
    )
  }

  // الحصول على تفاصيل الأسئلة الخاطئة
  const mistakesWithDetails = progress.mistakes.map((mistake) => {
    const questions = (questionsData as QuestionsDataType)[mistake.lessonId]
    const question = questions?.find((q) => q.id === mistake.questionId)
    const subjectId = mistake.lessonId.split("-")[0]
    const subject = subjectsData.subjects.find((s) => s.id === subjectId)
    const lessons = subjectsData.lessons[subjectId as keyof typeof subjectsData.lessons]
    const lesson = lessons?.find((l) => l.id === mistake.lessonId)

    return {
      ...mistake,
      questionData: question,
      subject,
      lesson,
    }
  })

  // تجميع الأخطاء حسب المادة
  const mistakesBySubject = mistakesWithDetails.reduce((acc, mistake) => {
    const subjectId = mistake.subject?.id || "unknown"
    if (!acc[subjectId]) {
      acc[subjectId] = []
    }
    acc[subjectId].push(mistake)
    return acc
  }, {} as Record<string, typeof mistakesWithDetails>)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0b3b6f] text-white py-12">
          <div className="container px-4">
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="h-8 w-8 text-red-400" />
              <h1 className="text-3xl font-bold">مراجعة الأخطاء</h1>
            </div>
            <p className="text-white/80">
              راجع أخطاءك وتعلم منها لتحسين مستواك
            </p>
            {progress.mistakes.length > 0 && (
              <Badge className="mt-4 bg-red-500 text-white">
                {progress.mistakes.length} سؤال يحتاج مراجعة
              </Badge>
            )}
          </div>
        </section>

        <section className="py-12">
          <div className="container px-4">
            {progress.mistakes.length === 0 ? (
              <Card className="max-w-md mx-auto text-center p-12">
                <CheckCircle2 className="h-20 w-20 mx-auto text-green-500 mb-6" />
                <h2 className="text-2xl font-bold mb-4">ممتاز!</h2>
                <p className="text-muted-foreground mb-6">
                  لا توجد أخطاء للمراجعة. استمر في التفوق!
                </p>
                <Link href="/subjects">
                  <Button className="bg-[#0b3b6f] hover:bg-[#0b3b6f]/90 gap-2">
                    <BookOpen className="h-4 w-4" />
                    حل المزيد من الاختبارات
                  </Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-8">
                {/* Tip */}
                <Card className="bg-[#d4a853]/10 border-[#d4a853]/30">
                  <CardContent className="p-4 flex items-start gap-3">
                    <Lightbulb className="h-6 w-6 text-[#d4a853] shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-[#0b3b6f] mb-1">
                        نصيحة للمراجعة
                      </div>
                      <p className="text-sm text-muted-foreground">
                        حاول فهم سبب الخطأ قبل الانتقال للسؤال التالي. اقرأ
                        التفسير جيداً وأعد الاختبار لتثبت المعلومة.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Mistakes by Subject */}
                {Object.entries(mistakesBySubject).map(([subjectId, mistakes]) => {
                  const subject = subjectsData.subjects.find(
                    (s) => s.id === subjectId
                  )

                  return (
                    <div key={subjectId}>
                      {subject && (
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <BookOpen
                              className="h-5 w-5"
                              style={{ color: subject.color }}
                            />
                          </div>
                          <h2 className="text-xl font-bold">{subject.name}</h2>
                          <Badge variant="secondary">
                            {mistakes.length} خطأ
                          </Badge>
                        </div>
                      )}

                      <div className="space-y-4">
                        {mistakes.map((mistake, index) => (
                          <Card
                            key={mistake.questionId}
                            className="overflow-hidden"
                          >
                            <div
                              className="h-1 w-full"
                              style={{
                                backgroundColor: mistake.subject?.color,
                              }}
                            />
                            <CardContent className="p-6">
                              {/* Question */}
                              <div className="flex items-start gap-4 mb-4">
                                <div
                                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold shrink-0"
                                  style={{
                                    backgroundColor: mistake.subject?.color,
                                  }}
                                >
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <p className="text-lg font-medium mb-2">
                                    {mistake.questionData?.question ||
                                      mistake.question}
                                  </p>
                                  <Badge variant="outline" className="text-xs">
                                    {mistake.lesson?.name}
                                  </Badge>
                                </div>
                              </div>

                              {/* Answers Comparison */}
                              {mistake.questionData && (
                                <div className="space-y-2 mb-4">
                                  {/* Your Answer */}
                                  <div className="flex items-center gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800">
                                    <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                                    <div className="flex-1">
                                      <div className="text-xs text-red-600 dark:text-red-400 mb-1">
                                        إجابتك
                                      </div>
                                      <div className="font-medium">
                                        {
                                          mistake.questionData.options[
                                            mistake.selectedAnswer
                                          ]
                                        }
                                      </div>
                                    </div>
                                  </div>

                                  {/* Correct Answer */}
                                  <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                                    <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                                    <div className="flex-1">
                                      <div className="text-xs text-green-600 dark:text-green-400 mb-1">
                                        الإجابة الصحيحة
                                      </div>
                                      <div className="font-medium">
                                        {
                                          mistake.questionData.options[
                                            mistake.correctAnswer
                                          ]
                                        }
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Explanation */}
                              {mistake.questionData?.explanation && (
                                <div>
                                  {showExplanation === mistake.questionId ? (
                                    <div className="p-4 bg-[#0b3b6f]/5 rounded-lg border border-[#0b3b6f]/20 mb-4">
                                      <div className="flex items-center gap-2 text-[#0b3b6f] font-bold mb-2">
                                        <Lightbulb className="h-4 w-4" />
                                        التفسير
                                      </div>
                                      <p className="text-foreground/80">
                                        {mistake.questionData.explanation}
                                      </p>
                                    </div>
                                  ) : (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() =>
                                        setShowExplanation(mistake.questionId)
                                      }
                                      className="mb-4"
                                    >
                                      <Lightbulb className="h-4 w-4 ml-2" />
                                      عرض التفسير
                                    </Button>
                                  )}
                                </div>
                              )}

                              {/* Actions */}
                              <div className="flex items-center justify-between pt-4 border-t">
                                <Link
                                  href={`/subjects/${subjectId}/${mistake.lessonId}`}
                                >
                                  <Button variant="outline" size="sm" className="gap-2">
                                    <RotateCcw className="h-4 w-4" />
                                    إعادة الاختبار
                                  </Button>
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeMistake(mistake.questionId)}
                                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4 ml-2" />
                                  حذف
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
