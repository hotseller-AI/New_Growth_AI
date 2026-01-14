/**
 * Zod 유효성 검증 스키마
 * 
 * 런타임에서 데이터의 유효성을 검증합니다.
 * TypeScript 타입만으로는 막을 수 없는 잘못된 데이터를 API 레벨에서 차단합니다.
 * 
 * 주요 기능:
 * - 이메일 형식 검증
 * - 전화번호 형식 검증 (한국 형식)
 * - 필수 필드 검증
 * - 문자열 길이 제한
 * - 사용자 친화적인 에러 메시지
 */

import { z } from 'zod'

/**
 * 한국 전화번호 정규식
 * 허용 형식:
 * - 010-1234-5678
 * - 01012345678
 * - 02-1234-5678
 * - 0212345678
 * - 031-123-4567
 */
const PHONE_REGEX = /^(01[016789]|02|0[3-9]\d{1})-?\d{3,4}-?\d{4}$/

/**
 * 상담 신청 폼 데이터 검증 스키마
 */
export const consultationSchema = z.object({
  company_name: z
    .string()
    .max(100, '회사명은 100자를 초과할 수 없습니다')
    .optional()
    .nullable()
    .transform(val => val || null), // 빈 문자열을 null로 변환

  contact_name: z
    .string({
      required_error: '담당자명은 필수 항목입니다',
      invalid_type_error: '담당자명은 문자열이어야 합니다',
    })
    .min(2, '담당자명은 최소 2자 이상이어야 합니다')
    .max(50, '담당자명은 50자를 초과할 수 없습니다')
    .trim(),

  email: z
    .string({
      required_error: '이메일은 필수 항목입니다',
      invalid_type_error: '이메일은 문자열이어야 합니다',
    })
    .email('올바른 이메일 형식이 아닙니다')
    .max(100, '이메일은 100자를 초과할 수 없습니다')
    .toLowerCase()
    .trim(),

  phone: z
    .string({
      required_error: '전화번호는 필수 항목입니다',
      invalid_type_error: '전화번호는 문자열이어야 합니다',
    })
    .regex(PHONE_REGEX, '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)')
    .trim(),

  message: z
    .string({
      required_error: '문의 내용은 필수 항목입니다',
      invalid_type_error: '문의 내용은 문자열이어야 합니다',
    })
    .min(10, '문의 내용은 최소 10자 이상 작성해주세요')
    .max(1000, '문의 내용은 1000자를 초과할 수 없습니다')
    .trim(),

  status: z
    .string()
    .optional()
    .default('pending'),
})

/**
 * 검증된 상담 신청 데이터 타입
 * Zod 스키마에서 자동으로 추론됩니다
 */
export type ConsultationFormData = z.infer<typeof consultationSchema>

/**
 * API 요청 데이터 검증 헬퍼 함수
 * 
 * @param data - 검증할 데이터
 * @returns 검증 결과 { success, data, error }
 */
export function validateConsultationData(data: unknown) {
  return consultationSchema.safeParse(data)
}

/**
 * 에러 메시지 포맷팅 헬퍼
 * Zod 에러를 사용자 친화적인 형태로 변환합니다
 * 
 * @param error - Zod 검증 에러
 * @returns 필드별 에러 메시지 객체
 */
export function formatZodError(error: z.ZodError) {
  const formattedErrors: Record<string, string[]> = {}
  
  error.errors.forEach((err) => {
    const path = err.path.join('.')
    if (!formattedErrors[path]) {
      formattedErrors[path] = []
    }
    formattedErrors[path].push(err.message)
  })
  
  return formattedErrors
}
