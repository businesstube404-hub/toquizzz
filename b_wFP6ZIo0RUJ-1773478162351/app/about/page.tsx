import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import {
  Target,
  Users,
  BookOpen,
  Trophy,
  Heart,
  Sparkles,
} from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "بنك أسئلة شامل",
    description: "مئات الأسئلة من امتحانات الوزارة السابقة في جميع المواد",
  },
  {
    icon: Target,
    title: "محاكاة حقيقية",
    description: "اختبارات بوقت محدد تحاكي ظروف الامتحان الوزاري الحقيقي",
  },
  {
    icon: Trophy,
    title: "تتبع التقدم",
    description: "نظام نقاط وإحصائيات لمتابعة تطورك ومستواك",
  },
  {
    icon: Sparkles,
    title: "مراجعة الأخطاء",
    description: "راجع أخطاءك وتعلم منها لتحسين أدائك",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-[#0b3b6f] to-[#0d4a8a] text-white py-16">
          <div className="container px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">عن توكويز</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              منصة تعليمية تفاعلية مخصصة لطلاب التوجيهي في الأردن
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container px-4">
            {/* Mission */}
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4a853]/20 rounded-full mb-6">
                <Heart className="h-8 w-8 text-[#d4a853]" />
              </div>
              <h2 className="text-2xl font-bold mb-4">رسالتنا</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                نهدف إلى مساعدة طلاب التوجيهي في الأردن على الاستعداد لامتحاناتهم
                بطريقة تفاعلية وممتعة. نؤمن بأن التعلم يجب أن يكون متاحاً للجميع
                ومجانياً، ونسعى لتوفير أفضل تجربة تعليمية ممكنة.
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card key={feature.title} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-[#0b3b6f]/10">
                        <Icon className="h-6 w-6 text-[#0b3b6f]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* Target Audience */}
            <Card className="bg-[#0b3b6f] text-white">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
                  <Users className="h-8 w-8 text-[#d4a853]" />
                </div>
                <h2 className="text-2xl font-bold mb-4">لمن هذا الموقع؟</h2>
                <p className="text-white/80 text-lg max-w-2xl mx-auto">
                  توكويز مخصص لطلاب التوجيهي في الأردن، وخاصة جيل 2009 و 2010.
                  نقدم أسئلة من امتحانات الوزارة السابقة بطريقة تفاعلية تساعدك
                  على الاستعداد للامتحان بشكل أفضل.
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
