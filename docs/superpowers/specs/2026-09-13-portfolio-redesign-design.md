# 포트폴리오 리디자인 설계 — "특집 기사판 (Editorial, turned down)"

작성 2026-09-13 · 대상 `artifacts/portfolio` (mintai09.github.io) · 상태: 소유자 승인(질문 6건 답변 완료)

## 1. 목표

현재 브루탈리스트 사이트의 뼈대(미색 바탕, 직각 모서리, 번호 매긴 섹션, 영문 워드마크의 Bricolage Grotesque, 프로젝트 모티프 SVG, 카피 전문, 모든 링크)는 유지하고, "역동적"으로 읽히는 요소(8px 검정 선, 오프셋 슬랩, 풀블리드 색면, whileInView 애니메이션 43개, hover 이동·색 반전)를 제거한다. 콘텐츠는 한 줄도 잃지 않으며, 수상 3건을 추가하고, 확인된 오기를 정정하고, 한국어/영어 전환 토글을 제공한다.

## 2. 범위

포함
- `artifacts/portfolio` 재스타일 + 데이터 분리 + i18n. 스택(Vite 7, React 19, TypeScript, Tailwind v4, shadcn/ui, wouter)은 그대로.
- 6개 섹션 셸: 표제(히어로+수치+키워드) / 01 연구 철학 / 02 이력(+국가과제) / 03 대표 작업(6건 + 라이브 데모) / 04 논문 / 05 수상과 기록 / 06 연락.
- 수상 6건 데이터화(기존 3 + 신규 3), 기록 1건, 국내 논문 12편 전부 링크.
- KO/EN 토글(헤더), 선택은 localStorage에 저장, `<html lang>` 동기화.

제외
- 채팅(Ask) 섹션 — 소유자 결정으로 삭제(외부 LLM 서버 의존).
- 다크모드 토글 — `.dark` 토큰 블록은 남기되 UI 없음.
- 옛 영문 사이트(`/portfolio`) 링크 — 넣지 않음(EN 토글이 대체).
- 학력 행 — 소유자 미답, 기본값대로 넣지 않음.

## 3. 소유자 확정 사실 (2026-09-13)

| 항목 | 확정 |
|---|---|
| 2024 새싹(SeSAC) 해커톤 | 최우수상 (서울시장상). 라이브 카드의 "우수상"은 오기 |
| AI 임팩트 프로젝트 해커톤 | 루트임팩트 주최, 2026.07, 3위, 팀 '그린 캠퍼스', 산출물 웹 '캠퍼스루프' https://campusloop.replit.app/ |
| 제4회 2026 블레이버스 MVP 개발 해커톤 | 최우수상, 팀 '무궁화' |
| 2026 LH COMPAS 국토도시 데이터 분석 공모전 | 우수상 (LH사장상), 프로젝트 '더위회피소' — 그늘 경로·더위회피 보행 동선 설계 + 웹 구현 |
| KCC 2024 논문상 | "우수발표논문상"으로 정정 |
| 국가과제 1번 | "KCI급 논문 1편 제1저자 게재" → "KCI 논문 1편 공동저자 게재" |
| 코끼리공장 ESG 대시보드 | 대표 작업 6번째 항목(ESG)으로 추가, 링크 https://mintai09.github.io/elephant-factory-dashboard-renew/ |
| 채팅 섹션 | 삭제 |
| 언어 | KO/EN 토글 필요 |
| 로드 애니메이션 | 유지(히어로 1회) |
| 전화번호 | 유지(푸터) |

기타 정정(검증 완료): SeSAC 표기 통일, 태양광 대회 정식명 "2022 POSTECH X DERShare OIBC 태양광 발전량 예측 경진대회" 우수상, 고지혈증 논문(2021) venue "한국통신학회 학술대회", og:url/og:image를 mintai09.github.io로.

## 4. 디자인 시스템 (최종 토큰)

| 토큰 | 값 |
|---|---|
| `--background` | `40 20% 96%` (#F5F4F0) 유지 |
| `--foreground` | `240 10% 10%` (#17171A) 유지 |
| `--muted` / `--muted-foreground` | `40 15% 91%` (#ECEAE3) / `240 5% 38%` (#5C5C66) |
| `--border`, `--input`, `--card-border`, `--popover-border` | `40 8% 84%` (#DAD8D1) |
| `--primary`, `--ring` | `226 75% 48%` (#1F4BD8); dark `226 85% 72%` |
| `--accent`, `--secondary` (+foreground) | 중립: `40 15% 91%` / `240 10% 10%` — 주황 #FF3300 전면 삭제 |
| `--destructive` | 값 유지, 장식 용도 금지 |
| `--radius` | `0rem` 유지. shadcn Button/Badge 사용 시 `rounded-none` |
| 서체 | 본문 `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif` (jsDelivr v1.3.9 dynamic subset @import). 디스플레이 `'Bricolage Grotesque'` 500–600, **라틴 4곳만**(워드마크, 히어로 "Mintai Kim", 수치 4개, 푸터 한 줄). 모노 `'IBM Plex Mono', 'Pretendard Variable', ui-monospace, monospace` 400/500 |
| 본문 | 16px(md 17px), 행간 1.7, 자간 0, `word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty`; `h1,h2,h3,blockquote { text-wrap: balance }` |
| 타입 스케일 | h1 `clamp(2.5rem, 5.5vw, 4.5rem)` 700 −0.03em · h2 1.75→2rem 700 −0.02em · h3 1.125→1.25rem 600 · 본문 1→1.0625rem · 메타 .75rem 모노(칩 .6875rem) · 수치 Bricolage 600 2.5→3rem tabular-nums |
| 금지 | `font-black`, 한글 `uppercase`, 한글 음수 자간(1.75rem 미만), `text-[Nvw]`(h1 clamp 제외), `border-4/8`, `divide-y-2/4`, box-shadow, translate 슬랩, 색 반전 hover |
| 선 | 1px `border-border` 전부. 2px `border-foreground`는 히어로 하단·푸터 상단 두 곳 + 인용문 좌측선 |
| 폭 | 컨테이너 `max-w-6xl`(72rem) `px-6 md:px-10`. 섹션 01–05 `grid lg:grid-cols-[13rem_1fr] gap-x-12`, 라벨 열 `lg:sticky lg:top-24 lg:self-start`. 산문 `max-w-[44rem]` |
| 간격 | 섹션 `py-16 md:py-24` + `border-b border-border`. 행 `py-4 md:py-5`, 프로젝트 스프레드 `py-10`. 히어로 `pt-28 md:pt-36 pb-14 md:pb-20` |
| 강조색 사용처 | (1) 링크 hover (2) 수상 등위 단어 (3) 제1저자 마커 (4) 채움 버튼 1개 "이메일 보내기" (5) ProjectGraphic 신호 fill. 그 외 파랑 배경·테두리·제목 금지 |

## 5. 정보 구조와 섹션 사양

헤더(고정 56px, 단일 상태, `bg-background/90 backdrop-blur border-b border-border`): 좌 워드마크 "Mintai Kim"(Bricolage 500 15px, `href="#top"`) · 중앙(md↑) 앵커 6개 · 우 "Live Demo ↗" 아웃라인 + KO/EN 토글 + 메일·GitHub 아이콘(sm↑). 스크롤 리스너·mix-blend 없음. 모든 섹션 `scroll-mt-20`.

표제 `#top` (`border-b-2 border-foreground`): 키커(모노) → h1 김민태/Mintai Kim(EN 모드에선 "Mintai Kim"이 h1, 한글 이름이 부제) → "Mintai Kim" Bricolage → 태그라인(강조는 `font-semibold`) → 키워드 5개 모노 바이라인 → 버튼 2개(채움 "이메일 보내기", 아웃라인 "라이브 데모 10개 열기 ↗") → 1px 선 → 수치 4개. 우측 4:5 사진 max 280px 1px 프레임 + 모노 캡션. 히어로 자식 5개에 `.hero-rise`(8px, 400ms, 60ms 간격, 1회).

01 연구 철학 `#about`: blockquote(좌측 2px) → 한 문단 → "단순한 모델 호출을 넘어…" 인용 → 2열(LLM as an Agent / Robust Pipeline) → 4분야 목록(FIELDS) → 기술 스택 4그룹 칩.

02 이력 `#experience`: `grid md:grid-cols-[9rem_1fr]` 행 3개 → 소제목 "국가과제 참여 이력" → 행 6개(번호 모노).

03 대표 작업 `#work`: 스프레드 행 6개(`grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 py-10 border-t`): 좌 눈썹(모노 "01 · VOICE / HOTWORD") + h3 + 부제 + ProjectGraphic(1px 프레임) / 우 설명 + Results("—" 마커) + Role & Stack(아웃라인 칩) + 관련 링크. 마지막에 라이브 데모 1px 박스(`hover:bg-muted/60`).

04 논문 `#publications`: 라벨 열에 요약 3줄(SCI(E) n편 (제1저자 f편) / 국내 n편 (KCI k · 학회 c · 학위논문 t) / Google Scholar ↗ — 전부 데이터에서 계산). 블록 A SCI 4행(게재지 칩 + 연도 | 제목 + 요약 + 분류 + 제1저자/공동저자 + DOI). 블록 B 국내: 최근 3편 상시 노출, 나머지 9편 Radix Collapsible("이전 논문 9편 더 보기 (2020–2023)"), 각 행 연도 | KCI/학회/학위논문 칩 · 제목(링크) · venue · 제1저자 · 수상 마커 · 요약. EN 모드에선 `titleEn`을 제목으로, 한글 원제를 아래 muted로.

05 수상과 기록 `#awards`: `AWARDS` 6행(연도 | 등위(파랑 600) · 대회 / 상세 / 주최 · 시기 | 링크 라벨 ↗), 행 전체가 링크, `pending` 행은 프로덕션 숨김(개발 모드 "(확인 중)"), 건수는 `filter(!pending).length`. 보조 링크(`extra`, 예: 캠퍼스루프 데모)는 상세 줄 옆 작은 링크. 아래 "기록" 소제목 + PRESS 1행(카페쇼).

06 연락 `footer#contact` (`border-t-2 border-foreground`): Bricolage "Let's build something real." → 연락 6개(이메일·전화·GitHub·Instagram·데모·Scholar) → 콜로폰(Vite · React · Tailwind · GitHub Pages, 마지막 업데이트 2026.09).

## 6. 파일 구조

```
artifacts/portfolio/
  index.html                          viewport 수정, Inter 제거, jsDelivr preconnect, og URL 교정
  src/index.css                       토큰·폰트·기본 규칙·hero-rise·reduced-motion
  src/App.tsx                         LangProvider로 감쌈
  src/i18n/LangContext.tsx            Lang, LangProvider, useLang()
  src/data/content.ts                 모든 콘텐츠(ko/en) + UI 문자열 + 타입
  src/components/ProjectGraphic.tsx   1px 프레임, 토큰 색, 'esg' 모티프 추가
  src/components/Section.tsx          라벨 열 + 내용 열 셸
  src/components/Row.tsx              연도 | 본문 | 링크 행 프리미티브
  src/components/SiteHeader.tsx       고정 헤더 + 언어 토글
  src/components/Hero.tsx             표제 섹션
  src/components/sections/About.tsx, Experience.tsx, Work.tsx, Publications.tsx, Awards.tsx, Contact.tsx
  src/pages/Home.tsx                  섹션 조립만 (데이터·마크업 없음)
  (삭제) src/components/ui/motion.tsx, package.json의 framer-motion
```

## 7. 데이터 모델 (`src/data/content.ts`)

```ts
type Lang = 'ko' | 'en';
type L  = { ko: string; en: string };
type LL = { ko: readonly string[]; en: readonly string[] };
PROFILE { name: L; latinName; kicker: L; tagline: { before: L; em: L; after: L }; photoAlt: L; photoCaption; location: L }
LINKS { email, phone, phoneHref, github, instagram, scholar, demo, site }
KEYWORDS: string[]                      METRICS: { value; label: L; sub?: L }[]
PHILOSOPHY { quote: L; statement: L; approachQuote: L; pillars: { title; body: L }[] }
FIELDS: { field: L; apps: LL }[]        STACK_GROUPS: { label: L; items: string[] }[]
PROJECTS: { id; eyebrow; title: L; subtitle: L; desc: L; results: LL; role: L; tech: string[]; motif: MotifKind; period?; links?: { label: L; href }[] }[]   // 6건
LIVE_DEMO { eyebrow: L; title: L; body: L; cta: L; href }
EXPERIENCE: { period; role: L; org: L; desc: L }[]      NATIONAL_PROJECTS: { title: L; desc: L }[]
PAPERS_SCI: { title; journal; year; role: 'first'|'co'; category: L; summary: L; doi }[]
PAPERS_DOMESTIC: { title; titleEn; venue: L; year; kind: 'KCI'|'conference'|'thesis'; category: L; first?; award?: L; summary: L; link? }[]   // 최신순 12
AWARDS: { id; year; tier: L; event: L; detail?: L; org: L; date: L; href; hrefLabel: L; extra?: { label: L; href }; pending? }[]   // 최신순 6
PRESS: { date; label: L; desc: L; href; hrefLabel: L }[]
UI: Record<UiKey, L>
```

i18n 규칙: 고유명사(대회명·기관명·팀명)는 EN에서도 원어 병기 가능(예: "SeSAC Hackathon (새싹 해커톤)"). 국내 논문 제목은 원제 유지 + `titleEn` 번역(EN 모드에서 원제를 muted로 병기). SCI 논문 제목·기술 용어·키워드는 양쪽 동일. 숫자·날짜 포맷 `YYYY.MM`은 양쪽 동일.

## 8. 모션 정책 (허용 목록)

1. 히어로 로드 1회 `.hero-rise` (opacity 0→1, translateY 8px→0, 400ms, `--i`×60ms).
2. `transition-colors duration-150` — 링크·버튼·클릭 가능한 행. hover = 글자 → primary 또는 배경 → `bg-muted/60`. 비링크 요소 hover 없음.
3. Radix Collapsible 200ms + ChevronDown 회전.
4. `scroll-behavior: smooth`.
5. `focus-visible` 외곽선.

`@media (prefers-reduced-motion: reduce)`에서 1·3·4 해제. framer-motion 삭제.

## 9. 접근성·반응형·SEO

- `lang` 속성은 토글에 따라 `ko`/`en`. 토글 버튼에 `aria-label`. 외부 링크 `rel="noopener noreferrer"`, 아이콘 `aria-hidden`, Collapsible `aria-expanded`.
- 375/768/1024/1440에서 가로 스크롤 없음. 라벨 열은 lg 미만에서 상단 헤더 행으로. 행의 링크 라벨은 md 미만에서 메타 줄 아래로.
- viewport에서 `maximum-scale=1` 제거. og:url/og:image → `https://mintai09.github.io/`, `/og-image.jpg`.
- 기존 `data-testid` 유지(있던 것) + 새 행에 `link-award-i`, `link-domestic-paper-i` 등.

## 10. 빌드·배포

- 빌드: `cd artifacts/portfolio && PORT=5000 BASE_PATH=/ NODE_ENV=production pnpm run build` → `dist/public`.
- 검증: `pnpm run typecheck`, 번들에 `framer-motion` 없음, 페이지 높이 ≤ 7,000px(1440px 기준), 링크 전수 HTTP 확인, Lighthouse 모바일 접근성 ≥ 95.
- 배포: `dist/public` + `.nojekyll`을 `gh-pages` 브랜치에 정적 푸시(기존 방식). 푸시·배포는 소유자 확인 후 실행.
