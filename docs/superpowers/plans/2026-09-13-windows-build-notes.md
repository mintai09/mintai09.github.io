# Windows에서 빌드하기 (로컬 전용 메모)

이 워크스페이스는 Replit(Linux)에서 생성되어 `pnpm-workspace.yaml`의 `overrides`가 Linux 외 플랫폼의 네이티브 바이너리를 전부 `"-"`로 차단한다. Windows에서 `vite build`를 돌리려면 아래 세 줄을 **로컬에서만** 지우고 재설치한다. 이 변경과 그에 따른 `pnpm-lock.yaml` 변경은 커밋하지 않는다.

```yaml
  "rollup>@rollup/rollup-win32-x64-msvc": "-"
  "@tailwindcss/oxide>@tailwindcss/oxide-win32-x64-msvc": "-"
  "lightningcss>lightningcss-win32-x64-msvc": "-"
```

```powershell
pnpm install --no-frozen-lockfile
Set-Location artifacts/portfolio
$env:PORT='5000'; $env:BASE_PATH='/'; $env:NODE_ENV='production'; pnpm run build   # → dist/public
```

주의: Git Bash(MSYS)에서 `BASE_PATH=/`를 넘기면 경로 변환 때문에 `/Program Files/Git/`이 되어 `index.html`의 asset 경로가 깨진다. **PowerShell에서 빌드**하거나 `MSYS_NO_PATHCONV=1`을 붙인다. 빌드 후 `dist/public/index.html`에 `src="/assets/...`인지 반드시 확인.

검증: `pnpm --filter @workspace/portfolio run typecheck`, 번들에 `framer` 문자열 없음, `dist/public/index.html` 존재.

배포(기존 방식): `dist/public` + `.nojekyll`을 `gh-pages` 브랜치에 정적 푸시. 소스는 `main`.

## 1차 마무리 시점 상태 (2026-09-13)

- 브랜치 `redesign/quiet-editorial`, 커밋 `feat(portfolio): quiet editorial redesign with bilingual content`.
- 타입체크 통과. 리뷰 3종(스펙·콘텐츠·접근성) 블로커 0건, should/nit 약 30건은 미반영 — 목록은 세션 워크플로 결과(`wf_26b0af81-74d`)와 아래 요약 참고.
- 남은 일: (1) 리뷰 지적 반영 (2) `framer-motion` 의존성 제거 + `pnpm install` (3) 브라우저 QA 375/768/1024/1440, KO/EN 토글 (4) 링크 전수 확인 (5) gh-pages 배포(소유자 확인 후).

### 미반영 리뷰 지적 요약

- Hero: EN 모드 h1 `font-bold` → `font-semibold`(Bricolage는 500–600만 로드), 채움 버튼의 `hover:bg-primary/90` 제거, 수치 `text-[2.5rem] md:text-5xl`, `#top`에 `scroll-mt-20`.
- index.css: body `font-size: 1rem; line-height: 1.7` + md 17px, 전역 `:focus-visible` 외곽선.
- 행 패딩 `py-4 md:py-5` 통일, DomesticRow·트리거에 `-mx-2 px-2`, `hover:text-foreground` → `hover:text-primary`, 수상 건수는 `!pending` 기준.
- 한글 메타 줄은 `font-mono` 대신 `text-xs`(sans)로, 국내 논문 kind 칩 `text-[11px]`, 캡션 11px, 한글 본문 2문장 이상은 16px + `leading-[1.7]`.
- content.ts: `METRICS[0].label` '연구 경력(년)', 최우수상 EN "First Prize", 우수발표논문상 EN "Outstanding Presentation Paper Award", 고유명사 병기(SoriSori (소리소리), Elephant Factory (코끼리공장)), `PROJECTS[3].title.en` 'Acoustic diagnosis of transformers in noisy environments', `pubsSummaryDomestic.en` '{n} domestic papers (…)', venue.en에서 연도 제거, ESG results에 '반응형 웹 디자인으로 전 기기 최적화' 복원, 언어 토글 aria(라벨 + 대상 언어명, `lang` 속성).
- 접근성: SCI 행·라이브 데모 앵커에 `aria-label`, 수상 앵커 안에 sr-only 링크 라벨, 장식 화살표 `aria-hidden`, `list-style:none` 목록에 `role="list"`, 교차 언어 텍스트에 `lang` 속성, Work 관련 링크·국내 논문 제목에 밑줄 어포던스.
