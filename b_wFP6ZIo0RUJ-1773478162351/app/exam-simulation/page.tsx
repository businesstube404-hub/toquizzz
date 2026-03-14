"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import subjectsData from "@/data/subjects.json"
import {
  Calculator,
  BookOpen,
  Moon,
  Landmark,
  Globe,
  Clock,
  Play,
  AlertTriangle,
  FileQuestion,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  calculator: Calculator,
  "book-open": BookOpen,
  moon: Moon,
  landmark: Landmark,
  globe: Globe,
}

const difficultyLevels = [
  { id: "easy", name: "سهل", time: 10, questions: 10, color: "#22c55e" },
  { id: "medium", name: "متوسط", time: 20, questions: 20, color: "#d4a853" },
  { id: "hard", name: "صعب", time: 30, questions: 30, color: "#ef4444" },
]

export default function ExamSimulationPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("medium")

  const selectedSubjectData = subjectsData.subjects.find(
    (s) => s.id === selectedSubject
  )
  const selectedDifficultyData = difficultyLevels.find(
    (d) => d.id === selectedDifficulty
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-[#0b3b6f] to-[#0d4a8a] text-white py-12">
          <div className="container px-4">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-8 w-8 text-[#d4a853]" />
              <h1 className="text-3xl font-bold">محاكاة الامتحان الوزاري</h1>
            </div>
            <p className="text-white/80 max-w-2xl">
              اختبر نفسك في ظروف تشبه الامتحان الحقيقي مع مؤقت وأسئلة متنوعة.
              لن تظهر الإجابات الصحيحة إلا بعد انتهاء الامتحان.
            </p>
            <Badge className="mt-4 bg-[#d4a853] text-[#0b3b6f]">
              جيل 2009 و 2010
            </Badge>
          </div>
        </section>

        <section className="py-12">
          <div className="container px-4">
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Notice */}
              <Card className="bg-[#d4a853]/10 border-[#d4a853]/30">
                <CardContent className="p-4 flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-[#d4a853] shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-[#0b3b6f] mb-1">
                      تنبيه مهم
                    </div>
                    <p className="text-sm text-muted-foreground">
                      هذا الامتحان يحاكي ظروف الامتحان الوزاري الحقيقي. لن تستطيع
                      رؤية الإجابات الصحيحة حتى انتهاء الوقت أو تسليم الامتحان.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Select Subject */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#0b3b6f]" />
                    اختر المادة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {subjectsData.subjects.map((subject) => {
                      const Icon = iconMap[subject.icon] || BookOpen
                      const isSelected = selectedSubject === subject.id

                      return (
                        <button
                          key={subject.id}
                          onClick={() => setSelectedSubject(subject.id)}
                          className={`p-4 rounded-xl border-2 transition-all text-right ${
                            isSelected
                              ? "border-[#0b3b6f] bg-[#0b3b6f]/5"
                              : "border-border hover:border-[#0b3b6f]/50"
                          }`}
                        >
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                            style={{ backgroundColor: `${subject.color}20` }}
                          >
                            <Icon
                              className="h-5 w-5"
                              style={{ color: subject.color }}
                            />
                          </div>
                          <div className="font-bold">{subject.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {subject.questionsCount} سؤال
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Select Difficulty */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileQuestion className="h-5 w-5 text-[#0b3b6f]" />
                    اختر مستوى الصعوبة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={selectedDifficulty}
                    onValueChange={setSelectedDifficulty}
                    className="grid gap-3"
                  >
                    {difficultyLevels.map((level) => (
                      <div key={level.id}>
                        <RadioGroupItem
                          value={level.id}
                          id={level.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={level.id}
                          className="flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-[#0b3b6f] peer-data-[state=checked]:bg-[#0b3b6f]/5 hover:border-[#0b3b6f]/50"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: `${level.color}20` }}
                            >
                              <Clock
                                className="h-5 w-5"
                                style={{ color: level.color }}
                              />
                            </div>
                            <div>
                              <div className="font-bold">{level.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {level.questions} سؤال - {level.time} دقيقة
                              </div>
                            </div>
                          </div>
                          <Badge
                            style={{
                              backgroundColor: `${level.color}20`,
                              color: level.color,
                            }}
                          >
                            {level.time} د
                          </Badge>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Summary & Start */}
              {selectedSubject && (
                <Card className="bg-[#0b3b6f] text-white">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <h3 className="text-xl font-bold">ملخص الامتحان</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white/10 rounded-lg p-3">
                          <div className="text-2xl font-bold">
                            {selectedSubjectData?.name}
                          </div>
                          <div className="text-white/70 text-sm">المادة</div>
                        </div>
                        <div className="bg-white/10 rounded-lg p-3">
                          <div className="text-2xl font-bold">
                            {selectedDifficultyData?.questions}
                          </div>
                          <div className="text-white/70 text-sm">سؤال</div>
                        </div>
                        <div className="bg-white/10 rounded-lg p-3">
                          <div className="text-2xl font-bold">
                            {selectedDifficultyData?.time}
                          </div>
                          <div className="text-white/70 text-sm">دقيقة</div>
                        </div>
                      </div>
                      <Link
                        href={`/exam-simulation/${selectedSubject}?difficulty=${selectedDifficulty}`}
                      >
                        <Button
                          size="lg"
                          className="w-full mt-4 bg-[#d4a853] text-[#0b3b6f] hover:bg-[#e6c47a] font-bold gap-2"
                        >
                          <Play className="h-5 w-5" />
                          ابدأ الامتحان
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
