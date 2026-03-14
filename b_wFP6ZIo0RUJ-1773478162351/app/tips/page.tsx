"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import motivationData from "@/data/motivation.json"
import {
  Lightbulb,
  CheckCircle2,
  Clock,
  Coffee,
  Brain,
  Heart,
  Star,
  BookOpen,
  Moon,
  Sunrise,
} from "lucide-react"

const tipCategories = [
  {
    title: "قبل الامتحان",
    icon: Sunrise,
    color: "#d4a853",
    tips: motivationData.examTips.before,
  },
  {
    title: "بعد الامتحان",
    icon: Moon,
    color: "#0b3b6f",
    tips: motivationData.examTips.after,
  },
]

const generalTips = [
  {
    icon: Clock,
    title: "إدارة الوقت",
    tips: [
      "قسم وقت المذاكرة على فترات 25 دقيقة مع استراحات 5 دقائق",
      "ابدأ بالمواد الصعبة وأنت في قمة تركيزك",
      "لا تترك المراجعة لليلة الامتحان",
      "ضع جدول دراسي يومي والتزم به",
    ],
  },
  {
    icon: Brain,
    title: "تقنيات الحفظ",
    tips: [
      "اكتب ملخصات بخط يدك فهي أفضل للحفظ",
      "استخدم تقنية التكرار المتباعد",
      "اربط المعلومات الجديدة بما تعرفه مسبقاً",
      "علّم غيرك ما تعلمته لتثبيت المعلومة",
    ],
  },
  {
    icon: Heart,
    title: "الصحة والعافية",
    tips: [
      "نم 7-8 ساعات يومياً للحفاظ على تركيزك",
      "اشرب الماء بكثرة للحفاظ على نشاط الدماغ",
      "مارس رياضة خفيفة يومياً",
      "تناول غذاء صحي ومتوازن",
    ],
  },
  {
    icon: BookOpen,
    title: "استراتيجيات الدراسة",
    tips: [
      "افهم قبل أن تحفظ",
      "حل أكبر عدد ممكن من الأسئلة السابقة",
      "راجع أخطاءك وتعلم منها",
      "استخدم الخرائط الذهنية لتلخيص المواد",
    ],
  },
]

export default function TipsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-[#0b3b6f] to-[#0d4a8a] text-white py-12">
          <div className="container px-4">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="h-8 w-8 text-[#d4a853]" />
              <h1 className="text-3xl font-bold">نصائح للامتحان</h1>
            </div>
            <p className="text-white/80 max-w-2xl">
              نصائح ذهبية لمساعدتك على التفوق في امتحانات التوجيهي
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container px-4">
            {/* Daily Tip Highlight */}
            <Card className="bg-[#d4a853]/10 border-[#d4a853]/30 mb-8">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#d4a853] rounded-full p-3 shrink-0">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0b3b6f] mb-2">
                      نصيحة اليوم
                    </h3>
                    <p className="text-lg text-foreground">
                      {motivationData.dailyTips[new Date().getDate() % motivationData.dailyTips.length]}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Before & After Exam */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {tipCategories.map((category) => {
                const Icon = category.icon
                return (
                  <Card key={category.title} className="overflow-hidden">
                    <div
                      className="h-2 w-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${category.color}20` }}
                        >
                          <Icon
                            className="h-6 w-6"
                            style={{ color: category.color }}
                          />
                        </div>
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {category.tips.map((tip, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle2
                              className="h-5 w-5 shrink-0 mt-0.5"
                              style={{ color: category.color }}
                            />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* General Tips */}
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-[#d4a853]" />
              نصائح عامة للدراسة
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {generalTips.map((category) => {
                const Icon = category.icon
                return (
                  <Card key={category.title}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#0b3b6f]/10">
                          <Icon className="h-6 w-6 text-[#0b3b6f]" />
                        </div>
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {category.tips.map((tip, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Motivational Section */}
            <Card className="mt-12 bg-[#0b3b6f] text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">تذكر دائماً</h3>
                <p className="text-xl text-white/80 mb-6 max-w-2xl mx-auto leading-relaxed">
                  {`"${motivationData.quranVerses[0].verse}"`}
                </p>
                <p className="text-white/60">
                  سورة {motivationData.quranVerses[0].surah} - الآية{" "}
                  {motivationData.quranVerses[0].ayah}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
