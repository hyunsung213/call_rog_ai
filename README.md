<!-- portfolio:features:start -->
## 도담 — 통화를 기록하는 AI 마음 일기

> 멀리 사는 가족·연인과의 통화 내용을 AI가 요약해 통화 일기·대화 온도·피드백·선물 추천으로 보여 주는 서비스의 화면 MVP임

멀리 떨어져 사는 부모-자녀, 연인이 통화로 나눈 감정과 약속이 쉽게 잊힌다는 문제를 다룬 아이디어톤 작품이다. 통화 기록을 올리면 AI가 통화 일기와 발화자별 요약, 대화의 따뜻함을 나타내는 온도, 통화 피드백, 대화 속 약속에 맞춘 선물 추천을 보여 주는 흐름을 Next.js 화면으로 구현했다. AI 분석과 통화 기능은 연결하지 않았고, 결과 화면은 설날 통화 예시 같은 목업 데이터로 채웠다. 화면 로고 이름은 '마음통화'다.

- **기간:** 2026.07.03 – 2026.07.04
- **형태:** 팀 프로젝트 · 학교활동
- **내 역할:** 프론트엔드 저장소 커밋 전부(17/17)
- **진행 상태:** 목업 위주
- **저장소:** [call_rog_ai](https://github.com/hyunsung213/call_rog_ai) (프론트엔드)
- **이 저장소:** 프론트엔드

### 주요 기능

#### 통화 기록 입력

- **대화 파일 업로드** — 통화 내용을 TXT 파일로 올리거나 직접 붙여 넣는다. 파일은 브라우저에서 읽고 '이름:'으로 시작하는 줄에서 발화자를 뽑아 미리보기로 보여 준다.
- **상대·날짜 지정** — 누구와의 대화인지(엄마·아버지·연인·새 연락처)와 대화 날짜를 고른 뒤 'AI 분석 시작하기'를 누른다.
- **분석 진행 화면** — '대화 속 중요한 마음을 정리하고 있어요' 로딩 화면을 잠시 보여 준 뒤 결과 화면으로 넘어간다. 실제 AI 호출은 없고 정해진 시간 뒤 목업 결과로 이동한다.

#### 통화 분석 결과(목업)

- **통화 일기** — 통화의 핵심 키워드(설날·무릎 통증·선물 약속·본가 방문)를 태그로 보여 주고, 나와 상대 각각이 한 말을 발화자별로 요약한다.
- **AI 통화 피드백** — 대화의 분위기를 평가하고, 잊지 말아야 할 약속과 다음에 먼저 건넬 안부 문장을 제안한다.
- **AI 선물 추천** — 대화 중 약속한 선물(무릎 온열 찜질기, 겨울용 실내화)을 추천 이유와 함께 카드로 보여 준다.

#### 관계 기록

- **연락처 홈** — 가족·친구·연인 연락처를 검색창과 함께 보여 주고, 항목을 펼치면 '통화하기'·'상세 보기' 버튼이 나온다. 새 대화 기록 추가 버튼(FAB)이 있다.
- **대화 온도 그래프** — 연락처 상세에서 대화 횟수와 평균 온도를 보여 주고, 날짜별 통화 온도 변화를 Recharts 꺾은선 그래프로 그린다.
- **AI 관계 피드백** — 최근 대화에 자주 나온 주제(#건강 #병원 #식사)와 관계에 대한 조언, '챙겨야 할 일' 목록을 연락처별로 보여 준다.
- **통화 기록 달력** — 월 단위 달력에 통화한 날을 상대별 색과 감정 아이콘으로 표시하고, 날짜를 누르면 그날 통화 요약을 보여 준다.

#### 앱 화면 구성

- **모바일 앱 프레임** — 웹 화면을 휴대폰 프레임 안에 넣고, 2초 스플래시 뒤 홈으로 이동하며 하단 내비게이션으로 홈·달력·설정을 오간다.
- **설정 화면** — 프로필과 알림·일반 설정, 결제 및 구독, 고객 센터, 로그아웃 메뉴를 배치한 화면이다(동작은 연결되지 않음).

### 구조

- 프론트엔드: Next.js 16(App Router) + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui + Framer Motion — 모바일 프레임 형태의 화면 MVP
- 데이터: 백엔드 없음. 연락처·통화 기록·분석 결과를 프론트엔드 목업 데이터로 채움
- 차트: Recharts — 연락처별 대화 온도 변화 그래프

### 기술 스택

`Next.js` · `React` · `TypeScript` · `Tailwind CSS` · `shadcn/ui` · `Framer Motion` · `Recharts`

<!-- portfolio:features:end -->

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
