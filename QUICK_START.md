# 🚀 빠른 시작 가이드

## ✅ 완료된 단계

- [x] 프로젝트 파일 생성
- [x] 환경 변수 설정 (.env.local)
- [x] 의존성 설치 (npm install)
- [x] 보안 업데이트 완료

## 📋 다음 단계

### 1️⃣ Supabase 테이블 생성 (중요! ⚠️)

1. **Supabase 대시보드 열기**
   - https://app.supabase.com 접속
   - 프로젝트 선택 (qyeerzujcqupdyofqpxp)

2. **SQL Editor 열기**
   - 왼쪽 메뉴에서 "SQL Editor" 클릭
   - "+ New query" 버튼 클릭

3. **SQL 실행**
   - 아래 SQL 전체를 복사해서 붙여넣기
   - "Run" 버튼 클릭 (또는 Ctrl+Enter)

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

-- RLS 활성화
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- INSERT 권한 (모든 사용자가 상담 신청 가능)
CREATE POLICY "Anyone can insert consultations"
ON consultations FOR INSERT TO public WITH CHECK (true);

-- SELECT 권한 (조회 가능)
CREATE POLICY "Anyone can read consultations"
ON consultations FOR SELECT TO public USING (true);

-- 인덱스 생성 (성능 최적화)
CREATE INDEX idx_consultations_created_at ON consultations(created_at DESC);
CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_email ON consultations(email);
```

4. **테이블 확인**
   - 왼쪽 메뉴 "Table Editor" 클릭
   - `consultations` 테이블이 보이면 성공! ✅

---

### 2️⃣ 개발 서버 실행

터미널에서 실행:

```bash
npm run dev
```

성공 메시지가 나타나면:
```
- Local:        http://localhost:3000
- Ready in X.Xs
```

---

### 3️⃣ 브라우저에서 테스트

1. **http://localhost:3000** 접속
2. "상담 신청하기" 버튼 클릭
3. 폼 작성:
   ```
   담당자명: 테스트
   이메일: test@example.com
   전화번호: 010-1234-5678
   문의 내용: 테스트 문의입니다
   ```
4. "상담 신청하기" 버튼 클릭
5. "✅ 상담 신청이 성공적으로 등록되었습니다" 메시지 확인

---

### 4️⃣ Supabase에서 데이터 확인

1. Supabase Dashboard > Table Editor > consultations
2. 방금 입력한 데이터가 보이면 완료! 🎉

---

## 🐛 문제 발생 시

### "테이블이 존재하지 않습니다" 에러
→ SQL을 다시 실행하세요 (위의 1번 단계)

### "권한이 없습니다" 에러
→ RLS 정책 SQL을 다시 실행하세요

### 포트 3000이 사용 중
```bash
PORT=3001 npm run dev
```

---

## 📞 도움말

더 자세한 내용은:
- **README.md**: 전체 기능 설명
- **SETUP.md**: 상세한 설치 가이드
- **ARCHITECTURE.md**: 코드 구조 설명

---

## 🎓 완료 후 해볼 것

1. **폼 커스터마이징**
   - `src/components/ConsultationForm.tsx` 수정
   - 필드 추가/제거

2. **API 테스트**
   - `curl` 또는 Postman으로 API 직접 호출
   - `/api/consultations` GET/POST 테스트

3. **타입 안전성 체험**
   - `src/types/database.types.ts`에서 필드명 바꿔보기
   - IDE 자동완성 확인

---

**현재 상태**: ✅ 의존성 설치 완료, 환경 변수 설정 완료
**다음 단계**: ⚠️ Supabase 테이블 생성 필요

행운을 빕니다! 🚀
