/**
 * 상담 신청 폼 컴포넌트
 * 
 * 사용자 친화적인 상담 신청 폼을 제공합니다.
 * 
 * 주요 기능:
 * - 실시간 유효성 검증
 * - 로딩 상태 표시
 * - 에러 메시지 표시
 * - 제출 성공/실패 피드백
 * - 반응형 디자인
 */

'use client'

import { useState, FormEvent } from 'react'
import { ConsultationFormData } from '@/lib/validations'

interface FormErrors {
  [key: string]: string[]
}

interface ApiResponse {
  success: boolean
  message: string
  errors?: FormErrors
  data?: any
}

export default function ConsultationForm() {
  // 폼 데이터 상태
  const [formData, setFormData] = useState<Partial<ConsultationFormData>>({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    message: '',
  })
  
  // UI 상태
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')
  const [apiError, setApiError] = useState('')
  
  /**
   * 입력 필드 변경 핸들러
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // 입력 시 해당 필드의 에러 메시지 제거
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }
  
  /**
   * 폼 제출 핸들러
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // 초기화
    setIsSubmitting(true)
    setErrors({})
    setSuccessMessage('')
    setApiError('')
    
    try {
      // API 호출
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const result: ApiResponse = await response.json()
      
      if (result.success) {
        // 성공: 폼 초기화 및 성공 메시지 표시
        setSuccessMessage(result.message)
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          message: '',
        })
        
        // 3초 후 성공 메시지 자동 제거
        setTimeout(() => setSuccessMessage(''), 5000)
      } else {
        // 실패: 에러 메시지 표시
        if (result.errors) {
          setErrors(result.errors)
        } else {
          setApiError(result.message)
        }
      }
    } catch (error) {
      // 네트워크 에러 등
      console.error('제출 에러:', error)
      setApiError('서버와의 통신에 실패했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  /**
   * 필드별 에러 메시지 렌더링
   */
  const renderFieldError = (fieldName: string) => {
    if (!errors[fieldName]) return null
    
    return (
      <div className="mt-1 text-sm text-red-600">
        {errors[fieldName].map((error, index) => (
          <p key={index}>{error}</p>
        ))}
      </div>
    )
  }
  
  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">상담 정보 입력</h2>
        <p className="text-gray-600">아래 정보를 입력해주시면 빠르게 연락드리겠습니다</p>
      </div>
      
      {/* 성공 메시지 */}
      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-green-800 font-medium">✅ {successMessage}</p>
        </div>
      )}
      
      {/* API 에러 메시지 */}
      {apiError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800 font-medium">❌ {apiError}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 회사명 (선택) */}
        <div>
          <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-1">
            회사명 <span className="text-gray-400">(선택)</span>
          </label>
          <input
            type="text"
            id="company_name"
            name="company_name"
            value={formData.company_name || ''}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="예: 주식회사 예시"
          />
          {renderFieldError('company_name')}
        </div>
        
        {/* 담당자명 (필수) */}
        <div>
          <label htmlFor="contact_name" className="block text-sm font-medium text-gray-700 mb-1">
            담당자명 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contact_name"
            name="contact_name"
            value={formData.contact_name || ''}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="예: 홍길동"
          />
          {renderFieldError('contact_name')}
        </div>
        
        {/* 이메일 (필수) */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email || ''}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="예: hong@example.com"
          />
          {renderFieldError('email')}
        </div>
        
        {/* 전화번호 (필수) */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            전화번호 <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone || ''}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="예: 010-1234-5678"
          />
          {renderFieldError('phone')}
        </div>
        
        {/* 문의 내용 (필수) */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            문의 내용 <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message || ''}
            onChange={handleChange}
            disabled={isSubmitting}
            required
            rows={5}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
            placeholder="문의하실 내용을 자세히 작성해주세요 (최소 10자)"
          />
          {renderFieldError('message')}
        </div>
        
        {/* 제출 버튼 */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              제출 중...
            </span>
          ) : (
            '상담 신청하기 →'
          )}
        </button>
      </form>
      
      <p className="mt-4 text-sm text-gray-500 text-center">
        <span className="text-red-500">*</span> 표시는 필수 입력 항목입니다
      </p>
    </div>
  )
}
