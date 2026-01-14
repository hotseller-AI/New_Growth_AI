# New Growth AI - 상담 신청 시스템

타입 안전한 Supabase 기반 상담 신청 시스템입니다.

## 🎯 주요 특징

### ✅ 완벽한 타입 안전성
- **TypeScript 타입 정의**: consultations 테이블의 Row, Insert, Update 타입 완전 지원
- **컬럼명 자동완성**: IDE에서 테이블 컬럼명 자동완성으로 오타 방지
- **컴파일 단계 에러 체크**: 잘못된 컬럼명이나 타입 사용 시 빌드 실패

### ✅ 런타임 검증
- **Zod 스키마**: 런타임에서 데이터 유효성 검증
- **이메일 형식 검증**: 올바른 이메일 형식만 허용
- **전화번호 형식 검증**: 한국 전화번호 형식 (010-1234-5678)
- **필수 필드 체크**: 필수 입력값 누락 방지
- **길이 제한**: 각 필드의 최소/최대 길이 검증

### ✅ 프로덕션 수준 에러 핸들링
- **상세한 에러 메시지**: 사용자 친화적인 에러 메시지 제공
- **Supabase 에러 처리**: Unique constraint, Permission denied 등 상세 처리
- **네트워크 에러 대응**: 통신 실패 시 적절한 피드백

### ✅ 개발자 경험(DX)
- **명확한 코드 구조**: 역할별 파일 분리
- **상세한 주석**: 모든 주요 함수와 타입에 설명 추가
- **환경 변수 검증**: 누락된 환경 변수 즉시 감지

## 📁 프로젝트 구조

```
New_Growth_AI/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── api/
│   │   │   └── consultations/
│   │   │       └── route.ts          # ⭐ API 엔드포인트 (핵심)
│   │   ├── consultation/
│   │   │   └── page.tsx              # 상담 신청 페이지
│   │   ├── layout.tsx                # 루트 레이아웃
│   │   ├── page.tsx                  # 홈페이지
│   │   └── globals.css               # 전역 스타일
│   │
│   ├── components/
│   │   └── ConsultationForm.tsx     # ⭐ 상담 폼 컴포넌트
│   │
│   ├── lib/
│   │   ├── supabase.ts              # 클라이언트용 Supabase
│   │   ├── supabase-server.ts       # 서버용 Supabase
│   │   └── validations.ts           # ⭐ Zod 검증 스키마
│   │
│   └── types/
│       └── database.types.ts        # ⭐ Supabase 타입 정의
│
├── .env.local                        # 환경 변수 (생성 필요)
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 Supabase 정보를 입력하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Supabase 정보 확인 방법:**
1. [Supabase Dashboard](https://app.supabase.com) 접속
2. 프로젝트 선택
3. Settings > API 메뉴
4. `Project URL`과 `anon` `public` key 복사

### 3. Supabase 테이블 생성

Supabase SQL Editor에서 아래 쿼리를 실행하세요:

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

-- RLS (Row Level Security) 정책 설정
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 INSERT 가능하도록 설정
CREATE POLICY "Anyone can insert consultations"
ON consultations
FOR INSERT
TO public
WITH CHECK (true);

-- 읽기 권한 (필요시)
CREATE POLICY "Anyone can read consultations"
ON consultations
FOR SELECT
TO public
USING (true);
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 📝 사용 방법

### 1. 웹 인터페이스

1. `http://localhost:3000` 접속
2. "상담 신청하기" 버튼 클릭
3. 폼 작성 후 제출

### 2. API 직접 호출

```javascript
const response = await fetch('/api/consultations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contact_name: '홍길동',
    email: 'hong@example.com',
    phone: '010-1234-5678',
    company_name: '주식회사 예시', // 선택
    message: '상담 문의드립니다',
  }),
})

const result = await response.json()
console.log(result)
```

**성공 응답:**
```json
{
  "success": true,
  "message": "상담 신청이 성공적으로 등록되었습니다",
  "data": {
    "id": "uuid...",
    "contact_name": "홍길동",
    "email": "hong@example.com",
    "phone": "010-1234-5678",
    "company_name": "주식회사 예시",
    "message": "상담 문의드립니다",
    "status": "pending",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

**실패 응답 (검증 에러):**
```json
{
  "success": false,
  "message": "입력 데이터가 올바르지 않습니다",
  "errors": {
    "email": ["올바른 이메일 형식이 아닙니다"],
    "phone": ["올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)"]
  }
}
```

## 🛡️ 타입 안전성 보장 방법

### 1. 데이터베이스 타입 정의

```typescript
// src/types/database.types.ts
export interface Database {
  public: {
    Tables: {
      consultations: {
        Row: { /* 읽기 타입 */ }
        Insert: { /* 쓰기 타입 */ }
        Update: { /* 수정 타입 */ }
      }
    }
  }
}
```

### 2. Supabase 클라이언트에 타입 적용

```typescript
// src/lib/supabase-server.ts
export const supabaseServer = createClient<Database>(url, key)
```

### 3. API에서 타입 사용

```typescript
// src/app/api/consultations/route.ts
const insertData: ConsultationInsert = {
  contact_name: '홍길동',
  // ❌ name: '홍길동'  // 컴파일 에러! (잘못된 컬럼명)
  // ❌ email: 123      // 컴파일 에러! (잘못된 타입)
}
```

### 4. Zod로 런타임 검증

```typescript
// src/lib/validations.ts
export const consultationSchema = z.object({
  email: z.string().email('올바른 이메일 형식이 아닙니다'),
  phone: z.string().regex(PHONE_REGEX, '올바른 전화번호 형식이 아닙니다'),
  // ...
})
```

## 🔧 커스터마이징

### 테이블 구조 변경 시

1. Supabase에서 테이블 수정
2. `src/types/database.types.ts` 업데이트
3. `src/lib/validations.ts` Zod 스키마 수정
4. API 및 컴포넌트 수정 (TypeScript가 에러 위치 알려줌)

### 검증 규칙 추가

```typescript
// src/lib/validations.ts
export const consultationSchema = z.object({
  // 기존 필드...
  
  // 새 필드 추가
  website: z.string().url('올바른 URL 형식이 아닙니다').optional(),
  budget: z.number().min(0, '예산은 0 이상이어야 합니다').optional(),
})
```

## 📚 주요 라이브러리

- **Next.js 14**: React 프레임워크 (App Router)
- **TypeScript**: 타입 안전성
- **Supabase**: PostgreSQL 백엔드
- **Zod**: 런타임 검증
- **Tailwind CSS**: 스타일링

## 🐛 문제 해결

### 환경 변수 에러
```
❌ NEXT_PUBLIC_SUPABASE_URL 환경 변수가 설정되지 않았습니다
```
→ `.env.local` 파일 생성 및 Supabase 정보 입력

### Supabase 연결 실패
```
❌ Supabase 연결 실패
```
→ Supabase Dashboard에서 Project URL과 API Key 확인

### RLS 정책 에러
```
❌ 권한이 없습니다. Supabase RLS 정책을 확인해주세요
```
→ SQL Editor에서 위의 RLS 정책 쿼리 실행

### 타입 에러
```
Type 'X' is not assignable to type 'Y'
```
→ `database.types.ts`의 타입 정의가 실제 테이블 구조와 일치하는지 확인

## 📄 라이선스

MIT

## 👨‍💻 개발자

New Growth AI Team

---

**💡 Gemini Pro 가이드 대비 개선 사항:**

| 항목 | Gemini Pro | 현재 구현 |
|------|-----------|---------|
| 타입 정의 | Row, Insert만 | ✅ Row, Insert, Update 전체 |
| 런타임 검증 | ❌ 없음 | ✅ Zod 스키마 |
| API Route | ❌ 없음 | ✅ 완전 구현 |
| 에러 핸들링 | ❌ 기본만 | ✅ 상세 처리 |
| 폼 컴포넌트 | ❌ 없음 | ✅ 완전한 예시 |
| 서버 클라이언트 | ❌ 하나만 | ✅ 클라이언트/서버 분리 |
| 문서화 | ❌ 부족 | ✅ 상세한 README + 주석 |
