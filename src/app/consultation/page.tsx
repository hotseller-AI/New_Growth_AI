/**
 * 상담 신청 페이지 - Growth AI 스타일
 * 
 * 그라데이션 헤더와 현대적인 폼 디자인
 */

import ConsultationForm from '@/components/ConsultationForm'
import Link from 'next/link'

export const metadata = {
  title: '상담 신청 | New Growth AI',
  description: 'AI 기반 성장 솔루션 상담을 신청하세요',
}

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        
        <div className="relative max-w-4xl mx-auto">
          {/* 홈 버튼 */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium mb-8 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            홈으로 돌아가기
          </Link>
          
          <div className="text-center">
            {/* 배지 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-sm mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span>무료 상담</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                무료 상담 신청
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              성장을 위한 첫 걸음, 지금 시작하세요.
              <br />
              영업일 기준 1~2일 내에 연락드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <ConsultationForm />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">빠른 응답</h3>
              <p className="text-sm text-gray-600">
                영업일 기준 1~2일 내<br />신속한 연락
              </p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="font-bold text-gray-900 mb-2">안전한 보관</h3>
              <p className="text-sm text-gray-600">
                개인정보는 상담 목적으로만<br />안전하게 보관
              </p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="text-3xl mb-3">💬</div>
              <h3 className="font-bold text-gray-900 mb-2">맞춤 상담</h3>
              <p className="text-sm text-gray-600">
                비즈니스에 최적화된<br />솔루션 제안
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">
            이미 많은 기업들이 선택했습니다
          </h2>
          <div className="flex justify-center gap-12 text-sm opacity-75">
            <div>✓ 타입 안전 보장</div>
            <div>✓ 완벽한 검증</div>
            <div>✓ 24/7 안정성</div>
          </div>
        </div>
      </section>
    </div>
  )
}
