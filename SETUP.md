# 🚀 빠른 설치 가이드

이 문서는 프로젝트를 처음부터 설정하는 단계별 가이드입니다.

## ✅ 체크리스트

- [ ] Node.js 18+ 설치
- [ ] Supabase 계정 생성
- [ ] 프로젝트 클론 및 의존성 설치
- [ ] 환경 변수 설정
- [ ] Supabase 테이블 생성
- [ ] 개발 서버 실행
- [ ] 테스트

## 📋 단계별 가이드

### 1단계: 사전 요구사항 확인

#### Node.js 설치 확인
```bash
node --version  # v18.0.0 이상이어야 함
npm --version
```

Node.js가 없다면 [nodejs.org](https://nodejs.org)에서 다운로드

---

### 2단계: Supabase 프로젝트 생성

#### 2-1. Supabase 계정 생성
1. [supabase.com](https://supabase.com) 접속
2. "Start your project" 클릭
3. GitHub 또는 이메일로 가입

#### 2-2. 새 프로젝트 생성
1. Dashboard > "New Project" 클릭
2. 프로젝트 정보 입력:
   - Name: `new-growth-ai` (원하는 이름)
   - Database Password: 강력한 비밀번호 입력 (저장 필수!)
   - Region: `Northeast Asia (Seoul)` 또는 가까운 지역
3. "Create new project" 클릭
4. 2~3분 대기 (프로젝트 생성 중)

#### 2-3. API 키 복사
1. Settings (왼쪽 메뉴) > API 클릭
2. 다음 정보 복사해두기:
   - `Project URL`: `https://xxxxx.supabase.co`
   - `anon` `public` key: `eyJhbGc...` (긴 문자열)

---

### 3단계: 프로젝트 설정

#### 3-1. 의존성 설치
```bash
npm install
```

#### 3-2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일 생성:

```env
NEXT_PUBLIC_SUPABASE_URL=여기에_Project_URL_붙여넣기
NEXT_PUBLIC_SUPABASE_ANON_KEY=여기에_anon_key_붙여넣기
```

**예시:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTg1MzQxMjMsImV4cCI6MjAxNDExMDEyM30.abcdefghijklmnopqrstuvwxyz
```

⚠️ **주의**: 
- `=` 기호 앞뒤에 공백 없이 붙여넣기
- 따옴표 사용하지 않기
- 실제 값으로 교체하기

---

### 4단계: Supabase 테이블 생성

#### 4-1. SQL Editor 열기
1. Supabase Dashboard로 돌아가기
2. 왼쪽 메뉴에서 "SQL Editor" 클릭
3. "+ New query" 클릭

#### 4-2. SQL 쿼리 실행

아래 전체 코드를 복사해서 붙여넣고 "Run" 클릭:

```sql
-- consultations 테이블 생성
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS (Row Level Security) 활성화
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- INSERT 권한: 모든 사용자가 상담 신청 가능
CREATE POLICY "Anyone can insert consultations"
ON consultations
FOR INSERT
TO public
WITH CHECK (true);

-- SELECT 권한: 모든 사용자가 조회 가능 (필요시)
CREATE POLICY "Anyone can read consultations"
ON consultations
FOR SELECT
TO public
USING (true);

-- 인덱스 생성 (성능 최적화)
CREATE INDEX idx_consultations_created_at ON consultations(created_at DESC);
CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_email ON consultations(email);
```

#### 4-3. 테이블 확인
1. 왼쪽 메뉴에서 "Table Editor" 클릭
2. `consultations` 테이블이 보이면 성공! ✅

---

### 5단계: 개발 서버 실행

```bash
npm run dev
```

성공 메시지:
```
- Local:        http://localhost:3000
- Ready in 2.3s
```

---

### 6단계: 테스트

#### 6-1. 웹 브라우저 테스트
1. [http://localhost:3000](http://localhost:3000) 접속
2. "상담 신청하기" 버튼 클릭
3. 폼 작성:
   - 담당자명: `테스트`
   - 이메일: `test@example.com`
   - 전화번호: `010-1234-5678`
   - 문의 내용: `테스트 문의입니다`
4. "상담 신청하기" 버튼 클릭
5. "✅ 상담 신청이 성공적으로 등록되었습니다" 메시지 확인

#### 6-2. Supabase에서 데이터 확인
1. Supabase Dashboard > Table Editor > consultations
2. 방금 입력한 데이터가 보이면 성공! 🎉

#### 6-3. API 직접 테스트 (선택)

터미널에서:
```bash
curl -X POST http://localhost:3000/api/consultations \
  -H "Content-Type: application/json" \
  -d '{
    "contact_name": "홍길동",
    "email": "hong@example.com",
    "phone": "010-9876-5432",
    "company_name": "테스트 회사",
    "message": "API 테스트입니다"
  }'
```

---

## 🎉 완료!

모든 단계가 성공했다면 프로젝트가 정상 작동합니다.

## 🐛 문제 발생 시

### 환경 변수 에러
```
❌ NEXT_PUBLIC_SUPABASE_URL 환경 변수가 설정되지 않았습니다
```
**해결:**
1. `.env.local` 파일이 프로젝트 루트에 있는지 확인
2. 파일 이름이 정확한지 확인 (`.env.local`, `.env` 아님)
3. 개발 서버 재시작: `Ctrl+C` 후 `npm run dev`

### Supabase 연결 실패
```
❌ Supabase 연결 실패
```
**해결:**
1. `.env.local`의 URL과 Key가 정확한지 확인
2. Supabase Dashboard > Settings > API에서 다시 복사
3. URL 끝에 `/` 없는지 확인

### 테이블에 데이터가 안 들어감
```
❌ 권한이 없습니다
```
**해결:**
1. SQL Editor에서 RLS 정책 쿼리 다시 실행
2. Table Editor > consultations > RLS 정책 확인
3. "INSERT" 정책이 활성화되어 있는지 확인

### 포트 이미 사용 중
```
Error: Port 3000 is already in use
```
**해결:**
```bash
# 다른 포트로 실행
PORT=3001 npm run dev
```

### 의존성 설치 실패
```
npm ERR! ...
```
**해결:**
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 추가 도움

문제가 계속되면:
1. 에러 메시지 전체 복사
2. 어떤 단계에서 실패했는지 확인
3. GitHub Issues에 질문 남기기

---

## 🎓 다음 단계

프로젝트가 작동한다면:

1. **코드 살펴보기**
   - `src/types/database.types.ts` - 타입 정의
   - `src/lib/validations.ts` - 검증 규칙
   - `src/app/api/consultations/route.ts` - API 로직

2. **커스터마이징**
   - 필드 추가/제거
   - 검증 규칙 수정
   - 디자인 변경

3. **배포**
   - Vercel에 배포
   - 환경 변수 설정
   - 도메인 연결

행운을 빕니다! 🚀
