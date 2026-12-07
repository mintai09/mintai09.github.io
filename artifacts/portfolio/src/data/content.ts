/**
 * All site content, bilingual (ko / en).
 * Rendering components never hard-code copy; they read from here via useLang().t().
 *
 * Conventions
 * - `L`  = one string in both languages.   `LL` = a list of strings in both languages.
 * - Proper nouns (event, organisation, team names) may keep the Korean original in the
 *   English string, e.g. "SeSAC Hackathon (새싹 해커톤)".
 * - Dates use YYYY.MM (and YYYY.MM.DD) in both languages.
 * - Lists that are shown newest-first are stored newest-first.
 */
import type { MotifKind } from '@/components/ProjectGraphic';
import type { VideoSource } from '@/components/VideoPlayer';

export type Lang = 'ko' | 'en';
export type L = Readonly<{ ko: string; en: string }>;
export type LL = Readonly<{ ko: readonly string[]; en: readonly string[] }>;

export const l = (ko: string, en: string): L => ({ ko, en });
export const ll = (ko: readonly string[], en: readonly string[]): LL => ({ ko, en });

// ---------------------------------------------------------------------------
// Identity & links (filled by Task 1)
// ---------------------------------------------------------------------------

/** Files under `public/` (posters, self-hosted video, stills), resolved against the deploy base path. */
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export const LINKS = {
  email: 'mintai@project-v.org',
  mailto: 'mailto:mintai@project-v.org',
  projectv: 'https://project-v.org/',
  projectvLabel: 'project-v.org',
  projectvWorks: 'https://project-v.org/works/',
  github: 'https://github.com/mintai09',
  githubLabel: 'github.com/mintai09',
  instagram: 'https://www.instagram.com/min___tai/',
  scholar: 'https://scholar.google.co.kr/citations?user=oE8MnboAAAAJ&hl=ko',
  demo: 'https://demo-gateway.mintai.workers.dev/',
  site: 'https://mintai09.github.io/',
} as const;

/** Latin-only keyword byline; identical in both languages. */
export const KEYWORDS: readonly string[] = [
  'LLM',
  'Voice AI',
  'Time-Series Forecasting',
  'Medical AI',
  'AI Video',
  'Virtual AI Influencer',
];

// ---------------------------------------------------------------------------
// Types for the sections filled by Task 2
// ---------------------------------------------------------------------------

export type Profile = Readonly<{
  /** Display name per language — ko: 김민태, en: Mintai Kim */
  name: L;
  /** Latin name shown in the display face regardless of language. */
  latinName: string;
  /** Mono kicker line above the name. */
  kicker: L;
  /** Positioning sentence split so the middle part can be emphasised. */
  tagline: Readonly<{ before: L; em: L; after: L }>;
  photoAlt: L;
  /** Mono figcaption under the portrait (Latin). */
  photoCaption: string;
  location: L;
}>;

export type Metric = Readonly<{ value: string; label: L; sub?: L }>;

export type Philosophy = Readonly<{
  quote: L;
  statement: L;
  approachQuote: L;
  pillars: readonly Readonly<{ title: string; body: L }>[];
}>;

export type Field = Readonly<{ field: L; apps: LL }>;

export type StackGroup = Readonly<{ label: L; items: readonly string[] }>;

export type ProjectLink = Readonly<{ label: L; href: string }>;

export type Project = Readonly<{
  id: string;
  /** Mono eyebrow, Latin, e.g. "01 · VOICE / HOTWORD" */
  eyebrow: string;
  title: L;
  subtitle: L;
  desc: L;
  results: LL;
  role: L;
  tech: readonly string[];
  motif: MotifKind;
  period?: string;
  links?: readonly ProjectLink[];
}>;

export type LiveDemo = Readonly<{ eyebrow: L; title: L; body: L; cta: L; href: string }>;

export type Experience = Readonly<{ period: string; role: L; org: L; desc: L }>;

export type NationalProject = Readonly<{ title: L; desc: L }>;

export type SciPaper = Readonly<{
  title: string;
  journal: 'Sensors' | 'Electronics';
  year: string;
  role: 'first' | 'co';
  category: L;
  summary: L;
  doi: string;
}>;

export type DomesticKind = 'KCI' | 'conference' | 'thesis';

export type DomesticPaper = Readonly<{
  /** Original Korean title (as published). */
  title: string;
  /** English rendering of the title, shown as the main title in EN mode. */
  titleEn: string;
  venue: L;
  year: string;
  kind: DomesticKind;
  category: L;
  first?: boolean;
  /** Award marker shown after the venue, e.g. 우수발표논문상. */
  award?: L;
  summary: L;
  link?: string;
}>;

export type Award = Readonly<{
  id: string;
  year: string;
  /** Tier word — the only blue text in the row. */
  tier: L;
  event: L;
  detail?: L;
  org: L;
  date: L;
  href: string;
  hrefLabel: L;
  /** Optional secondary link (demo, repo). */
  extra?: ProjectLink;
  /** Hidden in production until the owner confirms. */
  pending?: boolean;
}>;

export type PressItem = Readonly<{ date: string; label: L; desc: L; href: string; hrefLabel: L }>;

// ---------------------------------------------------------------------------
// Content arrays — Task 2 fills these. Keep the export names exactly.
// ---------------------------------------------------------------------------

export const PROFILE: Profile = {
  name: l('김민태', 'Mintai Kim'),
  latinName: 'Mintai Kim',
  kicker: l('AI Researcher · AI Video Creator · Founder, Project V', 'AI Researcher · AI Video Creator · Founder, Project V'),
  tagline: {
    before: l('논문에 머무르지 않고 ', 'A hands-on researcher who goes beyond papers to make '),
    em: l('실제로 쓰이는 AI 서비스와 영상', 'AI services and films people actually use'),
    after: l('을 만드는 실전형 연구자.', '.'),
  },
  photoAlt: l('김민태 프로필 사진', 'Portrait of Mintai Kim'),
  photoCaption: 'Mintai Kim · Project V',
  location: l('천안, 대한민국', 'Cheonan, South Korea'),
};

/** Hero numbers. `value` is Latin-only (rendered in the display face); the label carries the unit. */
export const METRICS: readonly Metric[] = [
  { value: '6+', label: l('연구 경력(년)', 'years of research') },
  { value: '4', label: l('SCI(E) 논문', 'SCI(E) papers'), sub: l('제1저자 3편', '3 first-author') },
  { value: '8', label: l('수상', 'awards'), sub: l('2026년 5건', '5 in 2026') },
  { value: '7', label: l('버추얼 AI 인플루언서', 'virtual AI influencers'), sub: l('Project V · 서림', 'Project V · SEORIM') },
];

// ---------------------------------------------------------------------------
// 01 · Research philosophy
// ---------------------------------------------------------------------------

export const PHILOSOPHY: Philosophy = {
  // Three clauses separated by real newlines so the component can render line breaks.
  quote: l(
    '데이터는 깨끗하지 않다,\n센서는 완벽하지 않다,\n환경은 고정되지 않는다',
    'Data is never clean,\nsensors are never perfect,\nenvironments never stay fixed',
  ),
  statement: l(
    '현실의 불확실성을 회피하지 않습니다. 통제된 랩 환경을 넘어, 변수가 가득한 실제 환경에서도 강건하게(Robust) 동작하는 AI 아키텍처를 설계합니다.',
    'I do not shy away from real-world uncertainty. Beyond the controlled lab, I design AI architectures that stay robust in environments full of variables.',
  ),
  approachQuote: l(
    '단순한 모델 호출을 넘어, 엔드투엔드 AI 파이프라인을 설계합니다.',
    'Beyond simply calling a model, I design end-to-end AI pipelines.',
  ),
  pillars: [
    {
      title: 'LLM as an Agent',
      body: l(
        'LLM을 단독 모델이 아닌 Rule, Workflow, Backend API와 결합한 Agent 구조로 설계합니다. 응답 품질, 실시간성, 비용 효율, 장애 대응까지 고려한 현실적인 시스템을 구축합니다.',
        'I design LLMs not as standalone models but as agents that combine rules, workflows and backend APIs — practical systems that account for response quality, latency, cost efficiency and failure handling.',
      ),
    },
    {
      title: 'Robust Pipeline',
      body: l(
        '원시 신호(Raw Signal)부터 전처리, 노이즈 복원, 예측, 그리고 SHAP를 활용한 해석과 Cross-domain 일반화까지. 전체 AI 파이프라인을 처음부터 끝까지 직접 설계하고 검증합니다.',
        'From raw signals through preprocessing, denoising and prediction to SHAP-based interpretation and cross-domain generalization — I design and validate the entire AI pipeline end to end.',
      ),
    },
  ],
};

/** Research → reality: four fields, each with the systems it became. */
export const FIELDS: readonly Field[] = [
  {
    field: l('소리 인식', 'Sound recognition'),
    apps: ll(
      ['무인 드라이브 스루 음성 주문 시스템', '소음 환경 변압기 이상 전압 진단'],
      ['Unmanned drive-through voice ordering system', 'Transformer abnormal-voltage diagnosis in noisy environments'],
    ),
  },
  {
    field: l('시계열 예측', 'Time-series forecasting'),
    apps: ll(
      ['건물 자연환기량 예측 모델', '상업용 전력 소비 예측 (앙상블 98.4%)'],
      ['Building natural-ventilation-rate prediction model', 'Commercial power-consumption forecasting (ensemble, 98.4%)'],
    ),
  },
  {
    field: l('의료 딥러닝', 'Medical deep learning'),
    apps: ll(
      ['비전 기반 디지털 헬스케어 시스템', '콜레스테롤 예측·결측 데이터 복원'],
      ['Vision-based digital healthcare system', 'Cholesterol prediction and missing-data imputation'],
    ),
  },
  {
    field: l('자연어처리', 'Natural language processing'),
    apps: ll(
      ['의학 지식 기반 LLM 질의응답 시스템', '임상시험 적격성 자동 판독'],
      ['Medical-knowledge LLM question answering', 'Automated clinical-trial eligibility screening'],
    ),
  },
];

/** Tech stack, grouped. Items are Latin and identical in both languages. */
export const STACK_GROUPS: readonly StackGroup[] = [
  {
    label: l('ML 프레임워크', 'ML frameworks'),
    items: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas/NumPy'],
  },
  {
    label: l('신호·시계열', 'Signal & time-series'),
    items: ['LSTM/GRU', 'CNN', 'U-Net', 'Ensemble', 'STFT', 'Mel-Spectrogram', 'Noise Filtering'],
  },
  {
    label: l('LLM·서빙', 'LLM & serving'),
    items: ['LLM/RAG', 'LangChain', 'Vector DB', 'FastAPI'],
  },
  {
    label: l('도구·해석', 'Tooling & explainability'),
    items: ['Git', 'SHAP Explainability'],
  },
];

// ---------------------------------------------------------------------------
// 03 · Selected work (6)
// ---------------------------------------------------------------------------

const DOI = {
  sensors2022: 'https://doi.org/10.3390/s22031248',
  electronics2023TimeSeries: 'https://doi.org/10.3390/electronics12132811',
  electronics2023Nvr: 'https://doi.org/10.3390/electronics12153294',
  electronics2024Augmenting: 'https://doi.org/10.3390/electronics13152901',
  kci2025: 'https://doi.org/10.5626/ktcp.2025.31.4.172',
} as const;

export const PROJECTS: readonly Project[] = [
  {
    id: 'drive-thru-voice',
    eyebrow: '01 · VOICE / HOTWORD',
    title: l('무인 드라이브 스루 로봇 카페 음성 주문', 'Voice ordering for an unmanned drive-through robot café'),
    subtitle: l('초거대 AI 결합', 'Built on a hyperscale AI model'),
    desc: l(
      '차량 내 자연어 주문을 AI가 인지하여 메뉴/옵션을 확정하고 로봇에 전달하는 시스템. 소음 환경 대응을 위한 HotWord 트리거로 불필요한 LLM 호출을 최소화.',
      'AI recognizes natural-language orders spoken from the car, confirms menu items and options, and hands the order to the robot. A hot-word trigger designed for noisy environments keeps unnecessary LLM calls to a minimum.',
    ),
    results: ll(
      ['평균 응답 2초 이내', '주문 인식 정확도 90%+', 'KCI 논문 및 언론 보도'],
      ['Average response under 2 seconds', 'Order recognition accuracy above 90%', 'KCI paper and press coverage'],
    ),
    role: l('기획부터 아키텍처, 구현 전 과정 담당', 'Owned the full cycle — planning, architecture and implementation'),
    tech: ['ChatGPT', 'HotWord', 'Google TTS'],
    motif: 'voice',
    links: [{ label: l('KCI 논문', 'KCI paper'), href: DOI.kci2025 }],
  },
  {
    id: 'medical-rag',
    eyebrow: '02 · RETRIEVAL-FIRST',
    title: l('의료 LLM 질의응답 시스템', 'Medical LLM question-answering system'),
    subtitle: l('Synerin AI Research', 'Synerin AI Research'),
    desc: l(
      '환각(Hallucination) 현상을 감소시키기 위한 Retrieval 우선 설계 적용. 임상 의료진을 위한 높은 신뢰도의 응답 제공.',
      'A retrieval-first design that reduces hallucination and delivers high-confidence answers for clinical staff.',
    ),
    results: ll(
      ['응답 신뢰도 대폭 향상', '실시간 API 서빙'],
      ['Substantially higher answer reliability', 'Real-time API serving'],
    ),
    role: l('의료 지식 RAG 파이프라인 설계', 'Designed the medical-knowledge RAG pipeline'),
    tech: ['LangChain', 'Vector DB', 'FastAPI', 'REST API'],
    motif: 'medical',
  },
  {
    id: 'transformer-acoustic',
    eyebrow: '03 · MEL-SPECTROGRAM',
    title: l('소음 환경 변압기 음향 진단', 'Acoustic diagnosis of transformers in noisy environments'),
    subtitle: l('실환경 노이즈에 강건한 신호처리 딥러닝', 'Signal-processing deep learning that holds up to real-world noise'),
    desc: l(
      '실제 소음이 섞인 변압기 음향 신호에서 이상 전압을 진단. Mel-Spectrogram 변환, U-Net 노이즈 억제, CNN 분류로 이어지는 파이프라인을 실측 테스트베드에서 검증.',
      'Diagnoses abnormal voltage from transformer acoustic signals mixed with real ambient noise. A pipeline of mel-spectrogram conversion, U-Net noise suppression and CNN classification, validated on a physical testbed.',
    ),
    results: ll(
      ['소음 환경 94%+ 분류 정확도', 'SCI 제1저자 논문 (Sensors)'],
      ['94%+ classification accuracy under noise', 'First-author SCI paper (Sensors)'],
    ),
    role: l('파이프라인 전체 설계 및 실험', 'Designed the full pipeline and ran the experiments'),
    tech: ['PyTorch', 'U-Net', 'CNN', 'Mel-Spectrogram'],
    motif: 'spectrogram',
    links: [{ label: l('Sensors 논문', 'Sensors paper'), href: DOI.sensors2022 }],
  },
  {
    id: 'timeseries-ensemble',
    eyebrow: '04 · FORECAST + ENSEMBLE',
    title: l('시계열 예측 & 앙상블', 'Time-series forecasting & ensembles'),
    subtitle: l('오측정(Mismeasurement) 환경 대응', 'Built for mismeasurement environments'),
    desc: l(
      'LSTM/GRU 기반 모델에 보조 데이터(Auxiliary Data)와 Bagging Ensemble 기법을 적용하여 현실 환경의 결측치 및 오측정에 강건한 모델 개발.',
      'LSTM/GRU models augmented with auxiliary data and bagging ensembles, built to stay robust against the missing values and mismeasurements of real-world sensing.',
    ),
    results: ll(
      ['정확도 25% 개선', '실환경 장기 예측 98%+ 정확도', 'SCI 3편 게재 (Electronics, 제1저자 2편)'],
      ['25% accuracy improvement', '98%+ accuracy on long-horizon real-world forecasts', '3 SCI papers in Electronics (2 first-author)'],
    ),
    role: l('알고리즘 연구 및 모델 고도화', 'Algorithm research and model refinement'),
    tech: ['LSTM/GRU', 'Bagging Ensemble', 'SHAP'],
    motif: 'timeseries',
    links: [
      { label: l('Electronics 2023', 'Electronics 2023'), href: DOI.electronics2023TimeSeries },
      { label: l('Electronics 2024', 'Electronics 2024'), href: DOI.electronics2024Augmenting },
    ],
  },
  {
    id: 'esg-dashboard',
    eyebrow: '05 · ESG / DASHBOARD',
    title: l('코끼리공장 ESG 대시보드', 'Elephant Factory (코끼리공장) ESG Dashboard'),
    subtitle: l('장난감 순환 캠페인 성과 모니터링', 'Impact monitoring for a toy-circulation campaign'),
    desc: l(
      '장난감 순환 캠페인의 ESG 성과를 실시간으로 모니터링하고 분석하는 웹 대시보드 시스템. 3-Tier KPI 체계로 4개 파트너 기업의 환경·사회·지배구조 성과를 측정 및 시각화.',
      'A web dashboard that monitors and analyzes the ESG impact of a toy-circulation campaign in real time. A three-tier KPI framework measures and visualizes the environmental, social and governance performance of four partner companies.',
    ),
    results: ll(
      [
        '3-Tier KPI 측정 시스템 구축 (E+S+G 100점 만점 체계)',
        'ESG 시뮬레이터 개발로 캠페인 기획 지원',
        'GitHub Actions CI/CD 파이프라인 구축',
        '반응형 웹 디자인으로 전 기기 최적화',
        'AI 챗봇 연동 및 만족도 조사 시스템 구현',
      ],
      [
        'Three-tier KPI measurement system (E + S + G on a 100-point scale)',
        'ESG simulator to support campaign planning',
        'GitHub Actions CI/CD pipeline',
        'Responsive design optimized for every device',
        'AI chatbot integration and a satisfaction-survey system',
      ],
    ),
    role: l('풀스택 개발', 'Full-stack development'),
    tech: ['React 19', 'GitHub Actions', 'GitHub Pages', 'Potens AI API'],
    motif: 'esg',
    period: '2025.12 – 2026.01',
    links: [{ label: l('배포 사이트', 'Live site'), href: 'https://mintai09.github.io/elephant-factory-dashboard-renew/' }],
  },
];

export const LIVE_DEMO: LiveDemo = {
  eyebrow: l('10 Projects · Live Demos', '10 Projects · Live Demos'),
  title: l('글로 읽지 말고, 직접 눌러보세요.', "Don't just read it. Click it."),
  body: l(
    '실제로 동작하는 데모 10개를 모아둔 라이브 데모 사이트가 열려 있습니다.',
    'A live demo site with ten working demos is open right now.',
  ),
  cta: l('라이브 데모 열기', 'Open the live demos'),
  href: LINKS.demo,
};

// ---------------------------------------------------------------------------
// 03 · Project V (studio) — facts as published on project-v.org and the 2026-11-30 portfolio PDF.
// Not published here: prices, grant/budget figures, client brand names, internal IP.
// ---------------------------------------------------------------------------

export type PvProduct = Readonly<{ name: L; desc: L; status: L; href?: string }>;
export type PvStep = Readonly<{ title: L; body: L }>;
export type PvMilestone = Readonly<{ date: string; text: L }>;
export type Still = Readonly<{ src: string; alt: L }>;

export const PV = {
  lead: l(
    'Project V는 2026년에 시작한 1인 AI 스튜디오입니다. 버추얼 AI 인플루언서 브랜드 서림(SEORIM)을 기획·운영하며, 이들이 출연하는 영상으로 소상공인과 지역 브랜드를 소개합니다.',
    'Project V is a one-person AI studio started in 2026. It plans and runs SEORIM, a virtual AI influencer brand, and uses films starring its cast to introduce small businesses and local brands.',
  ),
  body: l(
    '연구에서 다루던 LLM과 딥러닝을 캐릭터·영상·서비스로 옮기는 작업입니다. 기획, AI 이미지·영상·음악 제작, 편집, 다국어판, 홈페이지·SNS 게시, 반응 확인용 시제품 개발까지 직접 맡습니다.',
    'It is where the LLMs and deep learning from my research become characters, films and services. I handle planning, AI image, video and music production, editing, localisation, publishing on the site and social media, and the prototypes that measure the response.',
  ),
  siteShot: asset('pv/site-home.jpg'),
} as const;

export const PV_PRODUCTS: readonly PvProduct[] = [
  {
    name: l('서림 SEORIM', 'SEORIM'),
    desc: l(
      '한국 옛이야기 속 존재와 캠퍼스 일상에서 출발한 버추얼 AI 인플루언서 7인. 모델 필름·뮤직비디오·브랜드 영상에 출연하며, 공식 사이트는 한국어·영어·일본어·중국어로 운영.',
      'Seven virtual AI influencers rooted in Korean folklore and campus life, appearing in model films, music videos and brand films. The official site runs in Korean, English, Japanese and Chinese.',
    ),
    status: l('운영 중', 'Live'),
    href: LINKS.projectv,
  },
  {
    name: l('서림맵', 'Seorim Map'),
    desc: l(
      '영상에서 본 가게·장소를 찾아 묻고 길을 찾는 여행 앱. 가게용 쿠폰 발급·사용 확인과 월 보고서를 시험 중.',
      'A travel app for finding a shop or place seen in a film, asking about it and getting there. Coupon issuing, redemption checks and monthly reports for shops are in testing.',
    ),
    status: l('시제품', 'Prototype'),
    href: 'https://project-v.org/seorim-map/',
  },
  {
    name: l('탈ON', 'TalOn'),
    desc: l(
      '하회탈에서 출발한 이야기 도깨비 소담이 안동 여행자의 질문에 답하고, 탈놀이·하루 코스·기념카드로 안동에 더 머물게 하는 모바일 웹. 사실·전설·창작을 구분해 안내.',
      'A mobile web app in which Sodam, a storytelling dokkaebi inspired by Hahoe masks, answers travellers’ questions about Andong and keeps them longer with a mask play, day routes and keepsake cards. It keeps fact, legend and fiction apart.',
    ),
    status: l('2026 안동 창업경진대회 장려상', '2026 Andong Startup Competition, Encouragement Award'),
    href: '#awards-andong-2026',
  },
  {
    name: l('한편(一篇)', 'Hanpyeon (一篇)'),
    desc: l(
      '홍길동전·이순신·심청전 같은 고전과 역사를 그림·음성·선택지로 읽는 인터랙티브 비주얼노벨. 원전 출처를 밝히고 4개 언어 화면을 지원.',
      'An interactive visual novel for Korean classics and history — Hong Gildong, Yi Sun-sin, Simcheong — told with illustration, voice and choices. Sources are cited; the interface comes in four languages.',
    ),
    status: l('베타', 'Beta'),
    href: 'https://hanpyeon.project-v.org/',
  },
  {
    name: l('굿즈 컬렉션', 'Goods collection'),
    desc: l(
      '온서·다설 캐릭터와 민화·자개·단청 모티프로 디자인한 굿즈 시안 12종 — 틴케이스, 병풍, 책갈피, 키링 등.',
      'Twelve goods concepts built on Onseo, Daseol and folk-painting, mother-of-pearl and dancheong motifs — tin cases, folding screens, bookmarks, key rings and more.',
    ),
    status: l('시안', 'Concepts'),
    href: 'https://project-v.org/goods/',
  },
];

/** Marketing design (PDF p.8): content → channel → response. */
export const PV_FLOW: readonly PvStep[] = [
  {
    title: l('콘텐츠', 'Content'),
    body: l(
      '캐릭터가 출연하는 홍보 숏폼, 모델 필름, 뮤직비디오, 굿즈 필름. 실사·그림·꼬마형·마스코트 네 가지 모습으로 제작.',
      'Promo shorts, model films, music videos and goods films starring the cast, made in four looks: realistic, illustrated, chibi and mascot.',
    ),
  },
  {
    title: l('채널', 'Channels'),
    body: l(
      '공식 사이트 project-v.org(4개 언어)와 Instagram @modu_onseo_daseol.',
      'The official site project-v.org (four languages) and Instagram @modu_onseo_daseol.',
    ),
  },
  {
    title: l('반응 확인', 'Response'),
    body: l(
      '수요조사 설문 36명, 협업 신청 6건, 서림맵 쿠폰 발급·사용 기록과 월 보고서.',
      'A demand survey with 36 responses, 6 collaboration requests, and Seorim Map coupon records with monthly reports.',
    ),
  },
];

/** Onseo and Daseol in their four looks (PDF p.8). */
export const PV_CAST: readonly Still[] = [
  { src: asset('pv/on-real.jpg'), alt: l('온서 — 실사', 'Onseo — realistic') },
  { src: asset('pv/on-draw.jpg'), alt: l('온서 — 그림', 'Onseo — illustrated') },
  { src: asset('pv/on-chibi.jpg'), alt: l('온서 — 꼬마형', 'Onseo — chibi') },
  { src: asset('pv/on-masc.jpg'), alt: l('온서 — 마스코트', 'Onseo — mascot') },
  { src: asset('pv/da-real.jpg'), alt: l('다설 — 실사', 'Daseol — realistic') },
  { src: asset('pv/da-draw.jpg'), alt: l('다설 — 그림', 'Daseol — illustrated') },
  { src: asset('pv/da-chibi.jpg'), alt: l('다설 — 꼬마형', 'Daseol — chibi') },
  { src: asset('pv/da-masc.jpg'), alt: l('다설 — 마스코트', 'Daseol — mascot') },
];

/** Newest first. */
export const PV_MILESTONES: readonly PvMilestone[] = [
  {
    date: '2026.11',
    text: l(
      '서림 공식 사이트 4개 언어 공개 · 굿즈 시안 12종 · 소담 뮤직비디오 「탈판」 공개',
      "SEORIM site published in four languages · 12 goods concepts · Sodam's music video 'Talpan' released",
    ),
  },
  {
    date: '2026.11',
    text: l('상표 10건 출원 · 수요조사 설문 응답 36명', '10 trademark applications filed · 36 demand-survey responses'),
  },
  {
    date: '2026.11',
    text: l('탈ON, 2026 안동 창업경진대회 장려상', 'TalOn wins an Encouragement Award at the 2026 Andong Startup Competition'),
  },
  {
    date: '2026.11',
    text: l(
      '소상공인 20명에게 협업 제안 · 협업 홍보 영상 3곳 4편 전달 · 책임멘토링 4회',
      'Collaboration offers to 20 small businesses · 4 promo films delivered to 3 of them · 4 mentoring sessions',
    ),
  },
  {
    date: '2026.10',
    text: l('2차 모두의 창업 일반·기술 트랙 참여 시작', 'Joins the general/tech track of the 2nd Modu-ui Changeop (모두의 창업)'),
  },
  {
    date: '2026.09',
    text: l('project-v.org 첫 공개 · 한편(一篇) 베타 배포', 'project-v.org goes live · Hanpyeon (一篇) beta deployed'),
  },
  { date: '2026.08', text: l('Project V 기획 시작', 'Project V planning begins') },
];

// ---------------------------------------------------------------------------
// 04 · AI films — only work that is already public or the owner's own award entry.
// Client collaboration films are counted, not shown (no recorded client consent).
// ---------------------------------------------------------------------------

export type VideoWork = Readonly<{
  id: string;
  aspect: '9:16' | '16:9';
  source: VideoSource;
  poster: string;
  title: L;
  /** Format · length · year. */
  meta: L;
  desc: L;
  /** Award or result line, shown in the accent colour. */
  badge?: L;
  role?: L;
  href?: string;
}>;

export type VideoEntry = Readonly<{ date: string; title: L; desc: L }>;

/** The production chain shown above the films. */
export const VIDEO_PROCESS: readonly Readonly<{ step: L; detail: L }>[] = [
  { step: l('기획', 'Plan'), detail: l('소재 · 콘티', 'brief · storyboard') },
  { step: l('생성', 'Generate'), detail: l('AI 이미지 · 영상 · 음악', 'AI image · video · music') },
  { step: l('편집', 'Edit'), detail: l('컷 · 자막 · 나레이션', 'cut · subtitles · narration') },
  { step: l('현지화', 'Localise'), detail: l('한 · 영 · 일 다국어판', 'KO · EN · JA versions') },
  { step: l('게시', 'Release'), detail: l('홈페이지 · SNS', 'site · social') },
];

export const VIDEOS: readonly VideoWork[] = [
  {
    id: 'talpan',
    aspect: '16:9',
    source: { kind: 'file', src: 'https://project-v.org/selected-works/talpan-r15.mp4' },
    poster: asset('video/talpan.jpg'),
    title: l('소담 「탈판」 뮤직비디오', "Sodam — 'Talpan' music video"),
    meta: l('뮤직비디오 · 3분 19초 · 163컷 · 2026', 'Music video · 3:19 · 163 cuts · 2026'),
    desc: l(
      '탈ON에서 태어난 이야기 도깨비 소담의 전곡 뮤직비디오. 곡을 먼저 만들고 박자에 컷을 맞춰 편집했습니다.',
      'A full-length music video for Sodam, the storytelling dokkaebi born in TalOn. The song came first; every cut is edited to the beat.',
    ),
    role: l('곡 제작 · 콘티 · AI 영상 제작 · 편집', 'Song production · storyboard · AI video · editing'),
    href: 'https://project-v.org/works/talpan/',
  },
  {
    id: 'green-signal',
    aspect: '16:9',
    source: { kind: 'youtube', id: 'v62RdfoGhNw' },
    poster: asset('video/green-signal.jpg'),
    title: l('길을 여는 초록 신호', 'The Green Signal That Clears the Way'),
    meta: l('공공서비스 홍보 영상 · 180초 · 2026', 'Public-service film · 180 s · 2026'),
    desc: l(
      '구급차가 교차로에 닿기 전에 신호가 먼저 열리는 경북 상주시 긴급차량 우선신호시스템을 AI 실사 컷과 모션그래픽으로 설명. 나레이션 18개, 오리지널 음악, 한글 자막.',
      "Explains Sangju's emergency-vehicle signal priority — the light turns green before the ambulance reaches the junction — with AI live-action cuts and motion graphics, 18 narration lines, original music and Korean subtitles.",
    ),
    badge: l('행정안전부 AI영상 공모전 수상 후보작', 'Award finalist, Ministry of the Interior and Safety AI video contest'),
    role: l('기획 · AI 영상 제작 · 모션그래픽 · 편집', 'Planning · AI video · motion graphics · editing'),
  },
  {
    id: 'winter',
    aspect: '16:9',
    source: { kind: 'file', src: 'https://project-v.org/selected-works/winter-v07.mp4' },
    poster: asset('video/winter.jpg'),
    title: l('온서 「첫눈 오면 줄게」 뮤직비디오', "Onseo — 'First Snow' music video"),
    meta: l('뮤직비디오 · 3분 16초 · 2026', 'Music video · 3:16 · 2026'),
    desc: l(
      '버추얼 AI 인플루언서 온서의 겨울 전곡 뮤직비디오. 일본어판 「初雪が降ったら」도 함께 제작했습니다.',
      "A full-length winter music video for virtual AI influencer Onseo, also produced in Japanese as '初雪が降ったら'.",
    ),
    role: l('곡 제작 · 콘티 · AI 영상 제작 · 편집', 'Song production · storyboard · AI video · editing'),
    href: LINKS.projectvWorks,
  },
  {
    id: 'gangnam',
    aspect: '9:16',
    source: { kind: 'file', src: asset('video/gangnam.mp4') },
    poster: asset('video/gangnam.jpg'),
    title: l('그곳은 이미, 여기 강남', "It's Already Here, Gangnam"),
    meta: l('강남구 홍보 숏폼 · 82초', 'Gangnam promo short · 82 s'),
    desc: l(
      '로봇 실증, 배달 로봇, AI 창구, 자율주행 — 강남구의 미래 도시 정책을 주민의 하루로 풀어낸 숏폼.',
      "Gangnam's future-city policies — robot trials, delivery robots, an AI service desk, self-driving — told as one resident's day.",
    ),
    badge: l('장려상 · 강남구청장상', "Encouragement Award · Gangnam Mayor's Award"),
  },
  {
    id: 'onseo-hanbok',
    aspect: '9:16',
    source: { kind: 'file', src: 'https://project-v.org/selected-works/onseo-model-r04.mp4' },
    poster: asset('video/onseo-hanbok.jpg'),
    title: l('온서 한복 모델 필름', 'Onseo in hanbok'),
    meta: l('모델 필름 · 28초', 'Model film · 28 s'),
    desc: l('버추얼 AI 인플루언서가 입는 한복 화보.', 'A hanbok lookbook worn by a virtual AI influencer.'),
  },
  {
    id: 'daseol-fashion',
    aspect: '9:16',
    source: { kind: 'file', src: 'https://project-v.org/selected-works/daseol-model-v08.mp4' },
    poster: asset('video/daseol-fashion.jpg'),
    title: l('다설 패션 모델 필름', 'Daseol in colour'),
    meta: l('모델 필름 · 28초', 'Model film · 28 s'),
    desc: l('패션·음악 캐릭터 다설의 컬러 화보.', 'A colour lookbook for Daseol, the fashion and music character.'),
  },
  {
    id: 'chocolate',
    aspect: '9:16',
    source: { kind: 'file', src: 'https://video.project-v.org/media/v21-20261124-five-ad-chocolate.mp4' },
    poster: asset('video/chocolate.jpg'),
    title: l('여섯 폭 산수 초콜릿', 'Six-Panel Landscape Chocolate'),
    meta: l('제품 필름 · 15초', 'Product film · 15 s'),
    desc: l('서림 굿즈 시안을 위한 제품 광고 예시.', 'A sample product ad for a SEORIM goods concept.'),
  },
];

/** Work listed without a player — results pending, client consent pending, or part of a larger submission. */
export const VIDEO_ENTRIES: readonly VideoEntry[] = [
  {
    date: '2026.11',
    title: l('협업 홍보 숏폼 9편', 'Nine collaboration promo shorts'),
    desc: l(
      '모두의 창업 진출 기업과 소상공인 5곳의 제품·서비스 소개 세로 숏폼. 기획, AI 영상, 편집, 자막, 음악까지 한 편으로 완성.',
      'Vertical shorts introducing products and services for five startups and small businesses — planning, AI video, editing, subtitles and music in one package.',
    ),
  },
  {
    date: '2026.11',
    title: l('「The Line」 — 제2회 메디컬코리아 국제의료광고제 출품', "'The Line' — 2nd Medical Korea International Healthcare Ad Festival entry"),
    desc: l(
      '외국인 환자가 한국 의료를 찾아오는 길을 한 줄의 선으로 그린 56초 광고. 영어 나레이션, 한국어 자막.',
      "A 56-second ad that draws an international patient's path to Korean healthcare as a single line. English narration, Korean subtitles.",
    ),
  },
  {
    date: '2026.11',
    title: l('문경 출사동이 AI 관광 홍보영상 출품', 'Mungyeong AI tourism film entry'),
    desc: l(
      '문경새재, 철로자전거, 출렁다리, 활공랜드를 3D 캐릭터 여행으로 엮은 61초 영상.',
      'A 61-second 3D-character journey through Mungyeong Saejae, the rail bike, the suspension bridge and the paragliding park.',
    ),
  },
  {
    date: '2026.10',
    title: l('탈ON 본선 발표영상', 'TalOn final-round pitch film'),
    desc: l(
      '소담 뮤직비디오 1분 32초와 실제 앱 시연 3분 5초로 구성한 5분 발표영상 — 안동 창업경진대회 장려상.',
      'A five-minute pitch film: a 1:32 Sodam music video followed by a 3:05 live app demo — Encouragement Award, Andong Startup Competition.',
    ),
  },
  {
    date: '2026.09',
    title: l('웹툰 「이음이랑, 강남 하루」 · 「재활용, 다시 보다」', "Webtoon 'A Day in Gangnam with Ieum' · 'Recycling, Seen Again'"),
    desc: l(
      '강남 공모전에 함께 낸 10컷 웹툰, 제10회 GR 홍보 공모전에 낸 25초 세로 숏폼.',
      'A 10-panel webtoon submitted alongside the Gangnam short, and a 25-second vertical short for the 10th GR promotion contest.',
    ),
  },
];

// ---------------------------------------------------------------------------
// 02 · Experience (newest first) + national R&D projects
// ---------------------------------------------------------------------------

export const EXPERIENCE: readonly Experience[] = [
  {
    period: '2026.08 –',
    role: l('대표', 'Founder'),
    org: l('Project V · 서림(SEORIM)', 'Project V · SEORIM'),
    desc: l(
      'AI 영상·버추얼 AI 인플루언서 1인 스튜디오. 숏폼·뮤직비디오·브랜드 필름을 기획부터 AI 이미지·영상·음악 제작, 편집·자막·나레이션, 다국어판, 게시까지 직접 수행 — 2차 모두의 창업 참여',
      'A one-person studio for AI films and virtual AI influencers. Takes shorts, music videos and brand films from planning through AI image, video and music generation, editing, subtitles and narration, localisation and release — in the 2nd Modu-ui Changeop (모두의 창업) programme',
    ),
  },
  {
    period: '2024.06 – 2024.11',
    role: l('AI Researcher', 'AI Researcher'),
    org: l('Synerin', 'Synerin'),
    desc: l(
      'LLM 기반 의료 질의응답(RAG) 시스템 연구, 디지털 헬스케어 임베디드 모델 개발',
      'Research on an LLM-based medical question-answering (RAG) system; embedded model development for digital healthcare',
    ),
  },
  {
    period: '2022.03 – 2024.06',
    role: l('석사연구원', 'M.S. Researcher'),
    org: l('상명대학교', 'Sangmyung University'),
    desc: l(
      '무인 로봇 카페 음성 주문 시스템 설계·구현, 시계열 기반 자연환기 예측 연구 — SCI 3편 (제1저자 2편)',
      'Designed and built the voice-ordering system for an unmanned robot café; time-series research on natural-ventilation prediction — 3 SCI papers (2 first-author)',
    ),
  },
  {
    period: '2018.03 – 2022.02',
    role: l('학부연구원', 'Undergraduate Researcher'),
    org: l('상명대학교', 'Sangmyung University'),
    desc: l(
      '변압기 음향 진단 연구(SCI 제1저자, Sensors), 임상시험 NLP·의료 데이터 분석, 추천 시스템 개발',
      'Acoustic transformer-diagnosis research (first-author SCI, Sensors); clinical-trial NLP and medical data analysis; recommender-system development',
    ),
  },
];

export const NATIONAL_PROJECTS: readonly NationalProject[] = [
  {
    title: l(
      '초거대 AI 기반 완전 무인 드라이브 스루 로봇 카페 시스템 개발',
      'Development of a fully unmanned drive-through robot café system based on hyperscale AI',
    ),
    desc: l(
      'LLM과 음성 인식을 활용한 주문 시스템 설계 및 연구 수행 — KCI 논문 1편 공동저자 게재',
      'Designed and researched an ordering system built on LLMs and speech recognition — co-authored 1 KCI paper',
    ),
  },
  {
    title: l(
      '시계열 데이터를 이용한 건물 자연환기량 예측 모델 개발',
      'Development of a building natural-ventilation-rate prediction model from time-series data',
    ),
    desc: l('SCI급 논문 3편 저자 참여 (제1저자 2편)', 'Authored 3 SCI papers (2 first-author)'),
  },
  {
    title: l(
      '임상 유전체·임상시험 빅데이터 기반 암 진단 및 치료 지원 전문가 서비스 연구',
      'Expert-service research for cancer diagnosis and treatment support using clinical-genomics and clinical-trial big data',
    ),
    desc: l(
      '임상시험 적격성 판독 NLP 시스템 설계 및 실험',
      'Designed and tested an NLP system for clinical-trial eligibility screening',
    ),
  },
  {
    title: l(
      '라이프로그 및 임상 데이터를 활용한 딥러닝 모델 연구',
      'Deep-learning model research using lifelog and clinical data',
    ),
    desc: l(
      '콜레스테롤 예측, 결측 데이터 보간 등 의료 AI 모델 개발',
      'Developed medical AI models for cholesterol prediction and missing-data imputation',
    ),
  },
  {
    title: l(
      '임상 전문용어 기반 자연어처리(NLP) 시스템 설계',
      'Design of a natural-language-processing (NLP) system based on clinical terminology',
    ),
    desc: l(
      'BERT 기반 임상시험 자격요건 판독 — 정확도 96%+',
      'BERT-based clinical-trial eligibility screening — 96%+ accuracy',
    ),
  },
  {
    title: l(
      '소리 데이터를 활용한 변압기 고장 진단 모델 개발',
      'Development of a transformer fault-diagnosis model from sound data',
    ),
    desc: l('SCI급 논문 1편 제1저자 게재 (Sensors)', 'Published 1 first-author SCI paper (Sensors)'),
  },
];

// ---------------------------------------------------------------------------
// 04 · Publications
// ---------------------------------------------------------------------------

/** SCI(E) journal papers, newest first. Titles are identical in both languages. */
export const PAPERS_SCI: readonly SciPaper[] = [
  {
    title: 'Augmenting Knowledge for Individual NVR Prediction in Different Spatial and Temporal Cross-Building Environments',
    journal: 'Electronics',
    year: '2024',
    role: 'first',
    category: l('일반화 · 도메인 적응', 'Generalization · domain adaptation'),
    summary: l(
      '공간·시간이 다른 건물 간(Cross-Building) 환경에서 자연환기량 예측 모델의 지식 공유 방법을 연구. 전이학습과 앙상블 기반 지식 증강으로 개별 건물 환경에 맞는 일반화 성능을 개선.',
      'Studies how natural-ventilation-rate prediction models can share knowledge across buildings that differ in space and time. Transfer learning and ensemble-based knowledge augmentation improve generalization to each individual building.',
    ),
    doi: DOI.electronics2024Augmenting,
  },
  {
    title: 'Time Series Prediction Methodology and Ensemble Model Using Real-World Data',
    journal: 'Electronics',
    year: '2023',
    role: 'first',
    category: l('시계열 예측', 'Time-series forecasting'),
    summary: l(
      'IoT 환경의 실측 전력 데이터를 대상으로 한 시계열 예측 방법론. 전통 기법과 딥러닝 모델을 결합한 앙상블 설계로 소규모 부하의 큰 변동성에도 안정적인 장기 예측 성능을 확보.',
      'A time-series forecasting methodology for real-world IoT power data. An ensemble that combines classical techniques with deep-learning models delivers stable long-horizon forecasts despite the high volatility of small loads.',
    ),
    doi: DOI.electronics2023TimeSeries,
  },
  {
    title: 'Deep-Learning-Based Natural Ventilation Rate Prediction with Auxiliary Data in Mismeasurement Sensing Environments',
    journal: 'Electronics',
    year: '2023',
    role: 'co',
    category: l('시계열 예측', 'Time-series forecasting'),
    summary: l(
      '센서 오측정이 발생하는 환경에서 차압·바람·온습도 등 IoT 데이터를 이용한 자연환기량 예측. 보조 데이터(Auxiliary Data)를 활용해 오측정 구간에서도 신뢰도 높은 예측을 유지.',
      'Predicts natural ventilation rate from IoT data — differential pressure, wind, temperature and humidity — in environments where sensors mismeasure. Auxiliary data keeps predictions reliable even through mismeasured intervals.',
    ),
    doi: DOI.electronics2023Nvr,
  },
  {
    title: 'Power Transformer Voltages Classification with Acoustic Signal in Various Noisy Environments',
    journal: 'Sensors',
    year: '2022',
    role: 'first',
    category: l('음향 · 신호처리', 'Acoustics · signal processing'),
    summary: l(
      '실환경 소음 속에서 변압기의 음향 신호만으로 이상 전압 상태를 분류. 멜-스펙트로그램 변환과 U-Net 기반 노이즈 억제, CNN 분류를 결합해 다양한 소음 환경에서도 94% 이상의 분류 정확도를 달성.',
      'Classifies abnormal voltage states of a power transformer from its acoustic signal alone, amid real-world noise. Mel-spectrogram conversion, U-Net noise suppression and CNN classification together reach over 94% accuracy across varied noisy environments.',
    ),
    doi: DOI.sensors2022,
  },
];

const CAT = {
  voice: l('음성 주문 시스템', 'Voice ordering system'),
  acoustic: l('음향 · 신호처리', 'Acoustics · signal processing'),
  medicalAi: l('의료 AI', 'Medical AI'),
  medicalNlp: l('의료 NLP', 'Medical NLP'),
} as const;

/** Domestic papers (KCI · conference · thesis), newest first — 12 entries. */
export const PAPERS_DOMESTIC: readonly DomesticPaper[] = [
  {
    title: '빠른 응답을 위한 규칙 기반 무인 커피 음성 주문 시스템',
    titleEn: 'A Rule-Based Unmanned Coffee Voice-Ordering System for Fast Response',
    venue: l('KIISE Transactions on Computing Practices (KCI)', 'KIISE Transactions on Computing Practices (KCI)'),
    year: '2025',
    kind: 'KCI',
    category: CAT.voice,
    summary: l(
      '규칙 기반 98% vs LLM 93.2% 정확도, 처리 속도 최대 약 5만 배 개선 · CER 76.19% 개선',
      'Rule-based 98% vs. LLM 93.2% accuracy; up to ~50,000× faster processing · CER improved by 76.19%',
    ),
    link: DOI.kci2025,
  },
  {
    title: '드라이브 스루 환경에서 규칙 기반 무인 커피 주문 시스템',
    titleEn: 'A Rule-Based Unmanned Coffee Ordering System for Drive-Through Environments',
    venue: l('한국컴퓨터종합학술대회 (KCC)', 'KIISE Korea Computer Congress (KCC)'),
    year: '2024',
    kind: 'conference',
    category: CAT.voice,
    award: l('우수발표논문상', 'Outstanding Presentation Paper Award'),
    summary: l(
      '규칙 기반 98.7% vs LLM 97.5% 정확도, 순방향 추론으로 처리 속도 약 7천 배 개선',
      'Rule-based 98.7% vs. LLM 97.5% accuracy; forward-chaining inference runs ~7,000× faster',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11861831',
  },
  {
    title: '잡음에 강한 딥러닝 모델을 적용한 음향 신호를 이용한 변압기의 이상전압 상태 분류',
    titleEn: 'Classification of Abnormal Voltage States in Transformers from Acoustic Signals Using a Noise-Robust Deep-Learning Model',
    venue: l('상명대학교 석사학위논문', 'M.S. thesis, Sangmyung University'),
    year: '2024',
    kind: 'thesis',
    category: CAT.acoustic,
    summary: l(
      'U-Net 노이즈 억제 + CNN 분류로 실환경 소음 속 94%+ 분류 정확도',
      'U-Net noise suppression + CNN classification: 94%+ accuracy under real-world noise',
    ),
    link: 'https://dl.nanet.go.kr/search/searchInnerDetail.do?controlNo=KDMT12025000007089',
  },
  {
    title: '임베디드 환경에서 딥러닝 기반 디지털 헬스케어 시스템의 성능 비교: Jetson TX2 NX와 Raspberry Pi 4',
    titleEn: 'Performance Comparison of Deep-Learning-Based Digital Healthcare Systems in Embedded Environments: Jetson TX2 NX vs. Raspberry Pi 4',
    venue: l('한국정보기술학회 추계 종합학술대회', 'KIIT Autumn Conference'),
    year: '2023',
    kind: 'conference',
    category: CAT.medicalAi,
    summary: l(
      'MediaPipe 기반 비대칭·보행 진단, Jetson TX2 NX가 최대 25초 더 빠른 수행 속도',
      'MediaPipe-based asymmetry and gait diagnosis; the Jetson TX2 NX runs up to 25 seconds faster',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11652270',
  },
  {
    title: '질병 이력의 자연어 분석 기반 임상시험 참여 자격요건 판단',
    titleEn: 'Determining Clinical-Trial Eligibility through Natural-Language Analysis of Disease History',
    venue: l('한국통신학회 하계종합학술발표회', 'KICS Summer Conference'),
    year: '2022',
    kind: 'conference',
    category: CAT.medicalNlp,
    summary: l(
      '포함/배제 조건 BERT 이중 처리 — 예측 정확도 96.02% (제2형 당뇨병)',
      'Dual BERT processing of inclusion/exclusion criteria — 96.02% prediction accuracy (type 2 diabetes)',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11108383',
  },
  {
    title: '임상시험 참여의 적격성 판독을 위한 NLP 기반 전문가 시스템',
    titleEn: 'An NLP-Based Expert System for Clinical-Trial Eligibility Screening',
    venue: l('한국컴퓨터종합학술대회 (KCC)', 'KIISE Korea Computer Congress (KCC)'),
    year: '2022',
    kind: 'conference',
    category: CAT.medicalNlp,
    summary: l(
      '자동 생성 규칙이 실제 규정과 일치하는 정확도 평균 99.03%',
      'Auto-generated rules match the actual protocol criteria with 99.03% average accuracy',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11121486',
  },
  {
    title: '준지도학습 기반 LDL-콜레스테롤 예측의 정확도 개선',
    titleEn: 'Improving LDL-Cholesterol Prediction Accuracy with Semi-Supervised Learning',
    venue: l('ASK 학술발표대회 (한국정보처리학회)', 'KIPS ASK Conference'),
    year: '2022',
    kind: 'conference',
    category: CAT.medicalAi,
    summary: l(
      '혈액 예측 정보 활용 시 71.4% 정확도 — 신체 계측만 사용 대비 4.4%p 개선',
      '71.4% accuracy using predicted blood values — 4.4 pp higher than anthropometric features alone',
    ),
    link: 'https://kiss.kstudy.com/Detail/Ar?key=3957914',
  },
  {
    title: 'U-net 기반 멜-스펙트로그램을 이용한 배전용 변압기의 배경 소리 제거',
    titleEn: 'Background-Sound Removal for Distribution Transformers Using a U-Net on Mel-Spectrograms',
    venue: l('한국컴퓨터종합학술대회 (KCC)', 'KIISE Korea Computer Congress (KCC)'),
    year: '2021',
    kind: 'conference',
    category: CAT.acoustic,
    first: true,
    summary: l(
      '멜-스펙트로그램 U-Net으로 실환경 배경 소음 제거 파이프라인 제안',
      'Proposes a mel-spectrogram U-Net pipeline for removing real-world background noise',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10583482',
  },
  {
    title: '이상지질혈증 연관 인자를 활용한 얕은 학습 기반 HDL-콜레스테롤 예측',
    titleEn: 'Shallow-Learning HDL-Cholesterol Prediction Using Dyslipidemia-Related Factors',
    venue: l('한국소프트웨어종합학술대회 (KSC)', 'KIISE Korea Software Congress (KSC)'),
    year: '2021',
    kind: 'conference',
    category: CAT.medicalAi,
    summary: l(
      '비침습 인자만으로 70.8% 정확도 — 전체 특징 사용 대비 5.5%p 개선',
      '70.8% accuracy from non-invasive factors alone — 5.5 pp higher than using every feature',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE11036090',
  },
  {
    title: '고지혈증 진단의 기계학습 정확도 개선을 위한 중요 임상데이터 특징 선택',
    titleEn: 'Selecting Key Clinical Features to Improve Machine-Learning Accuracy in Hyperlipidemia Diagnosis',
    venue: l('한국통신학회 학술대회', 'KICS Conference'),
    year: '2021',
    kind: 'conference',
    category: CAT.medicalAi,
    summary: l(
      '25개 중 10개 중요 특징 선별로 최대 13.3% 정확도 개선',
      'Selecting 10 key features out of 25 improves accuracy by up to 13.3%',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10587556',
  },
  {
    title: '소리 정보를 이용한 배전용 변압기의 이상 전압 탐지',
    titleEn: 'Detecting Abnormal Voltage in Distribution Transformers from Sound',
    venue: l('한국소프트웨어종합학술대회 (KSC)', 'KIISE Korea Software Congress (KSC)'),
    year: '2020',
    kind: 'conference',
    category: CAT.acoustic,
    first: true,
    summary: l(
      '소리 정보만으로 배전용 변압기 이상 전압 탐지 가능성 검증',
      'Validates that abnormal transformer voltage can be detected from sound alone',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10529936',
  },
  {
    title: '딥러닝 기반 의료 설문 결측 데이터 보간',
    titleEn: 'Deep-Learning-Based Imputation of Missing Data in Medical Questionnaires',
    venue: l('한국소프트웨어종합학술대회 (KSC)', 'KIISE Korea Software Congress (KSC)'),
    year: '2020',
    kind: 'conference',
    category: CAT.medicalAi,
    summary: l(
      'DAE 기반 복원으로 결측 40% 환경에서 약 10%p 정확도 개선',
      'DAE-based reconstruction improves accuracy by ~10 pp with 40% of the data missing',
    ),
    link: 'https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE10530029',
  },
];

// ---------------------------------------------------------------------------
// 05 · Awards (newest first, 6) & press (1)
// ---------------------------------------------------------------------------

export const AWARDS: readonly Award[] = [
  {
    // Official finalist notice 2026-11-30; public check until 12-09, ceremony 12-10. Flip `pending` once confirmed.
    id: 'mois-ai-video-2026',
    year: '2026',
    tier: l('한국지역정보개발원장 표창', "KLID President's Commendation"),
    event: l('청년들이 만드는 첨단 공공서비스 AI영상 공모전', 'Youth Advanced Public Service AI Video Contest'),
    detail: l(
      '「길을 여는 초록 신호」 — 경북 상주시 긴급차량 우선신호시스템을 설명한 180초 공공서비스 영상',
      "'The Green Signal That Clears the Way' — a 180-second film on Sangju's emergency-vehicle signal priority",
    ),
    org: l('행정안전부 · 한국지역정보개발원', 'Ministry of the Interior and Safety · KLID'),
    date: l('2026.12', '2026.12'),
    href: 'https://www.klid.or.kr/open/selectBoardDetail.do?PID=notice&bbsSeq=13857',
    hrefLabel: l('발표 공지', 'Notice'),
    pending: true,
  },
  {
    id: 'andong-2026',
    year: '2026',
    tier: l('장려상 (안동형일자리사업단장상)', 'Encouragement Award'),
    event: l('2026 안동 창업경진대회 · 예비창업자 부문', '2026 Andong Startup Competition · pre-founder track'),
    detail: l(
      "'탈ON' — 하회탈을 바꿔 쓰며 안동을 들려주는 AI 이야기 도깨비 · 본선 16팀",
      "'TalOn' — an AI storytelling dokkaebi that guides visitors around Andong through Hahoe masks · 16 finalist teams",
    ),
    org: l('안동시 · 국립경국대학교 안동형일자리사업단', 'Andong City · Gyeongkuk National University'),
    date: l('2026.11.06', '2026.11.06'),
    href: 'https://www.anewsa.com/detail.php?number=3216615',
    hrefLabel: l('기사', 'Article'),
  },
  {
    id: 'gangnam-2026',
    year: '2026',
    tier: l('장려상 (강남구청장상)', "Encouragement Award (Gangnam Mayor's Award)"),
    event: l('2026 강남 대전환!! AI 홍보콘텐츠 공모전 · 숏폼', '2026 Gangnam Great Transformation AI Promo Contest · short-form'),
    detail: l(
      '「그곳은 이미, 여기 강남」 — 강남구 미래 도시 정책을 주민의 하루로 풀어낸 82초 세로 숏폼',
      "'It's Already Here, Gangnam' — an 82-second vertical short on Gangnam's future-city policies",
    ),
    org: l('서울특별시 강남구', 'Gangnam-gu, Seoul'),
    date: l('2026.11.05', '2026.11.05'),
    href: 'https://www.gangnam.go.kr/notice/view.do?not_ancmt_mgt_no=65866&mid=ID05_040201',
    hrefLabel: l('수상작 발표', 'Results'),
    extra: { label: l('영상 보기', 'Watch'), href: '#video-gangnam' },
  },
  {
    id: 'lh-compas-2026',
    year: '2026',
    tier: l('우수상 (LH사장상)', "Excellence Award (LH President's Award)"),
    event: l('2026 LH COMPAS 국토도시 데이터 분석 공모전', '2026 LH COMPAS Urban Data Analysis Competition'),
    detail: l(
      "'더위회피소' — 폭염 대응 우선관리지역 도출, 그늘 경로·더위회피 보행 동선 설계 및 웹 구현 · 100팀 참여",
      "'Heat Shelter' — heat-vulnerability priority areas, shaded-route pedestrian design and a web app · 100 teams",
    ),
    org: l('한국토지주택공사(LH)', 'Korea Land & Housing Corporation (LH)'),
    date: l('2026.07.01 – 08.12', '2026.07.01 – 08.12'),
    href: 'https://compas.lh.or.kr/subj/competition/info?subjNo=SBJ_2606_002',
    hrefLabel: l('공모전 페이지', 'Competition page'),
  },
  {
    id: 'blaybus-2026',
    year: '2026',
    tier: l('최우수상', 'First Prize'),
    event: l('2026 스타트업 영그라운드 MVP 개발 해커톤', '2026 Startup Young Ground MVP Development Hackathon'),
    detail: l(
      "팀 '무궁화' — 실제 창업 팀의 아이디어를 웹 MVP로 구현·시연",
      "Team 'Mugunghwa' (무궁화) — a web MVP built and demoed from a real startup team's idea",
    ),
    org: l('강동구청년해냄센터 · 블레이버스(Blaybus)', 'Gangdong Youth Haenaem Center · Blaybus'),
    date: l('2026.08.01 – 08.20', '2026.08.01 – 08.20'),
    href: 'https://www.allforyoung.com/posts/84640',
    hrefLabel: l('공고 페이지', 'Event notice'),
  },
  {
    id: 'impact-2026',
    year: '2026',
    tier: l('3위', '3rd place'),
    event: l('AI 임팩트 프로젝트 해커톤', 'AI Impact Project Hackathon'),
    detail: l(
      "팀 '그린 캠퍼스' — 캠퍼스 쓰레기 문제를 학생 단기 알바 매칭으로 해결하는 '캠퍼스루프' 웹 서비스",
      "Team 'Green Campus' — 'CampusLoop', a web service matching students to short-term campus clean-up jobs",
    ),
    org: l('루트임팩트', 'Root Impact'),
    date: l('2026.07 · 헤이그라운드 성수', '2026.07 · Heyground Seongsu'),
    href: 'https://www.aipostkorea.com/news/articleView.html?idxno=12535',
    hrefLabel: l('기사', 'Article'),
    extra: { label: l('캠퍼스루프 웹', 'CampusLoop web'), href: 'https://campusloop.replit.app/' },
    pending: false,
  },
  {
    id: 'sesac-2024',
    year: '2024',
    tier: l('최우수상 (서울시장상)', "First Prize (Seoul Mayor's Award)"),
    event: l('2024 새싹(SeSAC) 해커톤', '2024 SeSAC Hackathon (새싹 해커톤)'),
    detail: l("다국어 LLM AICC '소리소리'", "'SoriSori' (소리소리), a multilingual LLM AI contact center"),
    org: l('서울경제진흥원(SBA)', 'Seoul Business Agency (SBA)'),
    date: l('2024.08', '2024.08'),
    href: 'https://www.yna.co.kr/view/AKR20240802119700004',
    hrefLabel: l('기사', 'Article'),
  },
  {
    id: 'kcc-2024',
    year: '2024',
    tier: l('우수발표논문상', 'Outstanding Presentation Paper Award'),
    event: l('한국정보과학회 KCC 2024', 'KIISE Korea Computer Congress 2024'),
    detail: l(
      '드라이브 스루 환경에서 규칙 기반 무인 커피 주문 시스템',
      'Rule-based unmanned coffee ordering system for drive-through environments',
    ),
    org: l('한국정보과학회', 'KIISE'),
    date: l('2024.06', '2024.06'),
    href: 'https://www.jbnews.com/news/articleView.html?idxno=1453496',
    hrefLabel: l('기사', 'Article'),
  },
  {
    id: 'postech-2022',
    year: '2022',
    tier: l('우수상', 'Excellence Award'),
    event: l(
      '2022 POSTECH X DERShare OIBC 태양광 발전량 예측 경진대회',
      '2022 POSTECH x DERShare OIBC Solar Power Forecasting Competition',
    ),
    org: l('POSTECH · H에너지', 'POSTECH · H-Energy'),
    date: l('2022 (보도 2023.03)', '2022 (press 2023.03)'),
    href: 'https://www.dynews1.com/news/articleView.html?idxno=558867',
    hrefLabel: l('기사', 'Article'),
  },
];

export const PRESS: readonly PressItem[] = [
  {
    date: '2023.11',
    label: l('서울 카페쇼 로봇 바리스타 시연', 'Robot barista demo at Seoul Cafe Show'),
    desc: l(
      '직접 개발한 무인 음성 주문 시스템을 서울 카페쇼 현장에서 시연',
      'Demonstrated the self-built unmanned voice-ordering system live at Seoul Cafe Show',
    ),
    href: 'https://www.yna.co.kr/view/PYH20231108109500013',
    hrefLabel: l('연합뉴스 화보', 'Yonhap photo story'),
  },
];

// ---------------------------------------------------------------------------
// UI strings (filled by Task 1). Components use UI.<key>; placeholders use {name}.
// ---------------------------------------------------------------------------

export const UI = {
  // header
  navAbout: l('연구 철학', 'Philosophy'),
  navExperience: l('이력', 'Experience'),
  navProjectV: l('Project V', 'Project V'),
  navVideo: l('영상', 'Films'),
  navWork: l('연구·개발', 'R&D'),
  navPublications: l('논문', 'Publications'),
  navAwards: l('수상', 'Awards'),
  navContact: l('연락', 'Contact'),
  navAriaLabel: l('섹션', 'Sections'),
  headerDemo: l('Live Demo', 'Live Demo'),
  langToggleLabel: l('EN', 'KO'),
  langToggleAria: l('English', '한국어'),
  emailAria: l('이메일 보내기', 'Send an email'),
  githubAria: l('GitHub 프로필', 'GitHub profile'),
  instagramAria: l('Instagram 프로필', 'Instagram profile'),
  scholarAria: l('Google Scholar 프로필', 'Google Scholar profile'),
  skipToContent: l('본문으로 건너뛰기', 'Skip to content'),

  // hero
  heroEmail: l('이메일 보내기', 'Email me'),
  heroDemo: l('라이브 데모 10개 열기', 'Open 10 live demos'),

  // section titles
  secAbout: l('연구 철학', 'Research philosophy'),
  secExperience: l('이력', 'Experience'),
  secProjectV: l('Project V', 'Project V'),
  secVideo: l('AI 영상', 'AI films'),
  secWork: l('연구·개발 작업', 'Research & engineering'),
  secPublications: l('논문', 'Publications'),
  secAwards: l('수상과 기록', 'Awards & press'),
  secContact: l('연락', 'Contact'),

  // about
  aboutFieldsHeading: l('연구 → 실제 적용', 'Research → reality'),
  aboutFieldsIntro: l('네 개의 연구 분야가 각각 실제로 동작하는 시스템으로 이어졌습니다.', 'Each of four research areas became a working system.'),
  aboutStackHeading: l('기술 스택', 'Tech stack'),

  // experience
  nationalHeading: l('국가과제 참여 이력', 'National R&D projects'),
  nationalIntro: l('6개 국가 연구과제에 참여하며 연구를 논문과 실제 시스템으로 완결했습니다.', 'Six national research projects, each closed out as papers and working systems.'),

  // project v
  pvIntro: l('버추얼 AI 인플루언서와 AI 영상을 만드는 1인 스튜디오.', 'A one-person studio for virtual AI influencers and AI films.'),
  pvVisit: l('project-v.org 열기', 'Visit project-v.org'),
  pvSiteAlt: l('서림 공식 사이트 project-v.org 첫 화면', 'The SEORIM home page at project-v.org'),
  pvSiteCaption: l('project-v.org — 서림 공식 사이트', 'project-v.org — the SEORIM site'),
  pvProductsHeading: l('만드는 것', 'What the studio makes'),
  pvFlowHeading: l('버추얼 AI 인플루언서로 설계한 마케팅', 'Marketing built around virtual AI influencers'),
  pvFlowIntro: l(
    '캐릭터가 브랜드를 소개하고, 자체 채널이 모으고, 설문과 쿠폰으로 반응을 확인하는 구조.',
    'The cast introduces the brand, owned channels gather the audience, and surveys and coupons measure the response.',
  ),
  pvCastCaption: l(
    '온서(전통 문화·한복)와 다설(패션·음악) — 실사 · 그림 · 꼬마형 · 마스코트',
    'Onseo (heritage, hanbok) and Daseol (fashion, music) — realistic · illustrated · chibi · mascot',
  ),
  pvMilestonesHeading: l('걸어온 길', 'Milestones'),

  // video
  videoIntro: l(
    '기획부터 생성, 편집, 다국어판, 게시까지 혼자 끝내는 AI 영상.',
    'AI films taken from brief to generation, edit, localisation and release by one person.',
  ),
  videoWideHeading: l('뮤직비디오 · 공공 영상', 'Music videos & public-service films'),
  videoShortsHeading: l('숏폼 · 모델 필름 · 제품 필름', 'Shorts, model films & product films'),
  videoMoreHeading: l('그 밖의 작업', 'More work'),
  videoPlay: l('재생: {title}', 'Play: {title}'),
  videoRole: l('역할', 'Role'),
  videoWorkPage: l('작품 페이지', 'Work page'),
  videoAllWorks: l('project-v.org에서 전체 작품 보기', 'See every work on project-v.org'),

  // work
  workIntro: l(
    '음향 신호에서 LLM 서비스까지 — 실환경의 소음·결측·불확실성을 정면으로 다룬 대표 작업.',
    'From acoustic signals to LLM services: selected work that meets real-world noise, missing data and uncertainty head-on.',
  ),
  workResults: l('Results', 'Results'),
  workRoleStack: l('Role & Stack', 'Role & Stack'),
  workRelated: l('관련', 'Related'),

  // publications
  pubsSciHeading: l('SCI(E) 국제 학술지', 'SCI(E) journal papers'),
  pubsDomesticHeading: l('국내 논문', 'Domestic papers'),
  pubsSummarySci: l('SCI(E) {n}편 (제1저자 {f}편)', 'SCI(E) {n} papers ({f} first-author)'),
  pubsSummaryDomestic: l('국내 {n}편 (KCI {k} · 학회 {c} · 학위논문 {t})', '{n} domestic papers (KCI {k} · conference {c} · thesis {t})'),
  pubsScholar: l('Google Scholar', 'Google Scholar'),
  pubsMore: l('이전 논문 {n}편 더 보기 ({range})', 'Show {n} earlier papers ({range})'),
  pubsLess: l('접기', 'Collapse'),
  pubsFirstAuthor: l('제1저자', 'First author'),
  pubsCoAuthor: l('공동저자', 'Co-author'),
  pubsKindKCI: l('KCI', 'KCI'),
  pubsKindConference: l('학회', 'Conference'),
  pubsKindThesis: l('학위논문', 'Thesis'),
  pubsDoi: l('DOI', 'DOI'),
  pubsLink: l('링크', 'Link'),
  pubsOriginalTitle: l('원제', 'Original title'),
  pubsCountSuffix: l('{n}편', '{n} papers'),

  // awards
  awardsCount: l('수상 {n}건', '{n} awards'),
  awardsPending: l('(확인 중)', '(pending)'),
  pressHeading: l('기록', 'Press'),

  // contact / footer
  contactLine: l("Let's build something real.", "Let's build something real."),
  contactIntro: l(
    '연구 협업, 채용, AI 영상·캐릭터 협업 제안 모두 환영합니다.',
    'Open to research collaboration, hiring conversations, and AI film or character collaborations.',
  ),
  contactEmail: l('이메일', 'Email'),
  contactProjectV: l('Project V', 'Project V'),
  contactGithub: l('GitHub', 'GitHub'),
  contactInstagram: l('Instagram', 'Instagram'),
  contactDemo: l('라이브 데모', 'Live demos'),
  contactScholar: l('Google Scholar', 'Google Scholar'),
  footerUpdated: l('마지막 업데이트 2026.12', 'Last updated 2026.12'),
  footerBuilt: l('Vite · React · Tailwind · GitHub Pages', 'Vite · React · Tailwind · GitHub Pages'),
  footerRole: l('AI Researcher / Deep Learning Engineer', 'AI Researcher / Deep Learning Engineer'),
} as const satisfies Record<string, L>;

export type UiKey = keyof typeof UI;
