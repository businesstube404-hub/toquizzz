"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useUserProgress } from "@/hooks/use-local-storage"
import subjectsData from "@/data/subjects.json"
import {
  Calculator,
  BookOpen,
  Moon,
  Landmark,
  Globe,
  Search,
  Play,
  CheckCircle2,
  ChevronRight,
  FileQuestion,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
  globe: Globe,
}

type SubjectId = keyof typeof subjectsData.lessons

export default function SubjectLessonsPage({
  params,
}: {
  params: Promise<{ subjectId: string }>
}) {
  const { subjectId } = use(params)
  const [searchQuery, setSearchQuery] = useState("")
  const { progress } = useUserProgress()

  const subject = subjectsData.subjects.find((s) => s.id === subjectId)
  const lessons = subjectsData.lessons[subjectId as SubjectId]

  if (!subject || !lessons) {
    notFound()
  }

  const filteredLessons = lessons.filter((lesson) =>
    lesson.name.includes(searchQuery)
  )

  const Icon = iconMap[subject.icon] || BookOpen
  const completedCount = progress.completedLessons.filter((l) =>
    l.startsWith(subjectId)
  ).length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section
          className="py-12 text-white"
          style={{
            background: `linear-gradient(135deg, ${subject.color} 0%, ${subject.color}dd 100%)`,
          }}
        >
          <div className="container px-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/80 text-sm mb-6">
              <Link href="/subjects" className="hover:text-white">
                المواد
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span>{subject.name}</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-xl bg-white/20 backdrop-blur">
                  <Icon className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{subject.name}</h1>
                  <div className="flex items-center gap-4 text-white/80">
                    <span>{lessons.length} درس</span>
                    <span>|</span>
                    <span>{subject.questionsCount} سؤال</span>
                    <span>|</span>
                    <span>{completedCount} مكتمل</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 text-white text-sm px-4 py-2">
                  أسئلة جيل 2010
                </Badge>
              </div>
            </div>

            {/* Progress */}
            {completedCount > 0 && (
              <div className="mt-6 max-w-md">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>تقدمك في المادة</span>
                  <span>
                    {completedCount}/{lessons.length} (
                    {Math.round((completedCount / lessons.length) * 100)}%)
                  </span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{
                      width: `${(completedCount / lessons.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Search */}
            <div className="relative max-w-md mt-6">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" />
              <Input
                type="search"
                placeholder="ابحث عن درس..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
            </div>
          </div>
        </section>

        {/* Lessons List */}
        <section className="py-12">
          <div className="container px-4">
            <div className="grid gap-4">
              {filteredLessons.map((lesson, index) => {
                const isCompleted = progress.completedLessons.includes(lesson.id)
                const lessonHistory = progress.quizHistory.filter(
                  (h) => h.lessonId === lesson.id
                )
                const lastAttempt = lessonHistory[lessonHistory.length - 1]

                return (
                  <Card
                    key={lesson.id}
                    className={`group hover:shadow-lg transition-all duration-300 ${
                      isCompleted ? "border-green-500/50 bg-green-50/50 dark:bg-green-950/20" : ""
                    }`}
                  >
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        {/* Lesson Number & Status */}
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                              isCompleted
                                ? "bg-green-500 text-white"
                                : "bg-secondary text-muted-foreground"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="h-6 w-6" />
                            ) : (
                              index + 1
                            )}
                          </div>

                          <div className="flex-1">
                            <h3 className="font-bold text-lg group-hover:text-[#0b3b6f] transition-colors">
                              {lesson.name}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                              <span className="flex items-center gap-1">
                                <FileQuestion className="h-4 w-4" />
                                {lesson.questionsCount} سؤال
                              </span>
                              {lastAttempt && (
                                <Badge
                                  variant={
                                    (lastAttempt.score / lastAttempt.total) * 100 >= 70
                                      ? "default"
                                      : "secondary"
                                  }
                                  className="text-xs"
                                >
                                  آخر نتيجة: {Math.round((lastAttempt.score / lastAttempt.total) * 100)}%
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 md:mr-auto">
                          <Link
                            href={`/subjects/${subjectId}/${lesson.id}`}
                          >
                            <Button
                              className="gap-2"
                              style={{
                                backgroundColor: subject.color,
                              }}
                            >
                              <Play className="h-4 w-4" />
                              {isCompleted ? "إعادة الاختبار" : "ابدأ الاختبار"}
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredLessons.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  لا توجد دروس تطابق بحثك
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
