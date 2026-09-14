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

export type Lang = 'ko' | 'en';
export type L = Readonly<{ ko: string; en: string }>;
export type LL = Readonly<{ ko: readonly string[]; en: readonly string[] }>;

export const l = (ko: string, en: string): L => ({ ko, en });
export const ll = (ko: readonly string[], en: readonly string[]): LL => ({ ko, en });

// ---------------------------------------------------------------------------
// Identity & links (filled by Task 1)
// ---------------------------------------------------------------------------

export const LINKS = {
  email: 'mintai09@gmail.com',
  mailto: 'mailto:mintai09@gmail.com',
  phone: '010-7597-7501',
  phoneHref: 'tel:+821075977501',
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
  'Signal Processing',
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
  kicker: l('AI Researcher · Deep Learning Engineer · Cheonan, Korea', 'AI Researcher · Deep Learning Engineer · Cheonan, Korea'),
  tagline: {
    before: l('논문에 머무르지 않고 ', 'A hands-on researcher who does not stop at papers, but builds '),
    em: l('실제로 동작하는', 'AI services that actually work'),
    after: l(' AI 서비스를 만드는 실전형 연구자.', '.'),
  },
  photoAlt: l('김민태 프로필 사진', 'Portrait of Mintai Kim'),
  photoCaption: 'Mintai Kim · Cheonan, KR',
  location: l('천안, 대한민국', 'Cheonan, South Korea'),
};

/** Hero numbers. `value` is Latin-only (rendered in the display face); the label carries the unit. */
export const METRICS: readonly Metric[] = [
  { value: '6+', label: l('연구 경력(년)', 'years of research') },
  { value: '4', label: l('SCI(E) 논문', 'SCI(E) papers'), sub: l('제1저자 3편', '3 first-author') },
  { value: '12', label: l('국내 논문', 'domestic papers'), sub: l('KCI · 학회 · 학위논문', 'KCI · conference · thesis') },
  { value: '6', label: l('참여 국가과제', 'national R&D projects') },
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
    id: 'sorisori-aicc',
    eyebrow: '02 · INTENT → RAG',
    title: l('다국어 LLM AICC "소리소리"', 'Multilingual LLM AI contact center "SoriSori" (소리소리)'),
    subtitle: l('외국인 근로자 금융 처리', 'Banking services for foreign workers'),
    desc: l(
      '다국어 LLM 기반 의도 분석과 RAG 지식 검색을 활용한 Agent 단위 업무 흐름(인증·조회·처리) 자동화.',
      'Agent-level automation of banking workflows — authentication, inquiry and processing — driven by multilingual LLM intent analysis and RAG knowledge retrieval.',
    ),
    results: ll(
      ['응답 지연 75% 단축', '최우수상 · 서울시장상 (2024 새싹(SeSAC) 해커톤)'],
      ['75% lower response latency', "First Prize · Seoul Mayor's Award (2024 SeSAC Hackathon)"],
    ),
    role: l('시스템 아키텍처 설계 및 파이프라인 구현', 'System architecture design and pipeline implementation'),
    tech: ['LLM Intent Analysis', 'RAG', 'Agent Workflow'],
    motif: 'rag',
    links: [{ label: l('수상', 'Award'), href: '#awards-sesac-2024' }],
  },
  {
    id: 'medical-rag',
    eyebrow: '03 · RETRIEVAL-FIRST',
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
    eyebrow: '04 · MEL-SPECTROGRAM',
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
    eyebrow: '05 · FORECAST + ENSEMBLE',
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
    eyebrow: '06 · ESG / DASHBOARD',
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
// 02 · Experience (newest first) + national R&D projects
// ---------------------------------------------------------------------------

export const EXPERIENCE: readonly Experience[] = [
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
    id: 'blaybus-2026',
    year: '2026',
    tier: l('최우수상', 'First Prize'),
    event: l('제4회 2026 블레이버스 MVP 개발 해커톤', '4th Blaybus MVP Development Hackathon 2026'),
    detail: l(
      "팀 '무궁화' — 실제 창업 아이템 기획서 기반 10일 웹 MVP 구현·시연",
      "Team 'Mugunghwa' — a 10-day web MVP built and demoed from a real startup brief",
    ),
    org: l('어치브모먼트(Blaybus)', 'AchieveMoment (Blaybus)'),
    date: l('2026.02.01 – 02.12', '2026.02.01 – 02.12'),
    href: 'https://www.blaybus.com/activities/626/landing',
    hrefLabel: l('공식 페이지', 'Official page'),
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
  navWork: l('대표 작업', 'Work'),
  navPublications: l('논문', 'Publications'),
  navAwards: l('수상', 'Awards'),
  navContact: l('연락', 'Contact'),
  navAriaLabel: l('섹션', 'Sections'),
  headerDemo: l('Live Demo', 'Live Demo'),
  langToggleLabel: l('EN', 'KO'),
  langToggleAria: l('English', '한국어'),
  emailAria: l('이메일 보내기', 'Send an email'),
  githubAria: l('GitHub 프로필', 'GitHub profile'),
  skipToContent: l('본문으로 건너뛰기', 'Skip to content'),

  // hero
  heroEmail: l('이메일 보내기', 'Email me'),
  heroDemo: l('라이브 데모 10개 열기', 'Open 10 live demos'),

  // section titles
  secAbout: l('연구 철학', 'Research philosophy'),
  secExperience: l('이력', 'Experience'),
  secWork: l('대표 작업', 'Selected work'),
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
  contactIntro: l('연구 협업, 채용, 프로젝트 제안 모두 환영합니다.', 'Open to research collaboration, hiring conversations and project proposals.'),
  contactEmail: l('이메일', 'Email'),
  contactPhone: l('전화', 'Phone'),
  contactGithub: l('GitHub', 'GitHub'),
  contactInstagram: l('Instagram', 'Instagram'),
  contactDemo: l('라이브 데모', 'Live demos'),
  contactScholar: l('Google Scholar', 'Google Scholar'),
  footerUpdated: l('마지막 업데이트 2026.09', 'Last updated 2026.09'),
  footerBuilt: l('Vite · React · Tailwind · GitHub Pages', 'Vite · React · Tailwind · GitHub Pages'),
  footerRole: l('AI Researcher / Deep Learning Engineer', 'AI Researcher / Deep Learning Engineer'),
} as const satisfies Record<string, L>;

export type UiKey = keyof typeof UI;
