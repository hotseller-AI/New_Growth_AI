# 🏗️ 아키텍처 문서

이 문서는 프로젝트의 아키텍처와 설계 결정 사항을 설명합니다.

## 📐 전체 구조

```
┌─────────────────────────────────────────────────────────┐
│                    브라우저 (Client)                      │
│                                                          │
│  ┌──────────────────┐      ┌──────────────────┐        │
│  │  consultation/   │      │ ConsultationForm │        │
│  │     page.tsx     │─────▶│   Component      │        │
│  └──────────────────┘      └──────────────────┘        │
│                                     │                   │
│                                     │ fetch()           │
└─────────────────────────────────────┼───────────────────┘
                                      │
                                      ▼ HTTP POST
┌─────────────────────────────────────────────────────────┐
│                   Next.js Server                         │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  /api/consultations/route.ts                     │  │
│  │                                                   │  │
│  │  1. 요청 수신                                     │  │
│  │  2. Zod 스키마 검증 ◄─── validations.ts         │  │
│  │  3. 타입 변환       ◄─── database.types.ts      │  │
│  │  4. Supabase 호출  ◄─── supabase-server.ts      │  │
│  │  5. 응답 반환                                     │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                              │
└──────────────────────────┼──────────────────────────────┘
                           │
                           ▼ SQL INSERT
┌─────────────────────────────────────────────────────────┐
│                    Supabase (Backend)                    │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  PostgreSQL Database                             │  │
│  │                                                   │  │
│  │  consultations 테이블:                           │  │
│  │  ├─ RLS 정책으로 보안                            │  │
│  │  ├─ 인덱스로 성능 최적화                         │  │
│  │  └─ 제약 조건으로 데이터 무결성                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 🔒 타입 안전성 레이어

### 3단계 방어선

```
사용자 입력
    │
    ▼
┌─────────────────────────┐
│   1. TypeScript 타입     │  ← 컴파일 단계
│   (database.types.ts)   │    컬럼명 오타 차단
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│   2. Zod 런타임 검증     │  ← 런타임 단계
│   (validations.ts)      │    데이터 형식 검증
└─────────────────────────┘
    │
    ▼
┌─────────────────────────┐
│   3. Supabase 제약조건   │  ← 데이터베이스 단계
│   (SQL CHECK)           │    최종 데이터 무결성
└─────────────────────────┘
    │
    ▼
 데이터베이스 저장
```

## 📂 파일 역할 및 책임

### `/src/types/database.types.ts`
**역할**: Supabase 테이블 구조를 TypeScript 타입으로 정의

**책임**:
- Row, Insert, Update 타입 정의
- 컬럼명 자동완성 제공
- 컴파일 타임 타입 체크

**사용처**:
- Supabase 클라이언트 제네릭 타입
- API Route의 데이터 타입
- 컴포넌트의 props 타입

**예시**:
```typescript
const insertData: ConsultationInsert = {
  contact_name: '홍길동',  // ✅ 자동완성
  // name: '홍길동'        // ❌ 컴파일 에러
}
```

---

### `/src/lib/validations.ts`
**역할**: Zod 스키마로 런타임 데이터 검증

**책임**:
- 이메일/전화번호 형식 검증
- 필수 필드 확인
- 문자열 길이 제한
- 사용자 친화적 에러 메시지

**사용처**:
- API Route의 요청 데이터 검증
- 프론트엔드 폼 검증 (선택)

**검증 흐름**:
```typescript
요청 데이터
    ↓
validateConsultationData(data)
    ↓
성공: { success: true, data }
실패: { success: false, error }
```

---

### `/src/lib/supabase.ts` (클라이언트)
**역할**: 브라우저용 Supabase 클라이언트

**특징**:
- `NEXT_PUBLIC_` 환경 변수 사용 (클라이언트 번들 포함)
- 세션 유지 활성화
- 자동 토큰 갱신

**사용처**:
- React 컴포넌트
- 클라이언트 사이드 데이터 페칭

---

### `/src/lib/supabase-server.ts` (서버)
**역할**: 서버용 Supabase 클라이언트

**특징**:
- 세션 유지 비활성화 (서버는 stateless)
- Service Role Key 지원 (주석 처리됨)
- API Route 전용

**사용처**:
- Next.js API Routes
- Server Components

**왜 분리?**
- 명확한 용도 구분
- 향후 서버 전용 설정 추가 용이
- 보안 강화 (Service Role Key는 서버에만)

---

### `/src/app/api/consultations/route.ts`
**역할**: 상담 신청 API 엔드포인트

**처리 흐름**:
```
1. 요청 수신 (POST /api/consultations)
   ↓
2. JSON 파싱
   ↓
3. Zod 스키마 검증
   ↓ (실패 시 400 에러 반환)
4. ConsultationInsert 타입으로 변환
   ↓
5. Supabase INSERT
   ↓ (에러 발생 시 처리)
   ├─ 23505: Unique constraint → 409
   ├─ 42501: Permission denied → 403
   └─ 기타: 500
   ↓
6. 성공 응답 (201 Created)
```

**에러 핸들링**:
- JSON 파싱 에러 → 400
- Zod 검증 실패 → 400 + 상세 에러
- Supabase 에러 → 코드별 적절한 상태 코드
- 예외 발생 → 500

---

### `/src/components/ConsultationForm.tsx`
**역할**: 사용자 친화적인 상담 신청 폼

**기능**:
- 실시간 에러 표시
- 로딩 상태 관리
- 성공/실패 피드백
- 폼 초기화

**상태 관리**:
```typescript
- formData: 입력 데이터
- isSubmitting: 제출 중 여부
- errors: 필드별 에러 메시지
- successMessage: 성공 메시지
- apiError: API 에러 메시지
```

---

## 🔄 데이터 흐름

### 1. 상담 신청 (정상 흐름)

```
사용자 입력
    │
    ▼
폼 제출
    │
    ▼
POST /api/consultations
    │
    ├─ headers: { Content-Type: application/json }
    └─ body: { contact_name, email, phone, message, ... }
    │
    ▼
API Route: 요청 수신
    │
    ▼
Zod 검증 통과
    │
    ▼
ConsultationInsert 타입 변환
    │
    ▼
Supabase INSERT
    │
    ▼
201 Created
    │
    └─ { success: true, message, data }
    │
    ▼
폼: 성공 메시지 표시
    │
    ▼
폼 초기화
```

### 2. 상담 신청 (검증 실패)

```
사용자 입력 (잘못된 이메일)
    │
    ▼
POST /api/consultations
    │
    ▼
Zod 검증 실패
    │
    ├─ email: "올바른 이메일 형식이 아닙니다"
    └─ phone: "올바른 전화번호 형식이 아닙니다"
    │
    ▼
400 Bad Request
    │
    └─ { success: false, message, errors: {...} }
    │
    ▼
폼: 필드별 에러 메시지 표시
```

### 3. 상담 신청 (Supabase 에러)

```
POST /api/consultations
    │
    ▼
검증 통과
    │
    ▼
Supabase INSERT
    │
    ▼
RLS 정책 위반 (42501)
    │
    ▼
403 Forbidden
    │
    └─ { success: false, message: "권한이 없습니다..." }
    │
    ▼
폼: 에러 메시지 표시
```

---

## 🛡️ 보안 설계

### 1. RLS (Row Level Security)
```sql
-- 누구나 INSERT 가능 (상담 신청)
CREATE POLICY "Anyone can insert consultations"
ON consultations FOR INSERT TO public
WITH CHECK (true);

-- 읽기는 인증 필요 (관리자만)
-- 현재는 개발 편의를 위해 public 허용
```

### 2. 환경 변수 보호
```
.env.local → .gitignore 포함
NEXT_PUBLIC_ → 클라이언트 노출 가능
SUPABASE_SERVICE_ROLE_KEY → 서버 전용 (노출 금지)
```

### 3. API 보호
- CORS 설정 (Next.js 기본값 사용)
- Rate Limiting (향후 추가 권장)
- Input Sanitization (Zod로 처리)

---

## 🚀 성능 최적화

### 1. 데이터베이스 인덱스
```sql
-- 최신 순 조회
idx_consultations_created_at (created_at DESC)

-- 상태별 조회
idx_consultations_status (status)

-- 이메일 중복 체크
idx_consultations_email (email)

-- 복합 쿼리
idx_consultations_status_created (status, created_at DESC)
```

### 2. Next.js 최적화
- Static Generation (홈페이지)
- Dynamic Rendering (폼 페이지)
- API Routes (서버리스 함수)

### 3. Supabase Connection Pooling
- 자동 관리 (Supabase에서 처리)
- Connection reuse

---

## 🔧 확장 가능성

### 1. 관리자 대시보드 추가
```
/admin/consultations
├─ 목록 조회 (GET /api/consultations)
├─ 상태 변경 (PATCH /api/consultations/[id])
└─ 삭제 (DELETE /api/consultations/[id])
```

### 2. 이메일 알림
```typescript
// API Route에 추가
if (result.success) {
  await sendEmail({
    to: 'admin@example.com',
    subject: '새 상담 신청',
    body: `${data.contact_name}님이 상담을 신청했습니다.`,
  })
}
```

### 3. 파일 첨부
```typescript
// Supabase Storage 사용
const { data } = await supabase.storage
  .from('attachments')
  .upload(`${consultationId}/${fileName}`, file)
```

### 4. 실시간 알림
```typescript
// Supabase Realtime
supabase
  .channel('consultations')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'consultations' },
    (payload) => {
      console.log('새 상담 신청!', payload)
    }
  )
  .subscribe()
```

---

## 📊 모니터링 포인트

### 1. 애플리케이션 메트릭
- API 응답 시간
- 에러 발생률
- 폼 제출 성공률

### 2. 데이터베이스 메트릭
- 쿼리 실행 시간
- 인덱스 사용률
- 연결 풀 상태

### 3. 비즈니스 메트릭
- 일일 상담 신청 수
- 상태별 분포
- 응답 시간

---

## 🎓 설계 원칙

### 1. 타입 안전성 우선
- 모든 데이터에 명시적 타입
- Zod로 런타임 검증
- 컴파일 타임 에러 최대화

### 2. 관심사의 분리
- 타입: types/
- 검증: lib/validations.ts
- DB 접근: lib/supabase*.ts
- 비즈니스 로직: api/
- UI: components/

### 3. 명시적 에러 처리
- 모든 에러 케이스 처리
- 사용자 친화적 메시지
- 상세한 로깅

### 4. 확장 가능한 구조
- 새 필드 추가 용이
- 새 API 엔드포인트 추가 간단
- 새 기능 통합 쉬움

---

## 🔍 코드 리뷰 체크리스트

새 기능 추가 시 확인사항:

- [ ] TypeScript 타입 정의 추가/수정
- [ ] Zod 스키마 업데이트
- [ ] API 에러 핸들링 완료
- [ ] 린터 에러 없음
- [ ] 주석 및 문서 작성
- [ ] 테스트 (수동/자동)
- [ ] 보안 검토 (입력 검증, 권한 체크)

---

이 문서는 프로젝트 진화에 따라 업데이트됩니다.
