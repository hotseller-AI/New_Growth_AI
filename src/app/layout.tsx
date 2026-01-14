import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'New Growth AI - 상담 신청',
  description: 'AI 기반 성장 솔루션 상담 신청',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}
