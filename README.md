# 도담 (마음통화)

> 멀리 사는 가족·연인과의 통화를 AI가 요약해 통화 일기, 대화 온도, 관계 피드백, 선물 추천으로 정리해 주는 서비스의 Next.js 화면 프로토타입(UI MVP)입니다.

- **라이브 데모**: [https://call-rog-ai.vercel.app/](https://call-rog-ai.vercel.app/)

## 한눈에 보기

- **해결하려는 문제**: 멀리 떨어져 사는 가족이나 연인과 통화하며 나눈 감정, 건강 안부, 작은 약속들은 시간이 지나면 쉽게 잊힙니다. 통화 기록을 한눈에 돌아보고 다음 연락과 선물을 자연스럽게 챙길 수 있는 모바일 경험을 설계했습니다.
- **구현 성격**: 프론트엔드 UI 중심의 프로토타입(MVP)입니다. 백엔드 서버와 실제 AI 분석·통화 API는 연동되어 있지 않으며, 화면 흐름과 인터랙션을 검증하기 위해 `src/lib/mockData.ts`의 목업 데이터를 사용합니다. (앱 내 로고 표기는 **마음통화**입니다.)
- **레이아웃 특징**: 데스크톱 브라우저에서는 `PhoneFrame`(`400×844px`) 모바일 프레임 안에 앱을 렌더링하고, 모바일 화면에서는 전체 뷰포트에 맞춰 표시합니다.

## 화면 및 라우트 구성

실제 인터랙션이 동작하는 영역과 시나리오 시연용 정적 목업 영역을 구분해 정리했습니다.

| 경로 | 화면 | 구현 상태 및 동작 범위 |
| --- | --- | --- |
| `/` | 스플래시 | 로고 페이드인 애니메이션 후 2초 뒤 `/home`으로 자동 이동 |
| `/home` | 연락처 홈 | 목업 연락처 4명 표시, 항목 클릭 시 아코디언 확장(`통화하기` 데모 알림 · `상세 보기` → `/contacts/[id]` 이동). 검색창은 정적 UI |
| `/calendar` | 통화 기록 달력 | 2026년 2월 달력에 통화 기록(14·15·17·22일) 상대별 색상 배지 표시, 하단 2월 17일 카드 클릭 시 분석 결과(`/conversations/result-mock-id`)로 이동. 월 이동·날짜 선택은 정적 목업 |
| `/contacts/[id]` | 연락처 상세 | URL `id` 기준 목업 프로필·색상 테마 반영, 미니 달력 기록일(3·10·17일) 클릭 시 통화 요약 전환, Recharts 대화 온도 꺾은선 그래프·호버 툴팁 인터랙션 제공. 관계 피드백·챙겨야 할 일은 정적 목업 |
| `/conversations/new` | 새 대화 기록 추가 | 직접 URL로 접근 가능한 3단계 입력 플로우(`upload` → `preview` → `analyzing`). 브라우저 `FileReader`로 `.txt` 파일을 읽어 `이름:` 패턴의 발화자를 추출하거나 텍스트를 직접 입력한 뒤, 상대·날짜를 선택하면 3초 로딩 화면 후 목업 결과 페이지로 이동(실제 AI API 호출 없음) |
| `/conversations/result-mock-id` | AI 통화 분석 결과 | 설날 어머니 통화 시나리오 기반 정적 목업 — 핵심 키워드 태그, 통화 일기, 발화자별 말풍선 요약, AI 통화 피드백 및 다음 대화 추천, AI 선물 추천 카드 |
| `/settings` | 설정 | 프로필 카드 및 알림·일반 설정·결제 및 구독·고객 센터·로그아웃 메뉴 배치(정적 목업) |

## 디렉터리 구조

```text
.
├── public/
│   ├── logo.png                                    # 앱 로고 ('마음통화')
│   └── avatars/                                    # 연락처 및 사용자 목업 아바타 이미지 5종
└── src/
    ├── app/
    │   ├── layout.tsx                              # 루트 레이아웃 (Geist 폰트, AppShell)
    │   ├── globals.css                             # Tailwind CSS 4 및 테마 변수, Recharts 포커스 정리
    │   ├── page.tsx                                # 스플래시 화면 (/)
    │   ├── home/page.tsx                           # 연락처 홈 (/home)
    │   ├── calendar/page.tsx                       # 통화 기록 달력 (/calendar)
    │   ├── contacts/[id]/page.tsx                  # 연락처 상세 및 대화 온도 그래프 (/contacts/[id])
    │   ├── conversations/
    │   │   ├── new/page.tsx                        # 대화 TXT 업로드·미리보기·분석 대기 (/conversations/new)
    │   │   └── result-mock-id/page.tsx             # AI 통화 분석 결과 목업 (/conversations/result-mock-id)
    │   └── settings/page.tsx                       # 설정 화면 (/settings)
    ├── components/
    │   └── layout/
    │       ├── AppShell.tsx                        # 반응형 배경 래퍼
    │       ├── PhoneFrame.tsx                      # 데스크톱 모바일 기기 프레임
    │       ├── AppHeader.tsx                       # 공용 상단 로고 헤더 (선택적 뒤로가기 지원)
    │       └── BottomNav.tsx                       # 공용 하단 3탭 내비게이션 (달력 · 홈 · 설정)
    └── lib/
        ├── mockData.ts                             # 연락처 4명 및 달력 통화 기록 목업 데이터
        └── theme.ts                                # 대화 온도 색상 보간 및 연락처별 배지·강조 테마
```

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | Next.js 16 (App Router), React 19 |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS 4 |
| 애니메이션 · 아이콘 | Framer Motion, Lucide React |
| 데이터 시각화 | Recharts (`LineChart`, `ResponsiveContainer`, 커스텀 도트·툴팁) |

## 실행 방법

별도의 백엔드 서버나 `.env` 환경변수 설정 없이 바로 로컬에서 실행할 수 있습니다.

```bash
npm install
npm run dev
```

실행 후 브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 스플래시 화면을 거쳐 홈 화면으로 이동합니다.

```bash
npm run build   # 프로덕션 빌드
npm run start   # 프로덕션 서버 실행
npm run lint    # ESLint 검사
```
