-- =====================================================
-- New Growth AI - Supabase 테이블 설정 SQL
-- =====================================================
-- 
-- 이 파일을 Supabase SQL Editor에서 실행하세요.
-- 
-- 경로: Supabase Dashboard > SQL Editor > New Query
-- 사용법: 아래 전체 코드를 복사하여 붙여넣고 "Run" 클릭
-- 
-- =====================================================

-- 1. consultations 테이블 생성
-- =====================================================
CREATE TABLE IF NOT EXISTS consultations (
  -- 기본 키 (UUID 자동 생성)
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- 회사 정보
  company_name TEXT,
  
  -- 담당자 정보 (필수)
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  
  -- 문의 내용 (필수)
  message TEXT NOT NULL,
  
  -- 상태 (기본값: 'pending')
  -- 가능한 값: 'pending', 'contacted', 'completed', 'cancelled'
  status TEXT DEFAULT 'pending',
  
  -- 생성 일시 (자동)
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 코멘트 추가 (선택사항)
-- =====================================================
COMMENT ON TABLE consultations IS '상담 신청 데이터';
COMMENT ON COLUMN consultations.id IS '고유 식별자 (UUID)';
COMMENT ON COLUMN consultations.company_name IS '회사명 (선택)';
COMMENT ON COLUMN consultations.contact_name IS '담당자명 (필수)';
COMMENT ON COLUMN consultations.email IS '이메일 (필수)';
COMMENT ON COLUMN consultations.phone IS '전화번호 (필수)';
COMMENT ON COLUMN consultations.message IS '문의 내용 (필수)';
COMMENT ON COLUMN consultations.status IS '처리 상태 (pending/contacted/completed/cancelled)';
COMMENT ON COLUMN consultations.created_at IS '생성 일시';

-- 3. RLS (Row Level Security) 활성화
-- =====================================================
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- 4. RLS 정책 설정
-- =====================================================

-- 정책 1: 모든 사용자가 INSERT 가능
-- 용도: 웹사이트 방문자가 상담 신청할 수 있도록 허용
CREATE POLICY "Anyone can insert consultations"
ON consultations
FOR INSERT
TO public
WITH CHECK (true);

-- 정책 2: 모든 사용자가 SELECT 가능 (선택사항)
-- 용도: 자신이 작성한 상담 내역 조회
-- 보안 강화 필요 시 이 정책을 삭제하거나 수정하세요
CREATE POLICY "Anyone can read consultations"
ON consultations
FOR SELECT
TO public
USING (true);

-- 정책 3: 인증된 사용자만 UPDATE 가능 (관리자용)
-- 용도: 관리자가 상태를 업데이트
-- 인증 시스템 구축 전까지는 주석 처리
/*
CREATE POLICY "Authenticated users can update consultations"
ON consultations
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
*/

-- 정책 4: 인증된 사용자만 DELETE 가능 (관리자용)
-- 용도: 관리자가 상담 내역 삭제
-- 인증 시스템 구축 전까지는 주석 처리
/*
CREATE POLICY "Authenticated users can delete consultations"
ON consultations
FOR DELETE
TO authenticated
USING (true);
*/

-- 5. 인덱스 생성 (성능 최적화)
-- =====================================================

-- 생성일시 내림차순 인덱스 (최신 순 조회용)
CREATE INDEX IF NOT EXISTS idx_consultations_created_at 
ON consultations(created_at DESC);

-- 상태별 조회 인덱스
CREATE INDEX IF NOT EXISTS idx_consultations_status 
ON consultations(status);

-- 이메일 조회 인덱스 (중복 체크 등)
CREATE INDEX IF NOT EXISTS idx_consultations_email 
ON consultations(email);

-- 복합 인덱스: 상태 + 생성일시
CREATE INDEX IF NOT EXISTS idx_consultations_status_created 
ON consultations(status, created_at DESC);

-- 6. 제약 조건 추가 (선택사항)
-- =====================================================

-- 이메일 형식 검증 (기본적인 형식만)
ALTER TABLE consultations 
ADD CONSTRAINT check_email_format 
CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- 전화번호 형식 검증 (한국 번호)
ALTER TABLE consultations 
ADD CONSTRAINT check_phone_format 
CHECK (phone ~ '^(01[016789]|02|0[3-9]\d{1})-?\d{3,4}-?\d{4}$');

-- status 값 제한
ALTER TABLE consultations 
ADD CONSTRAINT check_status_values 
CHECK (status IN ('pending', 'contacted', 'completed', 'cancelled'));

-- 문의 내용 최소 길이
ALTER TABLE consultations 
ADD CONSTRAINT check_message_length 
CHECK (length(message) >= 10);

-- 7. 테스트 데이터 삽입 (선택사항)
-- =====================================================
-- 개발 환경에서만 사용하세요. 프로덕션에서는 주석 처리!

/*
INSERT INTO consultations (company_name, contact_name, email, phone, message)
VALUES 
  ('테스트 주식회사', '홍길동', 'hong@test.com', '010-1234-5678', '테스트 문의입니다. 상담 신청 기능을 확인하고 있습니다.'),
  ('예시 기업', '김철수', 'kim@example.com', '010-9876-5432', 'AI 솔루션에 대해 상담받고 싶습니다. 연락 부탁드립니다.'),
  (NULL, '이영희', 'lee@sample.com', '02-1234-5678', '프로젝트 진행 관련 문의드립니다.');
*/

-- 8. 확인 쿼리
-- =====================================================
-- 설정이 잘 되었는지 확인

-- 테이블 구조 확인
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_name = 'consultations'
ORDER BY ordinal_position;

-- 인덱스 확인
SELECT 
  indexname, 
  indexdef
FROM pg_indexes
WHERE tablename = 'consultations';

-- RLS 정책 확인
SELECT 
  policyname,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'consultations';

-- 제약 조건 확인
SELECT
  conname AS constraint_name,
  contype AS constraint_type,
  pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid = 'consultations'::regclass;

-- =====================================================
-- 완료!
-- =====================================================
-- 
-- ✅ 설정이 완료되었습니다.
-- 
-- 다음 단계:
-- 1. Table Editor에서 consultations 테이블 확인
-- 2. 애플리케이션에서 테스트
-- 3. 문제 발생 시 위의 확인 쿼리로 설정 검증
-- 
-- =====================================================
