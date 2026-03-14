import type { Metadata, Viewport } from 'next'
import { Noto_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const notoSansArabic = Noto_Sans_Arabic({ 
  subsets: ["arabic"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic'
});

export const metadata: Metadata = {
  title: 'ToQuiz - منصة اختبارات تفاعلية لطلاب التوجيهي',
  description: 'منصة تعليمية تفاعلية لطلاب التوجيهي في الأردن - بنوك أسئلة، اختبارات محاكاة، مراجعة الأخطاء، وتتبع التقدم',
  keywords: ['توجيهي', 'اختبارات', 'الأردن', 'تعليم', 'امتحانات', 'جيل 2009', 'جيل 2010', 'رياضيات', 'عربي', 'دين', 'تاريخ'],
  authors: [{ name: 'ToQuiz' }],
  creator: 'ToQuiz',
  openGraph: {
    title: 'ToQuiz - منصة اختبارات تفاعلية لطلاب التوجيهي',
    description: 'تدرب على أسئلة التوجيهي بطريقة تشبه الامتحان الحقيقي',
    type: 'website',
    locale: 'ar_JO',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b3b6f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${notoSansArabic.variable} font-arabic antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
