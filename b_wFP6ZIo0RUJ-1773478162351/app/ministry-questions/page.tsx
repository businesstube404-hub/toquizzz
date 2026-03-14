"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import subjectsData from "@/data/subjects.json"
import {
  Calculator,
  BookOpen,
  Moon,
  Landmark,
  Search,
  FileText,
  Download,
  Eye,
  Calendar,
  ChevronLeft,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
}

// بيانات امتحانات الوزارة من سنة 2000 إلى الآن
const ministryExams = [
  { year: 2024, semester: "الفصل الأول", available: true },
  { year: 2024, semester: "الفصل الثاني", available: true },
  { year: 2023, semester: "الفصل الأول", available: true },
  { year: 2023, semester: "الفصل الثاني", available: true },
  { year: 2022, semester: "الفصل الأول", available: true },
  { year: 2022, semester: "الفصل الثاني", available: true },
  { year: 2021, semester: "الفصل الأول", available: true },
  { year: 2021, semester: "الفصل الثاني", available: true },
  { year: 2020, semester: "الفصل الأول", available: true },
  { year: 2020, semester: "الفصل الثاني", available: true },
  { year: 2019, semester: "الفصل الأول", available: true },
  { year: 2019, semester: "الفصل الثاني", available: true },
  { year: 2018, semester: "الفصل الأول", available: true },
  { year: 2018, semester: "الفصل الثاني", available: true },
  { year: 2017, semester: "الفصل الأول", available: true },
  { year: 2017, semester: "الفصل الثاني", available: true },
  { year: 2016, semester: "الدورة الصيفية", available: true },
  { year: 2015, semester: "الدورة الصيفية", available: true },
  { year: 2014, semester: "الدورة الصيفية", available: true },
  { year: 2013, semester: "الدورة الصيفية", available: true },
  { year: 2012, semester: "الدورة الصيفية", available: true },
  { year: 2011, semester: "الدورة الصيفية", available: true },
  { year: 2010, semester: "الدورة الصيفية", available: true },
  { year: 2009, semester: "الدورة الصيفية", available: true },
  { year: 2008, semester: "الدورة الصيفية", available: true },
  { year: 2007, semester: "الدورة الصيفية", available: true },
  { year: 2006, semester: "الدورة الصيفية", available: true },
  { year: 2005, semester: "الدورة الصيفية", available: true },
  { year: 2004, semester: "الدورة الصيفية", available: true },
  { year: 2003, semester: "الدورة الصيفية", available: true },
  { year: 2002, semester: "الدورة الصيفية", available: true },
  { year: 2001, semester: "الدورة الصيفية", available: true },
  { year: 2000, semester: "الدورة الصيفية", available: true },
]

export default function MinistryQuestionsPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [yearFilter, setYearFilter] = useState<string>("all")

  const filteredExams = ministryExams.filter((exam) => {
    if (yearFilter === "all") return true
    if (yearFilter === "recent") return exam.year >= 2020
    if (yearFilter === "old") return exam.year < 2020
    return true
  }).filter((exam) => {
    if (!searchQuery) return true
    return exam.year.toString().includes(searchQuery)
  })

  const selectedSubjectData = subjectsData.subjects.find((s) => s.id === selectedSubject)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">أسئلة الوزارة</h1>
            <p className="text-muted-foreground">
              جميع امتحانات الوزارة من سنة 2000 إلى اليوم - أسئلة وإجابات نموذجية
            </p>
          </div>

          {!selectedSubject ? (
            <>
              {/* Subject Selection */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">اختر المادة</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {subjectsData.subjects.map((subject) => {
                    const Icon = iconMap[subject.icon] || BookOpen

                    return (
                      <button
                        key={subject.id}
                        onClick={() => setSelectedSubject(subject.id)}
                        className="p-6 rounded-xl border-2 hover:border-[#0b3b6f] hover:shadow-lg transition-all text-right"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="p-3 rounded-xl"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <Icon className="h-6 w-6" style={{ color: subject.color }} />
                          </div>
                          <Badge variant="secondary">
                            {ministryExams.length} امتحان
                          </Badge>
                        </div>
                        <h3 className="font-bold text-lg">{subject.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          من 2000 إلى 2024
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Info Card */}
              <Card className="bg-[#0b3b6f]/5 border-[#0b3b6f]/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#0b3b6f]/10">
                      <FileText className="h-6 w-6 text-[#0b3b6f]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">كيف تستخدم أسئلة الوزارة؟</h3>
                      <ul className="space-y-2 text-muted-foreground text-sm">
                        <li>1. اختر المادة التي تريد مراجعتها</li>
                        <li>2. اختر السنة والدورة</li>
                        <li>3. يمكنك عرض الأسئلة أو تحميلها</li>
                        <li>4. راجع الإجابات النموذجية بعد الانتهاء</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* Back Button */}
              <Button
                variant="outline"
                onClick={() => setSelectedSubject(null)}
                className="mb-6 gap-2"
              >
                <ChevronLeft className="h-4 w-4 rotate-180" />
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
                        {filteredExams.length} امتحان متاح
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ابحث بالسنة..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <div className="flex gap-2">
                  {[
                    { value: "all", label: "الكل" },
                    { value: "recent", label: "حديثة (2020+)" },
                    { value: "old", label: "قديمة" },
                  ].map((filter) => (
                    <Button
                      key={filter.value}
                      variant={yearFilter === filter.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setYearFilter(filter.value)}
                      className={yearFilter === filter.value ? "bg-[#0b3b6f]" : ""}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Exams List */}
              <div className="grid gap-3">
                {filteredExams.map((exam, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl bg-[#0b3b6f]/10 flex items-center justify-center">
                            <Calendar className="h-6 w-6 text-[#0b3b6f]" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">امتحان {exam.year}</h3>
                            <p className="text-sm text-muted-foreground">{exam.semester}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" className="gap-2">
                            <Eye className="h-4 w-4" />
                            <span className="hidden sm:inline">عرض الأسئلة</span>
                          </Button>
                          <Button variant="outline" size="sm" className="gap-2">
                            <Download className="h-4 w-4" />
                            <span className="hidden sm:inline">تحميل</span>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredExams.length === 0 && (
                <Card className="p-8 text-center">
                  <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-bold mb-2">لا توجد نتائج</h3>
                  <p className="text-muted-foreground">
                    جرب البحث بسنة مختلفة
                  </p>
                </Card>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
