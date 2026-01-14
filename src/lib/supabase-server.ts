/**
 * Supabase 클라이언트 (서버 사이드용)
 * 
 * Next.js API Routes와 Server Components에서 사용합니다.
 * 클라이언트용과 동일한 설정이지만, 서버 환경에서만 실행되도록 분리했습니다.
 * 
 * 장점:
 * - 명확한 용도 구분
 * - 향후 서버 전용 설정 추가 용이
 * - 보안 강화 (Service Role Key 사용 시)
 * 
 * 사용 예시:
 * import { supabaseServer } from '@/lib/supabase-server'
 * const { data } = await supabaseServer.from('consultations').insert(...)
 */

import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database.types'

/**
 * 환경 변수 검증
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl) {
  throw new Error(
    '❌ NEXT_PUBLIC_SUPABASE_URL 환경 변수가 설정되지 않았습니다. ' +
    '.env.local 파일을 확인해주세요.'
  )
}

if (!supabaseAnonKey) {
  throw new Error(
    '❌ NEXT_PUBLIC_SUPABASE_ANON_KEY 환경 변수가 설정되지 않았습니다. ' +
    '.env.local 파일을 확인해주세요.'
  )
}

/**
 * 서버 전용 Supabase 클라이언트
 * API Routes에서 데이터베이스 작업에 사용합니다
 */
export const supabaseServer = createClient<Database>(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      persistSession: false, // 서버에서는 세션 유지 불필요
      autoRefreshToken: false,
    },
  }
)

/**
 * 💡 프로덕션 팁:
 * 
 * 관리자 작업(사용자 인증 없이 모든 데이터 접근)이 필요한 경우:
 * 1. Supabase Dashboard > Settings > API > Service Role Key 복사
 * 2. .env.local에 SUPABASE_SERVICE_ROLE_KEY 추가
 * 3. 아래 주석을 해제하여 Service Role 클라이언트 사용
 * 
 * ⚠️ 주의: Service Role Key는 절대 클라이언트에 노출되면 안 됩니다!
 */

/*
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

export const supabaseAdmin = supabaseServiceKey
  ? createClient<Database>(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null
*/
