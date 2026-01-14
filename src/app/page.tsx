/**
 * 홈페이지 - Growth AI 완벽 오마주
 */

import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-white">
              Growth <span className="text-blue-400">AI</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#" className="text-white/80 hover:text-white transition-colors">서비스</a>
            <a href="#" className="text-white/80 hover:text-white transition-colors">가격</a>
            <a href="#" className="text-white/80 hover:text-white transition-colors">고객사례</a>
            <Link 
              href="/consultation"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              무료 체험하기
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white pt-32 pb-24 px-4 overflow-hidden">
        {/* 배경 그리드 */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        
        {/* 배경 그라데이션 원 */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto">
          {/* 상단 태그 */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              AI 기반 마케팅 성장 솔루션
            </div>
          </div>
          
          {/* 메인 헤드라인 */}
          <div className="text-center max-w-5xl mx-auto mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block mb-2">
                고객 성장을 위한
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                AI 마케팅 자동화
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-4">
              Growth AI로 마케팅 성과를 극대화하세요
            </p>
            <p className="text-base text-gray-500">
              데이터 기반 인사이트와 자동화된 캠페인으로 비즈니스를 성장시키는 가장 쉬운 방법
            </p>
          </div>
          
          {/* CTA 버튼 그룹 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/consultation"
              className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xl shadow-blue-600/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <span>무료로 상담하기</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            
            <Link
              href="/consultation"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xl shadow-purple-600/50 transition-all duration-300 transform hover:scale-105"
            >
              정보성 자료 받기
            </Link>
          </div>
          
          {/* 통계 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: '누적 고객사', value: '100+', icon: '🏢' },
              { label: '평균 성장률', value: '4배', icon: '📈' },
              { label: '캠페인 성공률', value: '92%', icon: '🎯' },
              { label: '고객 만족도', value: '24/7', icon: '⭐' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-4">
              🚀 Growth AI가 제공하는 가치
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              성장을 위한 모든 기능
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI 기반 자동화로 마케팅 성과를 극대화하고 비즈니스 목표를 달성하세요
            </p>
          </div>
          
          {/* 기능 카드 그리드 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* 파란색 카드 - 데이터 분석 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  📊
                </div>
                <h3 className="text-2xl font-bold mb-3">데이터 분석</h3>
                <p className="text-blue-100 leading-relaxed mb-4">
                  실시간 데이터 대시보드로 마케팅 성과를 한눈에 파악하고 인사이트를 도출하세요
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 초록색 카드 - 캠페인 자동화 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-green-500 via-green-600 to-green-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  ⚡
                </div>
                <h3 className="text-2xl font-bold mb-3">캠페인 자동화</h3>
                <p className="text-green-100 leading-relaxed mb-4">
                  AI가 최적의 타이밍과 채널을 분석하여 자동으로 캠페인을 실행합니다
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 보라색 카드 - 고객 세분화 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  🎯
                </div>
                <h3 className="text-2xl font-bold mb-3">고객 세분화</h3>
                <p className="text-purple-100 leading-relaxed mb-4">
                  행동 패턴을 분석하여 고객을 세분화하고 맞춤형 메시지를 전달하세요
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 주황색 카드 - 콘텐츠 생성 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  ✍️
                </div>
                <h3 className="text-2xl font-bold mb-3">AI 콘텐츠 생성</h3>
                <p className="text-orange-100 leading-relaxed mb-4">
                  브랜드에 맞는 고품질 마케팅 콘텐츠를 AI가 자동으로 생성합니다
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 핑크색 카드 - 성과 최적화 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-pink-500 via-pink-600 to-pink-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  📈
                </div>
                <h3 className="text-2xl font-bold mb-3">성과 최적화</h3>
                <p className="text-pink-100 leading-relaxed mb-4">
                  실시간으로 캠페인 성과를 모니터링하고 AI가 자동으로 최적화합니다
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* 인디고색 카드 - 통합 관리 */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-3xl backdrop-blur-sm">
                  🔗
                </div>
                <h3 className="text-2xl font-bold mb-3">통합 관리</h3>
                <p className="text-indigo-100 leading-relaxed mb-4">
                  모든 마케팅 채널을 하나의 플랫폼에서 통합 관리하고 분석하세요
                </p>
                <div className="flex items-center text-sm font-semibold group-hover:gap-2 transition-all">
                  <span>자세히 보기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories / Stats Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm font-semibold mb-4">
              ✨ 실제 성과
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              데이터가 증명하는 성과
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              이미 수많은 기업이 Growth AI로 마케팅 성과를 극대화했습니다
            </p>
          </div>
          
          {/* 통계 그리드 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { 
                icon: '📊', 
                value: '180%', 
                label: '평균 ROI 증가', 
                description: '캠페인 최적화',
                gradient: 'from-blue-500 to-blue-600' 
              },
              { 
                icon: '⚡', 
                value: '4배', 
                label: '리드 생성 증가', 
                description: 'AI 자동화',
                gradient: 'from-green-500 to-green-600' 
              },
              { 
                icon: '🎯', 
                value: '92%', 
                label: '타겟팅 정확도', 
                description: '고객 세분화',
                gradient: 'from-purple-500 to-purple-600' 
              },
              { 
                icon: '💰', 
                value: '52%', 
                label: '비용 절감', 
                description: '자동화 효율',
                gradient: 'from-pink-500 to-pink-600' 
              },
            ].map((stat, idx) => (
              <div key={idx} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center mb-4 text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            ))}
          </div>
          
          {/* 고객 로고 섹션 (선택사항) */}
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-6">
              신뢰할 수 있는 파트너들과 함께합니다
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
              <div className="text-2xl font-bold text-gray-400">Company A</div>
              <div className="text-2xl font-bold text-gray-400">Company B</div>
              <div className="text-2xl font-bold text-gray-400">Company C</div>
              <div className="text-2xl font-bold text-gray-400">Company D</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - 강력한 그라데이션 */}
      <section className="relative py-32 px-4 overflow-hidden">
        {/* 배경 그라데이션 */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" />
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]" />
        
        {/* 배경 원형 그라데이션 */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl" />
        
        <div className="relative max-w-5xl mx-auto text-center text-white">
          {/* 배지 */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-semibold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            지금 시작하면 첫 달 무료
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            성장의 첫 걸음,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-100">
              지금 시작하세요
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-50 mb-4 max-w-3xl mx-auto">
            Growth AI와 함께 마케팅 자동화를 경험하고
          </p>
          <p className="text-lg text-blue-100 mb-12">
            비즈니스 성장을 가속화하세요. 신용카드 없이 바로 시작할 수 있습니다.
          </p>
          
          {/* CTA 버튼 그룹 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/consultation"
              className="group px-10 py-5 bg-white text-blue-600 font-bold text-lg rounded-xl shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>무료로 시작하기</span>
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            
            <Link
              href="/consultation"
              className="px-10 py-5 bg-white/10 backdrop-blur-md text-white font-bold text-lg rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>상담 예약하기</span>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </Link>
          </div>
          
          {/* 신뢰 배지들 */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>신용카드 불필요</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>30일 환불 보장</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>언제든 해지 가능</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-16 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* 회사 정보 */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="text-3xl font-bold text-white">
                  Growth <span className="text-blue-400">AI</span>
                </div>
              </div>
              <p className="text-gray-500 mb-6 leading-relaxed">
                AI 기반 마케팅 자동화 플랫폼으로<br />
                비즈니스 성장을 가속화하세요.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* 제품 */}
            <div>
              <h4 className="text-white font-bold mb-4">제품</h4>
              <ul className="space-y-3">
                <li><a href="#features" className="hover:text-white transition-colors">기능</a></li>
                <li><a href="#" className="hover:text-white transition-colors">가격</a></li>
                <li><a href="#" className="hover:text-white transition-colors">통합</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            {/* 회사 */}
            <div>
              <h4 className="text-white font-bold mb-4">회사</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">회사 소개</a></li>
                <li><a href="#" className="hover:text-white transition-colors">블로그</a></li>
                <li><Link href="/consultation" className="hover:text-white transition-colors">상담 신청</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">문의하기</a></li>
              </ul>
            </div>
          </div>
          
          {/* 하단 카피라이트 */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © 2024 Growth AI. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors">쿠키 정책</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
