/**
 * Supabase 데이터베이스 타입 정의
 * 
 * 이 파일은 Supabase consultations 테이블의 구조를 TypeScript가 이해할 수 있도록 정의합니다.
 * 타입 안전성을 보장하여 컬럼명 오타, 데이터 타입 불일치 등의 에러를 컴파일 단계에서 방지합니다.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      consultations: {
        /**
         * Row: 데이터베이스에서 읽어올 때의 타입
         * SELECT 쿼리 결과의 타입으로 사용됩니다
         */
        Row: {
          id: string                    // UUID (자동 생성)
          company_name: string | null   // 회사명 (선택사항)
          contact_name: string          // 담당자명 (필수)
          email: string                 // 이메일 (필수)
          phone: string                 // 전화번호 (필수)
          message: string               // 문의 내용 (필수)
          status: string                // 상태 (기본값: 'pending')
          created_at: string            // 생성일시 (자동 생성)
        }
        
        /**
         * Insert: 데이터베이스에 삽입할 때의 타입
         * INSERT 쿼리에 사용됩니다
         * 자동 생성되는 필드(id, created_at)와 기본값이 있는 필드(status)는 선택사항
         */
        Insert: {
          id?: string                   // 선택: UUID 자동 생성
          company_name?: string | null  // 선택: null 허용
          contact_name: string          // 필수
          email: string                 // 필수
          phone: string                 // 필수
          message: string               // 필수
          status?: string               // 선택: 기본값 'pending'
          created_at?: string           // 선택: 현재 시간 자동 설정
        }
        
        /**
         * Update: 데이터베이스를 수정할 때의 타입
         * UPDATE 쿼리에 사용됩니다
         * 모든 필드가 선택사항 (수정할 필드만 지정)
         */
        Update: {
          id?: string
          company_name?: string | null
          contact_name?: string
          email?: string
          phone?: string
          message?: string
          status?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

/**
 * 타입 헬퍼: 특정 테이블의 타입을 쉽게 추출
 */
export type Tables<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Row']

export type InsertTables<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Insert']

export type UpdateTables<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Update']

// 편의성을 위한 타입 별칭
export type Consultation = Tables<'consultations'>
export type ConsultationInsert = InsertTables<'consultations'>
export type ConsultationUpdate = UpdateTables<'consultations'>
