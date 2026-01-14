/**
 * 상담 신청 API Route
 * 
 * POST /api/consultations
 * 
 * 폼 데이터를 받아서 검증한 후 Supabase consultations 테이블에 저장합니다.
 * 
 * 주요 기능:
 * 1. 요청 데이터 Zod 스키마로 검증
 * 2. 타입 안전한 Supabase Insert
 * 3. 상세한 에러 핸들링
 * 4. 표준화된 응답 형식
 * 
 * 타입 안전성 보장:
 * - ConsultationInsert 타입으로 컬럼명 오타 방지
 * - Zod 스키마로 런타임 데이터 검증
 * - 필수 필드 누락 불가능
 */

import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { validateConsultationData, formatZodError } from '@/lib/validations'
import { ConsultationInsert } from '@/types/database.types'

/**
 * POST 요청 핸들러
 * 상담 신청 데이터를 받아서 저장합니다
 */
export async function POST(request: NextRequest) {
  try {
    // 1. 요청 본문 파싱
    const body = await request.json()
    
    // 2. Zod 스키마로 데이터 검증
    const validation = validateConsultationData(body)
    
    if (!validation.success) {
      // 검증 실패: 상세한 에러 메시지 반환
      const errors = formatZodError(validation.error)
      
      return NextResponse.json(
        {
          success: false,
          message: '입력 데이터가 올바르지 않습니다',
          errors,
        },
        { status: 400 }
      )
    }
    
    // 3. 검증된 데이터 준비
    const validatedData = validation.data
    
    // 4. Supabase Insert 타입으로 변환
    // 타입 안전성 보장: consultations 테이블의 컬럼만 사용 가능
    const insertData: ConsultationInsert = {
      company_name: validatedData.company_name,
      contact_name: validatedData.contact_name,
      email: validatedData.email,
      phone: validatedData.phone,
      message: validatedData.message,
      status: validatedData.status || 'pending',
      // id와 created_at은 Supabase에서 자동 생성
    }
    
    // 5. Supabase에 데이터 삽입
    const { data, error } = await supabaseServer
      .from('consultations')
      .insert(insertData)
      .select() // 삽입된 데이터 반환
      .single()
    
    // 6. Supabase 에러 처리
    if (error) {
      console.error('❌ Supabase 삽입 에러:', error)
      
      // 에러 타입별 처리
      if (error.code === '23505') {
        // Unique constraint 위반
        return NextResponse.json(
          {
            success: false,
            message: '이미 등록된 데이터입니다',
            error: error.message,
          },
          { status: 409 }
        )
      }
      
      if (error.code === '42501') {
        // Permission denied
        return NextResponse.json(
          {
            success: false,
            message: '권한이 없습니다. Supabase RLS 정책을 확인해주세요',
            error: error.message,
          },
          { status: 403 }
        )
      }
      
      // 기타 Supabase 에러
      return NextResponse.json(
        {
          success: false,
          message: '데이터베이스 저장에 실패했습니다',
          error: error.message,
        },
        { status: 500 }
      )
    }
    
    // 7. 성공 응답
    return NextResponse.json(
      {
        success: true,
        message: '상담 신청이 성공적으로 등록되었습니다',
        data,
      },
      { status: 201 }
    )
    
  } catch (error) {
    // 8. 예상치 못한 에러 처리
    console.error('❌ API 예외 발생:', error)
    
    // JSON 파싱 에러
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: '요청 데이터 형식이 올바르지 않습니다',
          error: 'Invalid JSON',
        },
        { status: 400 }
      )
    }
    
    // 기타 서버 에러
    return NextResponse.json(
      {
        success: false,
        message: '서버 에러가 발생했습니다',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

/**
 * GET 요청 핸들러 (선택사항)
 * 상담 신청 목록 조회
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')
    
    const { data, error, count } = await supabaseServer
      .from('consultations')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)
    
    if (error) {
      console.error('❌ Supabase 조회 에러:', error)
      return NextResponse.json(
        {
          success: false,
          message: '데이터 조회에 실패했습니다',
          error: error.message,
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data,
      total: count,
      limit,
      offset,
    })
    
  } catch (error) {
    console.error('❌ API 예외 발생:', error)
    return NextResponse.json(
      {
        success: false,
        message: '서버 에러가 발생했습니다',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

/**
 * 💡 사용 예시 (클라이언트):
 * 
 * const response = await fetch('/api/consultations', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     contact_name: '홍길동',
 *     email: 'hong@example.com',
 *     phone: '010-1234-5678',
 *     company_name: '주식회사 예시',
 *     message: '상담 문의드립니다',
 *   }),
 * })
 * 
 * const result = await response.json()
 * if (result.success) {
 *   console.log('등록 성공:', result.data)
 * }
 */
