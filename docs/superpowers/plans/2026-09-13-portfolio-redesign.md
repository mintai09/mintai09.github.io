# 포트폴리오 리디자인 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `artifacts/portfolio`를 "특집 기사판" 디자인으로 재스타일하고, 콘텐츠를 `src/data/content.ts`(KO/EN)로 분리하며, 수상 6건·논문 링크·언어 토글을 갖춘 정적 사이트를 `dist/public`으로 빌드한다.

**Architecture:** 데이터(`content.ts`)와 표현(`components/*`)을 분리하고, `LangContext`가 `t(L)`로 문자열을 고른다. `Home.tsx`는 섹션 조립만 한다. 스타일은 Tailwind v4 유틸리티 + `index.css` 토큰이며 framer-motion은 제거한다.

**Tech Stack:** Vite 7, React 19, TypeScript 5.9, Tailwind v4 (`@tailwindcss/vite`), shadcn/ui(Radix Collapsible만), lucide-react, wouter. pnpm workspace. 테스트 러너 없음 → 검증은 `pnpm run typecheck` + `vite build` + 브라우저 확인 + 링크 스크립트.

**Spec:** `docs/superpowers/specs/2026-09-13-portfolio-redesign-design.md`

## Global Constraints

- 파일 경계: Task 2는 `src/data/content.ts`만, Task 3은 `index.html`·`src/index.css`·`src/components/ProjectGraphic.tsx`만, Task 4는 `src/components/**`(ProjectGraphic 제외)·`src/pages/Home.tsx`·`src/App.tsx`만 수정한다.
- 금지 클래스: `font-black`, 한글 문자열에 `uppercase`/`tracking-tighter`, `border-4`, `border-8`, `divide-y-2`, `divide-y-4`, `shadow-*`, `translate-*`(hover), `hover:bg-foreground`, `hover:bg-primary`, `text-[Nvw]`(h1 clamp 제외), `bg-[#...]`/`fill-[#...]` 하드코딩.
- 파랑 사용처 5곳 외 금지. 주황 `#FF3300` 완전 제거.
- 카피 전문 유지: 태그라인, 철학 인용문·문단, Approach 인용문·두 문단, 프로젝트 설명·결과·역할, 논문 요약, 국가과제 설명.
- 모든 외부 링크 `target="_blank" rel="noopener noreferrer"`.
- 한글 문단·제목에 `break-keep`(Tailwind `break-keep` 유틸) 적용.
- 커밋 메시지 끝: `Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>`

---

### Task 1: i18n 컨텍스트 + 데이터 타입 계약 (완료: 오케스트레이터가 작성)

**Files:**
- Create: `artifacts/portfolio/src/i18n/LangContext.tsx`
- Create: `artifacts/portfolio/src/data/content.ts` (타입 + `UI` + `LINKS` + `KEYWORDS`만 채움, 나머지 배열은 Task 2가 채움)

**Interfaces:**
- Produces: `Lang`, `L`, `LL`, `l()`, `ll()`, `LangProvider`, `useLang(): { lang, setLang, t(L): string, tl(LL): readonly string[], fmt(L, vars): string }`, 그리고 §7의 모든 export 이름.

- [x] Step 1: 파일 작성 (아래 Task 2·4가 import 하는 이름은 이 파일의 것과 정확히 일치해야 한다)
- [x] Step 2: `pnpm --filter @workspace/portfolio run typecheck` 통과 확인

### Task 2: 콘텐츠 데이터 (KO/EN)

**Files:**
- Modify: `artifacts/portfolio/src/data/content.ts` (배열 채우기)

**Interfaces:**
- Consumes: Task 1의 타입. `MotifKind`는 `@/components/ProjectGraphic`에서 import (Task 3이 `'esg'` 추가).
- Produces: `PROFILE, METRICS, PHILOSOPHY, FIELDS, STACK_GROUPS, PROJECTS(6), LIVE_DEMO, EXPERIENCE(3), NATIONAL_PROJECTS(6), PAPERS_SCI(4), PAPERS_DOMESTIC(12), AWARDS(6), PRESS(1)`.

- [ ] Step 1: 현재 `src/pages/Home.tsx` L8–173의 상수를 옮긴다(문구 그대로). 아래 정정을 적용한다.
  - NATIONAL_PROJECTS[0].desc: "KCI급 논문 1편 제1저자 게재" → "KCI 논문 1편 공동저자 게재"
  - PAPERS_DOMESTIC[9].venue: "국내 학술대회" → "한국통신학회 학술대회"
  - PROJECTS[1].results의 "서울시장상 수상 (SeSac 해커톤)" → "최우수상 · 서울시장상 (2024 새싹(SeSAC) 해커톤)"
- [ ] Step 2: `C:\Users\Pro\my-portfolio\client\src\data\researchData.js`의 DBpia/KISS/NANET 링크를 제목 매칭으로 `PAPERS_DOMESTIC[].link`에 이식한다(석사학위논문은 `https://dl.nanet.go.kr/search/searchInnerDetail.do?controlNo=KDMT12025000007089` 로 축약). KCI 논문은 기존 DOI 유지.
- [ ] Step 3: `AWARDS` 6건을 스펙 §3·§5대로 작성(최신순, id: `lh-compas-2026`, `impact-2026`, `blaybus-2026`, `sesac-2024`, `kcc-2024`, `postech-2022`). `impact-2026`은 `pending: false`(소유자 확인 완료), `extra: { label: l('캠퍼스루프 웹','CampusLoop web'), href: 'https://campusloop.replit.app/' }`.
- [ ] Step 4: `PROJECTS[5]` ESG 항목 추가(`motif: 'esg'`, `eyebrow: '06 · ESG / DASHBOARD'`, 링크 https://mintai09.github.io/elephant-factory-dashboard-renew/). 내용은 `C:\Users\Pro\my-portfolio\client\src\data\projectsData.js` id 1.
- [ ] Step 5: 모든 `L`/`LL`의 `en`을 자연스러운 영어로 작성. 국내 논문은 `titleEn` 번역. 고유명사는 원어 병기.
- [ ] Step 6: `pnpm --filter @workspace/portfolio run typecheck` 통과 (Task 3의 `'esg'`가 아직 없으면 그 오류 하나만 허용).

### Task 3: 토큰·폰트·index.html·ProjectGraphic

**Files:**
- Modify: `artifacts/portfolio/index.html`
- Modify: `artifacts/portfolio/src/index.css`
- Modify: `artifacts/portfolio/src/components/ProjectGraphic.tsx`

**Interfaces:**
- Produces: `MotifKind = 'voice'|'rag'|'medical'|'spectrogram'|'timeseries'|'esg'`; `ProjectGraphic({ kind, className? })` 기본 export 유지; CSS 클래스 `.hero-rise`(`--i` 커스텀 속성), `.font-display` 유틸(`--font-display` 테마 변수), 토큰 값 §4.

- [ ] Step 1: `index.html` — viewport `width=device-width, initial-scale=1`, Inter `<link>` 삭제, `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>` 추가, og:url `https://mintai09.github.io/`, og:image/twitter:image `https://mintai09.github.io/og-image.jpg`.
- [ ] Step 2: `index.css` — 폰트 @import 교체(Bricolage 500..600 + IBM Plex Mono 400;500 Google, Pretendard jsDelivr), `@theme inline`에 `--font-display: var(--app-font-display)`, 토큰 §4, 노이즈 배경 삭제, `body { word-break: keep-all; overflow-wrap: break-word; text-wrap: pretty }`, `h1,h2,h3,blockquote { text-wrap: balance }`, `html { scroll-behavior: smooth }`, `.hero-rise` keyframes, reduced-motion 블록, `::selection` 유지. `.dark` 블록은 값만 갱신.
- [ ] Step 3: `ProjectGraphic.tsx` — `fill-[#0044FF]` → `fill-primary`, `fill-[#FF3300]` → `fill-primary/60` 또는 `fill-foreground/70`, 래퍼 `border border-border bg-muted/30`, 캡션 `border-t border-border font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground`, 점 `w-1.5 h-1.5 bg-primary`; `'esg'` 모티프(3-Tier KPI 막대 3개 + 순환 화살표 느낌의 단순 도형) 추가.
- [ ] Step 4: `grep -n "FF3300\|0044FF\|border-4" src/components/ProjectGraphic.tsx src/index.css` 결과 0건 확인.

### Task 4: 컴포넌트·페이지

**Files:**
- Create: `src/components/Section.tsx`, `src/components/Row.tsx`, `src/components/SiteHeader.tsx`, `src/components/Hero.tsx`, `src/components/sections/{About,Experience,Work,Publications,Awards,Contact}.tsx`
- Modify: `src/pages/Home.tsx` (조립만), `src/App.tsx` (`<LangProvider>` 감싸기)
- Delete: `src/components/ui/motion.tsx`

**Interfaces:**
- Consumes: Task 1의 `useLang`, Task 2의 데이터, Task 3의 `ProjectGraphic`, `.hero-rise`, `font-display`.
- Produces: `Section({ id, num, title: L, intro?: L | ReactNode, aside?: ReactNode, children })`, `Row({ left, children, right?, href?, testId? })`.

- [ ] Step 1: `Section`/`Row` 프리미티브 작성(§4 클래스 그대로).
- [ ] Step 2: `SiteHeader`(앵커 6 + 데모 버튼 + 언어 토글 `button aria-label` + 아이콘 2), `Hero`(§5) 작성.
- [ ] Step 3: 섹션 6개 작성. Publications 요약 줄과 Awards 건수는 데이터에서 계산. Collapsible은 `@/components/ui/collapsible` + `data-[state=open]:rotate-180`.
- [ ] Step 4: `Home.tsx`를 조립 전용으로 교체(해시 스크롤 effect 유지), `App.tsx`에 `LangProvider`, `motion.tsx` 삭제.
- [ ] Step 5: `grep -rn "framer-motion\|FadeIn\|Stagger" src` 0건, `pnpm --filter @workspace/portfolio run typecheck` 통과.

### Task 5: 통합·의존성·빌드

- [ ] Step 1: `artifacts/portfolio/package.json`에서 `framer-motion` 제거 → `pnpm install`(lockfile 갱신).
- [ ] Step 2: `pnpm run typecheck` 통과.
- [ ] Step 3: `cd artifacts/portfolio && PORT=5000 BASE_PATH=/ NODE_ENV=production pnpm run build` 성공, `grep -l "framer" dist/public/assets/*.js` 0건.
- [ ] Step 4: 커밋 `feat(portfolio): quiet editorial redesign with bilingual content`.

### Task 6: QA

- [ ] Step 1: `dist/public`을 정적 서빙(preview_start)하고 1440/1024/768/375에서 가로 스크롤 없음, 페이지 높이 ≤ 7,000px(1440) 확인.
- [ ] Step 2: KO↔EN 토글 동작, 새로고침 후 유지, `html[lang]` 변경 확인.
- [ ] Step 3: 링크 전수 HEAD/GET 확인 스크립트(`scripts`가 아니라 세션 임시 스크립트) — 6 수상 + 1 기록 + 16 논문 + 6 연락 + 6 프로젝트 링크.
- [ ] Step 4: 콘텐츠 diff: 옛 Home.tsx의 모든 한글 문장이 새 content.ts에 존재하는지 스크립트로 확인(정정 3건 제외).
- [ ] Step 5: 리뷰 에이전트(스펙 준수·한글 타이포·접근성) 지적 반영 후 재빌드.

### Task 7: 배포 (소유자 확인 후)

- [ ] Step 1: `main`에 merge(또는 브랜치 푸시 후 PR).
- [ ] Step 2: `dist/public` + `.nojekyll`을 `gh-pages` 브랜치로 푸시, GitHub Pages 빌드 트리거.
- [ ] Step 3: https://mintai09.github.io/ 에서 최종 확인.
