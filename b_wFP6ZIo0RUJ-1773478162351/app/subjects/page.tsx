"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  ChevronLeft,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
  globe: Globe,
}

export default function SubjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const { progress } = useUserProgress()

  const filteredSubjects = subjectsData.subjects.filter((subject) =>
    subject.name.includes(searchQuery)
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-[#0b3b6f] text-white py-12">
          <div className="container px-4">
            <h1 className="text-3xl font-bold mb-4">المواد الدراسية</h1>
            <p className="text-white/80 mb-6">
              اختر المادة وابدأ بحل أسئلة امتحانات التوجيهي
            </p>
            <div className="relative max-w-md">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="ابحث عن مادة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
            </div>
          </div>
        </section>

        {/* Subjects Grid */}
        <section className="py-12">
          <div className="container px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSubjects.map((subject) => {
                const Icon = iconMap[subject.icon] || BookOpen
                const completedLessons = progress.completedLessons.filter((l) =>
                  l.startsWith(subject.id)
                ).length
                const totalLessons = subject.lessonsCount
                const progressPercent = totalLessons > 0
                  ? Math.round((completedLessons / totalLessons) * 100)
                  : 0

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
                            className="p-4 rounded-xl"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <Icon
                              className="h-10 w-10"
                              style={{ color: subject.color }}
                            />
                          </div>
                          <ChevronLeft className="h-6 w-6 text-muted-foreground group-hover:text-[#0b3b6f] transition-colors" />
                        </div>
                        <CardTitle className="text-2xl mt-4 group-hover:text-[#0b3b6f] transition-colors">
                          {subject.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {subject.lessonsCount} درس
                          </span>
                          <span>{subject.questionsCount} سؤال</span>
                        </div>

                        {completedLessons > 0 && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">التقدم</span>
                              <Badge
                                variant="secondary"
                                className="text-xs"
                              >
                                {completedLessons}/{totalLessons} ({progressPercent}%)
                              </Badge>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${progressPercent}%`,
                                  backgroundColor: subject.color,
                                }}
                              />
                            </div>
                          </div>
                        )}

                        {completedLessons === 0 && (
                          <p className="text-sm text-muted-foreground">
                            لم تبدأ بعد - ابدأ الآن!
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>

            {filteredSubjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  لا توجد مواد تطابق بحثك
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
