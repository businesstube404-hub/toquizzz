"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, User, Mail, ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState<"google" | "name">("google")
  const [userName, setUserName] = useState("")
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // حسابات قوقل وهمية للعرض
  const googleAccounts = [
    { email: "student@gmail.com", name: "طالب", avatar: "S" },
    { email: "user123@gmail.com", name: "مستخدم", avatar: "M" },
  ]

  const handleGoogleSelect = (email: string) => {
    setSelectedAccount(email)
    setStep("name")
  }

  const handleSubmit = () => {
    if (!userName.trim()) return
    
    setIsLoading(true)
    
    // حفظ بيانات المستخدم في localStorage
    const userData = {
      name: userName,
      email: selectedAccount,
      loginDate: new Date().toISOString(),
    }
    localStorage.setItem("toquiz-user", JSON.stringify(userData))
    
    // الانتقال للصفحة الرئيسية
    setTimeout(() => {
      router.push("/")
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container px-4 max-w-md">
          <Card className="border-2">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1773422008062-4sj3jC5BOUuuyG00SEoMP6eiaaWxn1.png"
                  alt="ToQuiz Logo"
                  width={80}
                  height={80}
                  className="rounded-xl"
                />
              </div>
              <div>
                <CardTitle className="text-2xl">مرحباً بك في توكويز</CardTitle>
                <CardDescription className="mt-2">
                  {step === "google" 
                    ? "اختر حساب قوقل للمتابعة" 
                    : "أدخل اسمك للموقع"}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {step === "google" ? (
                <>
                  {/* Google Sign In */}
                  <div className="space-y-3">
                    {googleAccounts.map((account) => (
                      <button
                        key={account.email}
                        onClick={() => handleGoogleSelect(account.email)}
                        className="w-full p-4 border-2 rounded-xl hover:border-[#0b3b6f] hover:bg-[#0b3b6f]/5 transition-all flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#0b3b6f] flex items-center justify-center text-white font-bold text-lg">
                          {account.avatar}
                        </div>
                        <div className="text-right flex-1">
                          <div className="font-medium">{account.name}</div>
                          <div className="text-sm text-muted-foreground">{account.email}</div>
                        </div>
                        <ChevronLeft className="h-5 w-5 text-muted-foreground" />
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        أو
                      </span>
                    </div>
                  </div>

                  {/* Add Account Button */}
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={() => {
                      setSelectedAccount("new@gmail.com")
                      setStep("name")
                    }}
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    تسجيل الدخول بحساب قوقل جديد
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    بتسجيل الدخول، أنت توافق على{" "}
                    <Link href="/privacy" className="underline hover:text-foreground">
                      سياسة الخصوصية
                    </Link>
                  </p>
                </>
              ) : (
                <>
                  {/* Name Input Step */}
                  <button
                    onClick={() => setStep("google")}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                    العودة
                  </button>

                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-xl flex items-center gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm">{selectedAccount}</span>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="name">اسمك على الموقع</Label>
                      <Input
                        id="name"
                        placeholder="أدخل اسمك هنا..."
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="text-right"
                        dir="rtl"
                      />
                      <p className="text-xs text-muted-foreground">
                        سيظهر هذا الاسم في لوحة المتصدرين وعند مشاركة النتائج
                      </p>
                    </div>

                    <Button
                      onClick={handleSubmit}
                      disabled={!userName.trim() || isLoading}
                      className="w-full bg-[#0b3b6f] hover:bg-[#0b3b6f]/90 gap-2"
                    >
                      {isLoading ? (
                        <>جاري التسجيل...</>
                      ) : (
                        <>
                          <User className="h-4 w-4" />
                          تسجيل الدخول
                        </>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Benefits */}
          <div className="mt-8 text-center">
            <h3 className="font-bold mb-4">لماذا تسجيل الدخول؟</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                "حفظ تقدمك في الدروس",
                "الظهور في لوحة المتصدرين",
                "احتساب نقاط التحدي اليومي",
                "مشاركة إنجازاتك",
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="p-3 bg-muted/50 rounded-lg text-muted-foreground"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
