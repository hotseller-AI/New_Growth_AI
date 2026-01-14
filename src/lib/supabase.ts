/**
 * Supabase 클라이언트 (클라이언트 사이드용)
 * 
 * 브라우저에서 실행되는 React 컴포넌트에서 사용합니다.
 * NEXT_PUBLIC_ 접두사가 붙은 환경 변수를 사용하여 클라이언트 번들에 포함됩니다.
 * 
 * 사용 예시:
 * import { supabase } from '@/lib/supabase'
 * const { data } = await supabase.from('consultations').select('*')
 */

import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database.types'

/**
 * 환경 변수 검증
 * ! 연산자를 사용하여 undefined인 경우 런타임 에러를 발생시킵니다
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
 * 타입 안전한 Supabase 클라이언트
 * Database 제네릭 타입을 지정하여 자동완성과 타입 체크를 활성화합니다
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

/**
 * 연결 테스트 함수
 * 개발 중 Supabase 연결을 확인할 때 사용합니다
 */
export async function testSupabaseConnection() {
  try {
    const { data, error } = await supabase
      .from('consultations')
      .select('count')
      .limit(1)
    
    if (error) {
      console.error('❌ Supabase 연결 실패:', error.message)
      return false
    }
    
    console.log('✅ Supabase 연결 성공')
    return true
  } catch (error) {
    console.error('❌ Supabase 연결 중 예외 발생:', error)
    return false
  }
}
