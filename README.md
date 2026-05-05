# AI 시대, 내 생각 지키는 법

> Digital Cognition Lab — 초·중·고 학생을 위한 비판적 사고 연구소

여러 LLM(Gemini, Claude, OpenAI)에게 분석을 부탁해 인지적 편향을 점검하고
소크라테스식 대화로 깊은 사유를 연습하는 인터랙티브 웹 앱.
어학 학습용 다국어 응답까지 지원합니다.

© 2026 AIX Co.,Ltd. All rights reserved.
문의: aixhubkorea@gmail.com

---

## 핵심 특징

- 🎓 **초·중·고 학생 친화적 UI**: 쉬운 용어, 단계별 학습 흐름
- 🤖 **멀티 LLM**: Google Gemini, Anthropic Claude, OpenAI GPT
- 🔑 **BYOK (Bring Your Own Key)**: 사용자가 자신의 API 키를 직접 입력 (서버 미저장)
- 🌍 **5개 언어 응답 옵션**: 자동/한국어/English/日本語/中文 (어학 학습 활용)
- 📊 **인터랙티브 시각화**: Chart.js 4가지 인포그래픽
- 🧠 **3가지 사고 모드**: 편향성 분석 / 내면의 대화 / AI 시대 적응 의견
- 📩 **이메일 상담**: aixhubkorea@gmail.com 워크숍 문의 통합

---

## 빠른 시작 (로컬 개발)

```bash
npm install
npm run dev
# http://localhost:3000
```

---

## API 키 발급 안내

앱 실행 후 UI에서 직접 입력합니다. **서버 환경변수 불필요.**

| Provider | 발급 페이지 | 비용 |
|----------|------------|------|
| Google Gemini | https://aistudio.google.com/apikey | 무료 티어 제공 (분당 5~15 요청) |
| Anthropic Claude | https://console.anthropic.com/settings/keys | 유료 ($5 크레딧 제공) |
| OpenAI GPT | https://platform.openai.com/api-keys | 유료 |

> 키는 브라우저 `localStorage`에만 저장됩니다.
> 학생 대상이라면 **Gemini 무료 티어**로 시작하는 것을 권장합니다.

---

## Vercel 배포 (가장 쉬운 방법)

### A. CLI로 배포 (1분)

```bash
# Vercel CLI 설치 (한 번만)
npm i -g vercel

# 로그인
vercel login

# 프로젝트 디렉토리에서 배포
cd digital-cognition-lab
vercel

# 첫 배포 시 질문에 답변:
# - Set up and deploy? Y
# - Which scope? (본인 계정 선택)
# - Link to existing project? N
# - Project name? digital-cognition-lab
# - In which directory is your code? ./ (그대로)
# - Want to override settings? N

# 프로덕션 배포
vercel --prod
```

배포 후 자동으로 `https://digital-cognition-lab.vercel.app` URL이 발급됩니다.

### B. GitHub 연동 (권장 — 자동 배포)

1. GitHub에 프로젝트 push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/digital-cognition-lab.git
   git push -u origin main
   ```

2. https://vercel.com/new 접속
3. **Import Git Repository** → 위 저장소 선택
4. **Framework Preset**: Next.js (자동 감지)
5. **Environment Variables**: 비워두기 (BYOK 모드)
6. **Deploy** 클릭

이후 GitHub `main` 브랜치에 push할 때마다 자동 배포됩니다.

### C. 배포 후 확인 사항

- ✅ 메인 페이지 로딩
- ✅ Provider 전환 (Gemini/Claude/OpenAI)
- ✅ API 키 입력 후 분석 동작
- ✅ "AI 시대 적응 의견" 버튼 동작
- ✅ 이메일 링크 (aixhubkorea@gmail.com)
- ✅ `/robots.txt` 접속 (SEO)

---

## 사용자 정의 도메인 설정

Vercel 대시보드 → Project → Settings → Domains
- 도메인 입력 (예: `cognition.aix.co.kr`)
- DNS A 레코드 또는 CNAME 등록 안내 따라 설정

---

## 프로젝트 구조

```
digital-cognition-lab/
├── app/
│   ├── page.tsx              # 메인 인포그래픽 페이지
│   ├── layout.tsx            # 루트 레이아웃 (메타데이터)
│   ├── globals.css           # Tailwind + 커스텀 스타일
│   ├── robots.ts             # SEO robots.txt 생성
│   └── api/chat/route.ts     # LLM 프록시 엔드포인트
├── components/
│   ├── AILab.tsx             # 비판적 사고 연구소 UI (메인)
│   ├── ProviderSelector.tsx  # LLM 선택 + API 키 입력
│   ├── Charts.tsx            # Chart.js 3개 (Bar/Radar/Line)
│   └── BiasFlow.tsx          # 알고리즘 다이어그램
├── lib/
│   ├── providers/
│   │   ├── types.ts          # Provider 메타데이터
│   │   └── index.ts          # Vercel AI SDK 통합 호출
│   └── prompts.ts            # 시스템 프롬프트 + 다국어 빌더
├── vercel.json               # Vercel 보안 헤더 + 함수 설정
├── next.config.mjs           # Next.js 설정 (보안 강화)
├── package.json
└── README.md
```

---

## 보안 모델 (옵션 B - BYOK)

```
[ 사용자 브라우저 ]
       │  POST /api/chat { provider, apiKey, prompt, systemPrompt }
       ▼
[ Next.js API 라우트 (Vercel Functions) ]
       │  (1) 요청 검증 (4000자 제한, provider 화이트리스트)
       │  (2) 해당 LLM Provider SDK 호출 (재시도 1회)
       │  (3) 응답 반환 후 메모리에서 즉시 폐기
       ▼
[ LLM API (Gemini/Claude/OpenAI) ]
```

### 적용된 보안 헤더 (vercel.json)
- `X-Content-Type-Options: nosniff` — MIME 스니핑 차단
- `X-Frame-Options: DENY` — 클릭재킹 방지
- `Referrer-Policy: strict-origin-when-cross-origin` — Referrer 정보 최소화
- `Permissions-Policy` — 카메라/마이크/위치 권한 차단
- `Cache-Control: no-store` (API 라우트만) — 응답 캐싱 차단

### 저장하지 않는 것
- API 키, 사용자 입력, LLM 응답 (서버 stateless)

### 클라이언트에만 저장
- API 키 (`localStorage`, Provider별 분리)

---

## LLM 모델 변경

`lib/providers/types.ts` 의 `modelId` 필드를 수정하세요.

```ts
gemini: { modelId: "gemini-2.5-flash-lite", ... }
claude: { modelId: "claude-sonnet-4-5", ... }
openai: { modelId: "gpt-4o", ... }
```

새 모델 출시 시 이 한 줄만 변경하면 됩니다.

---

## 새 LLM Provider 추가

1. `npm install @ai-sdk/{provider}` (예: `@ai-sdk/mistral`)
2. `lib/providers/types.ts` 의 `PROVIDERS` 객체에 추가
3. `lib/providers/index.ts` 의 `buildModel` switch 문 분기 추가
4. 빌드 검증: `npm run build`

---

## 응답 언어 추가

`lib/prompts.ts` 의 `LANGUAGES` 와 `LANG_DIRECTIVE` 에 항목 추가.

```ts
LANGUAGES: { ..., es: { label: "Español", short: "Español", flag: "🇪🇸" } }
LANG_DIRECTIVE: { ..., es: "[Output language rule] Respond ONLY in Spanish..." }
```

---

## 운영 체크리스트

배포 후 정기적으로 점검:

- [ ] LLM 모델 ID 최신성 (`lib/providers/types.ts`)
- [ ] 의존성 보안 (`npm audit`)
- [ ] Vercel 함수 로그 확인 (Vercel 대시보드)
- [ ] 사용자 피드백 (aixhubkorea@gmail.com)

---

## 라이선스 및 저작권

© 2026 AIX Co.,Ltd. All rights reserved.

본 프로젝트는 교육 및 비상업적 사용을 위해 공개됩니다.
상업적 사용 시 별도 협의 필요: **aixhubkorea@gmail.com**
