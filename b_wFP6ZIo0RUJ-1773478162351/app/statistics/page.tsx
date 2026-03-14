"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useUserProgress } from "@/hooks/use-local-storage"
import subjectsData from "@/data/subjects.json"
import {
  Trophy,
  Flame,
  CheckCircle2,
  XCircle,
  Target,
  TrendingUp,
  Calendar,
  BookOpen,
  BarChart3,
} from "lucide-react"

export default function StatisticsPage() {
  const { progress, isLoaded } = useUserProgress()
  const [mounted, setMounted] = useState(false)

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

  // حساب الإحصائيات
  const totalQuizzes = progress.quizHistory.length
  const totalCorrect = progress.quizHistory.reduce((acc, q) => acc + q.score, 0)
  const totalQuestions = progress.quizHistory.reduce((acc, q) => acc + q.total, 0)
  const overallAccuracy = totalQuestions > 0
    ? Math.round((totalCorrect / totalQuestions) * 100)
    : 0

  // إحصائيات حسب المادة
  const subjectStats = subjectsData.subjects.map((subject) => {
    const subjectQuizzes = progress.quizHistory.filter((q) =>
      q.lessonId.startsWith(subject.id)
    )
    const completedLessons = progress.completedLessons.filter((l) =>
      l.startsWith(subject.id)
    ).length
    const totalLessons = subject.lessonsCount

    const correct = subjectQuizzes.reduce((acc, q) => acc + q.score, 0)
    const total = subjectQuizzes.reduce((acc, q) => acc + q.total, 0)
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0

    return {
      ...subject,
      quizzes: subjectQuizzes.length,
      accuracy,
      completedLessons,
      totalLessons,
      progress: Math.round((completedLessons / totalLessons) * 100),
    }
  })

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0b3b6f] text-white py-12">
          <div className="container px-4">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="h-8 w-8 text-[#d4a853]" />
              <h1 className="text-3xl font-bold">إحصائياتي</h1>
            </div>
            <p className="text-white/80">
              تابع تقدمك وأداءك في جميع المواد
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container px-4">
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="text-center p-4">
                <Trophy className="h-8 w-8 mx-auto text-[#d4a853] mb-2" />
                <div className="text-3xl font-bold text-[#0b3b6f]">
                  {progress.points}
                </div>
                <div className="text-sm text-muted-foreground">نقطة</div>
              </Card>

              <Card className="text-center p-4">
                <Flame className="h-8 w-8 mx-auto text-orange-500 mb-2" />
                <div className="text-3xl font-bold text-[#0b3b6f]">
                  {progress.streak}
                </div>
                <div className="text-sm text-muted-foreground">يوم متتالي</div>
              </Card>

              <Card className="text-center p-4">
                <CheckCircle2 className="h-8 w-8 mx-auto text-green-500 mb-2" />
                <div className="text-3xl font-bold text-[#0b3b6f]">
                  {progress.completedLessons.length}
                </div>
                <div className="text-sm text-muted-foreground">درس مكتمل</div>
              </Card>

              <Card className="text-center p-4">
                <Target className="h-8 w-8 mx-auto text-[#0b3b6f] mb-2" />
                <div className="text-3xl font-bold text-[#0b3b6f]">
                  {overallAccuracy}%
                </div>
                <div className="text-sm text-muted-foreground">نسبة الدقة</div>
              </Card>
            </div>

            {/* Detailed Stats */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Quiz History Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-[#0b3b6f]" />
                    ملخص الاختبارات
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-muted-foreground">إجمالي الاختبارات</span>
                    <span className="font-bold">{totalQuizzes}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-muted-foreground">إجمالي الأسئلة</span>
                    <span className="font-bold">{totalQuestions}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      إجابات صحيحة
                    </span>
                    <span className="font-bold text-green-600">{totalCorrect}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-500" />
                      إجابات خاطئة
                    </span>
                    <span className="font-bold text-red-600">
                      {totalQuestions - totalCorrect}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Mistakes Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    الأخطاء
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {progress.mistakes.length > 0 ? (
                    <div className="space-y-4">
                      <div className="text-center py-4">
                        <div className="text-4xl font-bold text-red-500 mb-2">
                          {progress.mistakes.length}
                        </div>
                        <p className="text-muted-foreground">
                          سؤال يحتاج مراجعة
                        </p>
                      </div>
                      <a
                        href="/my-mistakes"
                        className="block w-full text-center py-2 px-4 bg-[#0b3b6f] text-white rounded-lg hover:bg-[#0b3b6f]/90 transition-colors"
                      >
                        راجع أخطاءك
                      </a>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle2 className="h-16 w-16 mx-auto text-green-500 mb-4" />
                      <p className="text-muted-foreground">
                        ممتاز! لا توجد أخطاء للمراجعة
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Subject Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#0b3b6f]" />
                  تقدمك في المواد
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {subjectStats.map((subject) => (
                    <div key={subject.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <BookOpen
                              className="h-5 w-5"
                              style={{ color: subject.color }}
                            />
                          </div>
                          <div>
                            <div className="font-bold">{subject.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {subject.completedLessons}/{subject.totalLessons} درس
                              {subject.quizzes > 0 && ` | ${subject.accuracy}% دقة`}
                            </div>
                          </div>
                        </div>
                        <div className="text-left">
                          <div className="font-bold" style={{ color: subject.color }}>
                            {subject.progress}%
                          </div>
                        </div>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${subject.progress}%`,
                            backgroundColor: subject.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            {progress.quizHistory.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-[#0b3b6f]" />
                    آخر الاختبارات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {progress.quizHistory
                      .slice(-5)
                      .reverse()
                      .map((quiz, index) => {
                        const percentage = Math.round(
                          (quiz.score / quiz.total) * 100
                        )
                        const lesson = Object.values(subjectsData.lessons)
                          .flat()
                          .find((l) => l.id === quiz.lessonId)

                        return (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 border-b last:border-0"
                          >
                            <div>
                              <div className="font-medium">
                                {lesson?.name || quiz.lessonId}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {new Date(quiz.date).toLocaleDateString("ar-JO")}
                              </div>
                            </div>
                            <div
                              className={`font-bold ${
                                percentage >= 70
                                  ? "text-green-600"
                                  : percentage >= 50
                                  ? "text-[#d4a853]"
                                  : "text-red-500"
                              }`}
                            >
                              {percentage}%
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
