import React, { useState, useEffect } from 'react';
import profileImg from '@/assets/profile.jpg';
import { ExternalLink, Github, Mail, Phone, Instagram, ArrowRight, ArrowDown, ChevronDown, MonitorPlay } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/motion';
import ProjectGraphic, { type MotifKind } from '@/components/ProjectGraphic';

// --- DATA ---
const METRICS = [
  { label: '연구 경력', value: '6년+' },
  { label: 'SCI(E) 논문', value: '4편', sub: '(제1저자 3편)' },
  { label: '국내 논문', value: '12편', sub: '(KCI · 학회 · 학위논문)' },
  { label: '참여 국가과제', value: '6개' },
];

const KEYWORDS = ['LLM', 'Voice AI', 'Time-Series Forecasting', 'Medical AI', 'Signal Processing'];

const PROJECTS = [
  {
    id: '01',
    title: '무인 드라이브 스루 로봇 카페 음성 주문',
    subtitle: '초거대 AI 결합',
    desc: '차량 내 자연어 주문을 AI가 인지하여 메뉴/옵션을 확정하고 로봇에 전달하는 시스템. 소음 환경 대응을 위한 HotWord 트리거로 불필요한 LLM 호출을 최소화.',
    results: ['평균 응답 2초 이내', '주문 인식 정확도 90%+', 'KCI 논문 및 언론 보도'],
    role: '기획부터 아키텍처, 구현 전 과정 담당',
    tech: ['ChatGPT', 'HotWord', 'Google TTS'],
    motif: 'voice' as MotifKind,
    color: 'bg-[#0044FF]'
  },
  {
    id: '02',
    title: '다국어 LLM AICC "소리소리"',
    subtitle: '외국인 근로자 금융 처리',
    desc: '다국어 LLM 기반 의도 분석과 RAG 지식 검색을 활용한 Agent 단위 업무 흐름(인증·조회·처리) 자동화.',
    results: ['응답 지연 75% 단축', '서울시장상 수상 (SeSac 해커톤)'],
    role: '시스템 아키텍처 설계 및 파이프라인 구현',
    tech: ['LLM Intent Analysis', 'RAG', 'Agent Workflow'],
    motif: 'rag' as MotifKind,
    color: 'bg-[#FF3300]'
  },
  {
    id: '03',
    title: '의료 LLM 질의응답 시스템',
    subtitle: 'Synerin AI Research',
    desc: '환각(Hallucination) 현상을 감소시키기 위한 Retrieval 우선 설계 적용. 임상 의료진을 위한 높은 신뢰도의 응답 제공.',
    results: ['응답 신뢰도 대폭 향상', '실시간 API 서빙'],
    role: '의료 지식 RAG 파이프라인 설계',
    tech: ['LangChain', 'Vector DB', 'FastAPI', 'REST API'],
    motif: 'medical' as MotifKind,
    color: 'bg-black'
  },
  {
    id: '04',
    title: '소음 환경 변압기 음향 진단',
    subtitle: '실환경 노이즈에 강건한 신호처리 딥러닝',
    desc: '실제 소음이 섞인 변압기 음향 신호에서 이상 전압을 진단. Mel-Spectrogram 변환, U-Net 노이즈 억제, CNN 분류로 이어지는 파이프라인을 실측 테스트베드에서 검증.',
    results: ['소음 환경 94%+ 분류 정확도', 'SCI 제1저자 논문 (Sensors)'],
    role: '파이프라인 전체 설계 및 실험',
    tech: ['PyTorch', 'U-Net', 'CNN', 'Mel-Spectrogram'],
    motif: 'spectrogram' as MotifKind,
    color: 'bg-[#0044FF]'
  },
  {
    id: '05',
    title: '시계열 예측 & 앙상블',
    subtitle: '오측정(Mismeasurement) 환경 대응',
    desc: 'LSTM/GRU 기반 모델에 보조 데이터(Auxiliary Data)와 Bagging Ensemble 기법을 적용하여 현실 환경의 결측치 및 오측정에 강건한 모델 개발.',
    results: ['정확도 25% 개선', '실환경 장기 예측 98%+ 정확도', 'SCI 3편 게재 (Electronics, 제1저자 2편)'],
    role: '알고리즘 연구 및 모델 고도화',
    tech: ['LSTM/GRU', 'Bagging Ensemble', 'SHAP'],
    motif: 'timeseries' as MotifKind,
    color: 'bg-[#FF3300]'
  }
];

const EXPERIENCE = [
  {
    period: '2024.06 – 2024.11',
    role: 'AI Researcher',
    org: 'Synerin',
    desc: 'LLM 기반 의료 질의응답(RAG) 시스템 연구, 디지털 헬스케어 임베디드 모델 개발'
  },
  {
    period: '2022.03 – 2024.06',
    role: '석사연구원',
    org: '상명대학교',
    desc: '무인 로봇 카페 음성 주문 시스템 설계·구현, 시계열 기반 자연환기 예측 연구 — SCI 3편 (제1저자 2편)'
  },
  {
    period: '2018.03 – 2022.02',
    role: '학부연구원',
    org: '상명대학교',
    desc: '변압기 음향 진단 연구(SCI 제1저자, Sensors), 임상시험 NLP·의료 데이터 분석, 추천 시스템 개발'
  }
];

const PAPERS_SCI = [
  {
    title: 'Power Transformer Voltages Classification with Acoustic Signal in Various Noisy Environments',
    journal: 'Sensors',
    year: '2022',
    note: '제1저자',
    category: '음향 · 신호처리',
    summary: '실환경 소음 속에서 변압기의 음향 신호만으로 이상 전압 상태를 분류. 멜-스펙트로그램 변환과 U-Net 기반 노이즈 억제, CNN 분류를 결합해 다양한 소음 환경에서도 94% 이상의 분류 정확도를 달성.',
    doi: 'https://doi.org/10.3390/s22031248',
  },
  {
    title: 'Time Series Prediction Methodology and Ensemble Model Using Real-World Data',
    journal: 'Electronics',
    year: '2023',
    note: '제1저자',
    category: '시계열 예측',
    summary: 'IoT 환경의 실측 전력 데이터를 대상으로 한 시계열 예측 방법론. 전통 기법과 딥러닝 모델을 결합한 앙상블 설계로 소규모 부하의 큰 변동성에도 안정적인 장기 예측 성능을 확보.',
    doi: 'https://doi.org/10.3390/electronics12132811',
  },
  {
    title: 'Deep-Learning-Based Natural Ventilation Rate Prediction with Auxiliary Data in Mismeasurement Sensing Environments',
    journal: 'Electronics',
    year: '2023',
    note: '공동저자',
    category: '시계열 예측',
    summary: '센서 오측정이 발생하는 환경에서 차압·바람·온습도 등 IoT 데이터를 이용한 자연환기량 예측. 보조 데이터(Auxiliary Data)를 활용해 오측정 구간에서도 신뢰도 높은 예측을 유지.',
    doi: 'https://doi.org/10.3390/electronics12153294',
  },
  {
    title: 'Augmenting Knowledge for Individual NVR Prediction in Different Spatial and Temporal Cross-Building Environments',
    journal: 'Electronics',
    year: '2024',
    note: '제1저자',
    category: '일반화 · 도메인 적응',
    summary: '공간·시간이 다른 건물 간(Cross-Building) 환경에서 자연환기량 예측 모델의 지식 공유 방법을 연구. 전이학습과 앙상블 기반 지식 증강으로 개별 건물 환경에 맞는 일반화 성능을 개선.',
    doi: 'https://doi.org/10.3390/electronics13152901',
  },
];

const PAPERS_DOMESTIC = [
  { title: '빠른 응답을 위한 규칙 기반 무인 커피 음성 주문 시스템', venue: 'KIISE Transactions on Computing Practices (KCI)', year: '2025', category: '음성 주문 시스템', doi: 'https://doi.org/10.5626/ktcp.2025.31.4.172', summary: '규칙 기반 98% vs LLM 93.2% 정확도, 처리 속도 최대 약 5만 배 개선 · CER 76.19% 개선' },
  { title: '드라이브 스루 환경에서 규칙 기반 무인 커피 주문 시스템', venue: '한국컴퓨터종합학술대회 (KCC)', year: '2024', category: '음성 주문 시스템', summary: '규칙 기반 98.7% vs LLM 97.5% 정확도, 순방향 추론으로 처리 속도 약 7천 배 개선' },
  { title: '잡음에 강한 딥러닝 모델을 적용한 음향 신호를 이용한 변압기의 이상전압 상태 분류', venue: '상명대학교 석사학위논문', year: '2024', category: '음향 · 신호처리', summary: 'U-Net 노이즈 억제 + CNN 분류로 실환경 소음 속 94%+ 분류 정확도' },
  { title: '임베디드 환경에서 딥러닝 기반 디지털 헬스케어 시스템의 성능 비교: Jetson TX2 NX와 Raspberry Pi 4', venue: '한국정보기술학회 추계 종합학술대회', year: '2023', category: '의료 AI', summary: 'MediaPipe 기반 비대칭·보행 진단, Jetson TX2 NX가 최대 25초 더 빠른 수행 속도' },
  { title: '질병 이력의 자연어 분석 기반 임상시험 참여 자격요건 판단', venue: '한국통신학회 하계종합학술발표회', year: '2022', category: '의료 NLP', summary: '포함/배제 조건 BERT 이중 처리 — 예측 정확도 96.02% (제2형 당뇨병)' },
  { title: '임상시험 참여의 적격성 판독을 위한 NLP 기반 전문가 시스템', venue: '한국컴퓨터종합학술대회 (KCC)', year: '2022', category: '의료 NLP', summary: '자동 생성 규칙이 실제 규정과 일치하는 정확도 평균 99.03%' },
  { title: '준지도학습 기반 LDL-콜레스테롤 예측의 정확도 개선', venue: 'ASK 학술발표대회 (한국정보처리학회)', year: '2022', category: '의료 AI', summary: '혈액 예측 정보 활용 시 71.4% 정확도 — 신체 계측만 사용 대비 4.4%p 개선' },
  { title: 'U-net 기반 멜-스펙트로그램을 이용한 배전용 변압기의 배경 소리 제거', venue: '한국컴퓨터종합학술대회 (KCC)', year: '2021', category: '음향 · 신호처리', first: true, summary: '멜-스펙트로그램 U-Net으로 실환경 배경 소음 제거 파이프라인 제안' },
  { title: '이상지질혈증 연관 인자를 활용한 얕은 학습 기반 HDL-콜레스테롤 예측', venue: '한국소프트웨어종합학술대회 (KSC)', year: '2021', category: '의료 AI', summary: '비침습 인자만으로 70.8% 정확도 — 전체 특징 사용 대비 5.5%p 개선' },
  { title: '고지혈증 진단의 기계학습 정확도 개선을 위한 중요 임상데이터 특징 선택', venue: '국내 학술대회', year: '2021', category: '의료 AI', summary: '25개 중 10개 중요 특징 선별로 최대 13.3% 정확도 개선' },
  { title: '소리 정보를 이용한 배전용 변압기의 이상 전압 탐지', venue: '한국소프트웨어종합학술대회 (KSC)', year: '2020', category: '음향 · 신호처리', first: true, summary: '소리 정보만으로 배전용 변압기 이상 전압 탐지 가능성 검증' },
  { title: '딥러닝 기반 의료 설문 결측 데이터 보간', venue: '한국소프트웨어종합학술대회 (KSC)', year: '2020', category: '의료 AI', summary: 'DAE 기반 복원으로 결측 40% 환경에서 약 10%p 정확도 개선' },
];

const NATIONAL_PROJECTS = [
  { title: '초거대 AI 기반 완전 무인 드라이브 스루 로봇 카페 시스템 개발', desc: 'LLM과 음성 인식을 활용한 주문 시스템 설계 및 연구 수행 — KCI급 논문 1편 제1저자 게재' },
  { title: '시계열 데이터를 이용한 건물 자연환기량 예측 모델 개발', desc: 'SCI급 논문 3편 저자 참여 (제1저자 2편)' },
  { title: '임상 유전체·임상시험 빅데이터 기반 암 진단 및 치료 지원 전문가 서비스 연구', desc: '임상시험 적격성 판독 NLP 시스템 설계 및 실험' },
  { title: '라이프로그 및 임상 데이터를 활용한 딥러닝 모델 연구', desc: '콜레스테롤 예측, 결측 데이터 보간 등 의료 AI 모델 개발' },
  { title: '임상 전문용어 기반 자연어처리(NLP) 시스템 설계', desc: 'BERT 기반 임상시험 자격요건 판독 — 정확도 96%+' },
  { title: '소리 데이터를 활용한 변압기 고장 진단 모델 개발', desc: 'SCI급 논문 1편 제1저자 게재 (Sensors)' },
];

const FIELDS = [
  { field: '소리 인식', apps: ['무인 드라이브 스루 음성 주문 시스템', '소음 환경 변압기 이상 전압 진단'] },
  { field: '시계열 예측', apps: ['건물 자연환기량 예측 모델', '상업용 전력 소비 예측 (앙상블 98.4%)'] },
  { field: '의료 딥러닝', apps: ['비전 기반 디지털 헬스케어 시스템', '콜레스테롤 예측·결측 데이터 복원'] },
  { field: '자연어처리', apps: ['의학 지식 기반 LLM 질의응답 시스템', '임상시험 적격성 자동 판독'] },
];

const HIGHLIGHTS = [
  { label: '서울 카페쇼 로봇 바리스타 시연', desc: '직접 개발한 무인 음성 주문 시스템을 서울 카페쇼 현장에서 시연', href: 'https://www.yna.co.kr/view/PYH20231108109500013', linkLabel: '연합뉴스 화보' },
  { label: '2024 새싹 해커톤 우수상', desc: '다국어 LLM AICC "소리소리"로 새싹 해커톤에서 우수상 수상', href: 'https://www.yna.co.kr/view/AKR20240802119700004', linkLabel: '기사 보기' },
  { label: '2022 태양광 발전량 예측대회', desc: 'POSTECH 태양광 발전량 예측 경진대회 수상이 언론에 소개', href: 'https://www.dynews1.com/news/articleView.html?idxno=558867', linkLabel: '기사 보기' },
  { label: 'Google Scholar', desc: 'SCI(E) 4편 · 국내 12편 — 전체 논문 목록과 인용 현황', href: 'https://scholar.google.co.kr/citations?user=oE8MnboAAAAJ&hl=ko', linkLabel: '프로필 열기' },
];

const STACK = ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas/NumPy', 'LSTM/GRU', 'CNN', 'U-Net', 'Ensemble', 'STFT', 'Mel-Spectrogram', 'Noise Filtering', 'LLM/RAG', 'LangChain', 'Vector DB', 'FastAPI', 'Git', 'SHAP Explainability'];

// --- COMPONENTS ---

const DomesticPapers = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-8">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 border-4 border-foreground font-black uppercase tracking-wider text-sm hover:bg-foreground hover:text-background transition-colors duration-200"
        aria-expanded={open}
        data-testid="button-domestic-papers"
      >
        <span>국내 논문 전체 목록 ({PAPERS_DOMESTIC.length}편)</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-4 border-t-0 border-foreground divide-y-2 divide-foreground/10">
          {PAPERS_DOMESTIC.map((paper, i) => (
            <div key={i} className="p-4 flex flex-col gap-1" data-testid={`domestic-paper-${i}`}>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                <span className="bg-muted px-1.5 py-0.5">{paper.category}</span>
                <span className="text-muted-foreground">{paper.venue} · {paper.year}</span>
                {paper.first && <span className="text-accent">제1저자</span>}
              </div>
              {paper.doi ? (
                <a
                  href={paper.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sm leading-snug break-keep inline-flex items-start gap-1.5 hover:text-primary hover:underline transition-colors"
                  data-testid={`link-domestic-paper-${i}`}
                >
                  {paper.title}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                </a>
              ) : (
                <p className="font-bold text-sm leading-snug break-keep">{paper.title}</p>
              )}
              {paper.summary && (
                <p className="text-sm text-muted-foreground font-medium break-keep flex items-start gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-1 text-accent" aria-hidden="true" />
                  {paper.summary}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  React.useEffect(() => {
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView(), 300);
    }
  }, []);
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      
      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 flex justify-between items-start pointer-events-none gap-4 border-b-4 transition-[background-color,color,border-color,padding] duration-300 ${scrolled ? 'bg-background text-foreground border-foreground p-4 px-6 md:px-8' : 'mix-blend-difference text-white border-transparent p-6 md:p-8'}`}>
        <div className="font-bold tracking-tight text-xl shrink-0">MINTAI.KIM</div>
        <div className="flex flex-col items-end gap-2">
          <nav className="pointer-events-auto flex flex-wrap justify-end items-center gap-x-4 gap-y-1 font-mono text-xs md:text-sm font-bold uppercase tracking-wider" aria-label="연락처">
            <a href="mailto:mintai09@gmail.com" aria-label="이메일 mintai09@gmail.com" className="flex items-center gap-1.5 p-1.5 sm:p-0 -m-1.5 sm:m-0 hover:underline underline-offset-4" data-testid="link-header-email">
              <Mail size={16} aria-hidden="true" className="shrink-0" /><span className="hidden sm:inline">mintai09@gmail.com</span>
            </a>
            <a href="tel:+821075977501" aria-label="전화 010-7597-7501" className="flex items-center gap-1.5 p-1.5 sm:p-0 -m-1.5 sm:m-0 hover:underline underline-offset-4" data-testid="link-header-phone">
              <Phone size={16} aria-hidden="true" className="shrink-0" /><span className="hidden sm:inline">010-7597-7501</span>
            </a>
            <a href="https://github.com/mintai09" target="_blank" rel="noopener noreferrer" aria-label="깃허브 프로필" className="flex items-center gap-1.5 p-1.5 sm:p-0 -m-1.5 sm:m-0 hover:underline underline-offset-4" data-testid="link-header-github">
              <Github size={16} aria-hidden="true" className="shrink-0" /><span className="hidden sm:inline">GitHub</span>
            </a>
            <a href="https://www.instagram.com/min___tai/" target="_blank" rel="noopener noreferrer" aria-label="인스타그램 프로필" className="flex items-center gap-1.5 p-1.5 sm:p-0 -m-1.5 sm:m-0 hover:underline underline-offset-4" data-testid="link-header-instagram">
              <Instagram size={16} aria-hidden="true" className="shrink-0" /><span className="hidden sm:inline">Instagram</span>
            </a>
            <a href="https://demo-gateway.mintai.workers.dev/" target="_blank" rel="noopener noreferrer" aria-label="라이브 데모 사이트" className="flex items-center gap-1.5 p-1.5 sm:p-0 -m-1.5 sm:m-0 hover:underline underline-offset-4" data-testid="link-header-demo">
              <MonitorPlay size={16} aria-hidden="true" className="shrink-0" /><span className="hidden sm:inline">Live Demo</span>
            </a>
          </nav>
          <div className={`text-right text-sm md:text-base ${scrolled ? 'hidden' : 'hidden md:block'}`}>
            <p>AI RESEARCHER</p>
            <p>DEEP LEARNING ENG.</p>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex flex-col justify-end p-6 pt-24 md:p-12 md:pt-12 pb-20 md:pb-24 border-b-8 border-foreground">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          <div className="lg:col-span-8 z-10">
            <FadeIn delay={0.2}>
              <h1 className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter mb-4">
                Mintai<br />Kim
              </h1>
            </FadeIn>
            <FadeIn delay={0.4} className="max-w-2xl mt-8">
              <p className="text-2xl md:text-4xl font-bold leading-tight break-keep">
                논문에 머무르지 않고<br/>
                <span className="text-primary bg-primary/10 px-2">실제로 동작하는</span> AI 서비스를 만드는<br/>
                실전형 연구자.
              </p>
            </FadeIn>
          </div>
          
          <div className="lg:col-span-4 relative h-[45vh] md:h-[50vh] lg:h-[70vh] w-full mt-10 lg:mt-0 pr-4 lg:pr-0">
            <FadeIn delay={0.6} className="absolute inset-0 w-full h-full">
              <div className="w-full h-full relative group">
                <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 border-4 border-foreground transition-transform duration-300 group-hover:translate-x-6 group-hover:translate-y-6" />
                <div className="absolute inset-0 w-full h-full border-4 border-foreground overflow-hidden bg-muted">
                  <img
                    src={profileImg}
                    alt="김민태 프로필 사진"
                    className="w-full h-full object-cover"
                    data-testid="img-profile"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 md:left-12 hidden md:flex items-center gap-2 font-bold uppercase text-sm">
          <ArrowDown size={16} /> Scroll to explore
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="py-32 md:py-48 px-6 md:px-12 bg-foreground text-background border-b-8 border-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <FadeIn>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-7xl lg:text-[6rem] font-black leading-[1.1] tracking-tight break-keep text-balance">
              <span className="text-muted-foreground block mb-4 text-2xl md:text-3xl font-medium tracking-normal">Philosophy</span>
              "데이터는 <span className="text-accent">깨끗하지 않다</span>,<br/>
              센서는 <span className="text-primary">완벽하지 않다</span>,<br/>
              환경은 <span className="text-destructive">고정되지 않는다</span>"
            </h2>
            <p className="mt-12 text-xl md:text-3xl text-muted-foreground font-medium max-w-3xl leading-snug">
              현실의 불확실성을 회피하지 않습니다. 통제된 랩 환경을 넘어, 변수가 가득한 실제 환경에서도 강건하게(Robust) 동작하는 AI 아키텍처를 설계합니다.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* METRICS & KEYWORDS */}
      <section className="py-24 md:py-32 border-b-8 border-foreground">
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {METRICS.map((metric, i) => (
              <StaggerItem key={i} className="flex flex-col border-l-4 border-primary pl-6">
                <span className="text-5xl md:text-7xl font-black">{metric.value}</span>
                <span className="text-lg md:text-xl font-bold mt-2">{metric.label}</span>
                {metric.sub && <span className="text-sm text-muted-foreground font-medium mt-1">{metric.sub}</span>}
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <div className="border-y-8 border-foreground bg-accent text-accent-foreground px-6 md:px-12 py-8">
          <ul aria-label="핵심 키워드" className="flex flex-wrap items-center gap-x-8 gap-y-4 text-3xl md:text-6xl font-black uppercase tracking-tighter">
            {KEYWORDS.map((kw, i) => (
              <React.Fragment key={i}>
                <li>{kw}</li>
                {i < KEYWORDS.length - 1 && (
                  <li aria-hidden="true" className="text-transparent" style={{ WebkitTextStroke: '2px currentColor' }}>*</li>
                )}
              </React.Fragment>
            ))}
          </ul>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="work" className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              Selected Work<span className="text-primary">.</span>
            </h2>
            <p className="text-xl md:text-2xl font-bold text-muted-foreground max-w-3xl break-keep mb-16 md:mb-24">
              음향 신호에서 LLM 서비스까지 — 실환경의 소음·결측·불확실성을 정면으로 다룬 다섯 개의 대표 작업.
            </p>
          </FadeIn>

          <div className="space-y-12 md:space-y-24">
            {PROJECTS.map((project, i) => (
              <FadeIn key={project.id} delay={0.1}>
                <div className="group relative">
                  {/* Brutalist Shadow */}
                  <div className={`absolute inset-0 ${project.color} translate-x-3 translate-y-3 md:translate-x-6 md:translate-y-6 border-4 border-foreground transition-transform duration-300 group-hover:translate-x-8 group-hover:translate-y-8 hidden sm:block`} />
                  
                  <div className="relative border-4 border-foreground bg-background p-6 md:p-12 z-10 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                      <div className="lg:w-1/3">
                        <div className="text-6xl md:text-8xl font-black text-muted-foreground/30 mb-4">{project.id}</div>
                        <h3 className="text-3xl md:text-4xl font-bold leading-tight break-keep">{project.title}</h3>
                        <p className="text-lg md:text-xl text-primary font-bold mt-4">{project.subtitle}</p>
                        <ProjectGraphic kind={project.motif} className="mt-8" />
                      </div>
                      
                      <div className="lg:w-2/3 flex flex-col justify-between">
                        <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 break-keep">
                          {project.desc}
                        </p>
                        
                        <div className="grid sm:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 border-b-2 border-foreground/10 pb-2">Key Results</h4>
                            <ul className="space-y-2">
                              {project.results.map((res, j) => (
                                <li key={j} className="flex items-start gap-2 font-bold">
                                  <ArrowRight className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                  <span className="break-keep">{res}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 border-b-2 border-foreground/10 pb-2">Role & Tech</h4>
                            <p className="font-bold mb-4 break-keep">{project.role}</p>
                            <div className="flex flex-wrap gap-2">
                              {project.tech.map((t, j) => (
                                <span key={j} className="px-3 py-1 bg-foreground text-background text-sm font-bold">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* LIVE DEMO CTA */}
          <FadeIn delay={0.1}>
            <div className="group relative mt-16 md:mt-24">
              <div className="absolute inset-0 bg-accent translate-x-3 translate-y-3 md:translate-x-6 md:translate-y-6 border-4 border-foreground transition-transform duration-300 group-hover:translate-x-8 group-hover:translate-y-8 hidden sm:block" />
              <a
                href="https://demo-gateway.mintai.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-demo-cta"
                className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-4 border-foreground bg-primary text-primary-foreground p-6 md:p-12 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2"
              >
                <div>
                  <p className="font-mono text-xs md:text-sm font-bold uppercase tracking-wider mb-3 opacity-80">10 Projects · Live Demos</p>
                  <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter break-keep">
                    글로 읽지 말고, 직접 눌러보세요.
                  </h3>
                  <p className="text-lg md:text-xl font-bold mt-4 break-keep opacity-90">
                    실제로 동작하는 데모 10개를 모아둔 라이브 데모 사이트가 열려 있습니다.
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-3 font-mono font-bold uppercase tracking-wider text-lg md:text-xl border-4 border-primary-foreground px-6 py-4">
                  라이브 데모 열기 <ExternalLink className="w-6 h-6" aria-hidden="true" />
                </span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* APPROACH / STRENGTH */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-black leading-tight break-keep max-w-4xl">
              "단순한 모델 호출을 넘어,<br />
              <span className="bg-foreground text-background px-2">엔드투엔드 AI 파이프라인</span>을 설계합니다."
            </h2>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 gap-12 mt-16 md:mt-24">
            <FadeIn delay={0.2} className="border-t-4 border-primary-foreground/30 pt-8">
              <h3 className="text-2xl font-bold mb-4">LLM as an Agent</h3>
              <p className="text-lg md:text-xl font-medium text-primary-foreground/80 leading-relaxed break-keep">
                LLM을 단독 모델이 아닌 Rule, Workflow, Backend API와 결합한 Agent 구조로 설계합니다. 응답 품질, 실시간성, 비용 효율, 장애 대응까지 고려한 현실적인 시스템을 구축합니다.
              </p>
            </FadeIn>
            <FadeIn delay={0.4} className="border-t-4 border-primary-foreground/30 pt-8">
              <h3 className="text-2xl font-bold mb-4">Robust Pipeline</h3>
              <p className="text-lg md:text-xl font-medium text-primary-foreground/80 leading-relaxed break-keep">
                원시 신호(Raw Signal)부터 전처리, 노이즈 복원, 예측, 그리고 SHAP를 활용한 해석과 Cross-domain 일반화까지. 전체 AI 파이프라인을 처음부터 끝까지 직접 설계하고 검증합니다.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* RESEARCH → REALITY */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              Research → Reality<span className="text-accent">.</span>
            </h2>
            <p className="text-xl md:text-2xl font-bold text-muted-foreground max-w-3xl break-keep mb-16">
              네 개의 연구 분야가 각각 실제로 동작하는 시스템으로 이어졌습니다.
            </p>
          </FadeIn>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIELDS.map((f, i) => (
              <StaggerItem key={i} className="border-4 border-foreground p-6 flex flex-col gap-4 hover:bg-foreground hover:text-background transition-colors duration-300 group" data-testid={`card-field-${i}`}>
                <h3 className="text-2xl font-black break-keep">{f.field}</h3>
                <div className="w-10 h-1 bg-primary group-hover:bg-accent transition-colors" />
                <ul className="space-y-3 mt-auto">
                  {f.apps.map((app, j) => (
                    <li key={j} className="flex items-start gap-2 font-bold text-sm leading-snug break-keep">
                      <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      {app}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* NATIONAL PROJECTS */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              국가과제 참여 이력<span className="text-primary">.</span>
            </h2>
            <p className="text-xl md:text-2xl font-bold text-muted-foreground max-w-3xl break-keep mb-16">
              6개 국가 연구과제에 참여하며 연구를 논문과 실제 시스템으로 완결했습니다.
            </p>
          </FadeIn>
          <div className="border-4 border-foreground divide-y-4 divide-foreground bg-background">
            {NATIONAL_PROJECTS.map((np, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 p-6 md:p-8 hover:bg-primary hover:text-primary-foreground transition-colors duration-200 group" data-testid={`row-national-project-${i}`}>
                  <span className="font-mono text-2xl md:text-3xl font-black text-muted-foreground/40 group-hover:text-primary-foreground/50 shrink-0 w-14">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold break-keep leading-snug">{np.title}</h3>
                    <p className="text-sm md:text-base font-medium mt-1 text-muted-foreground group-hover:text-primary-foreground/80 break-keep">{np.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FIELD HIGHLIGHTS */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">
              현장의 기록<span className="text-accent">.</span>
            </h2>
          </FadeIn>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {HIGHLIGHTS.map((h, i) => (
              <StaggerItem key={i} className="group relative">
                <div className="absolute inset-0 bg-foreground translate-x-2 translate-y-2 hidden sm:block" />
                <a
                  href={h.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 flex flex-col gap-4 h-full border-4 border-foreground bg-background p-6 md:p-8 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  data-testid={`link-highlight-${i}`}
                >
                  <h3 className="text-xl md:text-2xl font-black break-keep leading-tight">{h.label}</h3>
                  <p className="font-medium text-muted-foreground break-keep">{h.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider text-primary">
                    {h.linkLabel} <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* EXPERIENCE & PUBLICATIONS */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b-8 border-foreground">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Experience */}
          <div>
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12">
                Experience
              </h2>
            </FadeIn>
            
            <div className="relative border-l-4 border-foreground pl-8 space-y-12">
              {EXPERIENCE.map((exp, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="relative">
                    <div className="absolute -left-[42px] top-2 w-5 h-5 bg-accent border-4 border-foreground" />
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{exp.period}</span>
                    <h3 className="text-2xl font-bold mt-2">{exp.role} <span className="text-primary">@ {exp.org}</span></h3>
                    <p className="mt-4 font-medium text-lg text-foreground/80 leading-snug break-keep">
                      {exp.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Awards & Papers */}
          <div>
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12">
                Awards & Papers
              </h2>
            </FadeIn>

            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary inline-block" /> 주요 수상
              </h3>
              <ul className="space-y-4 font-bold text-lg">
                <li className="flex justify-between border-b-2 border-foreground/10 pb-4">
                  <span>서울시장상 (SeSac 해커톤)</span>
                  <span className="text-muted-foreground">2024</span>
                </li>
                <li className="flex justify-between border-b-2 border-foreground/10 pb-4">
                  <span>한국정보과학회 우수논문상</span>
                  <span className="text-muted-foreground">2024</span>
                </li>
                <li className="flex justify-between border-b-2 border-foreground/10 pb-4">
                  <span>POSTECH 태양광 발전량 예측 경진대회 수상</span>
                  <span className="text-muted-foreground">2022</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-accent inline-block" /> SCI(E) Publications
              </h3>
              <div className="space-y-4">
                {PAPERS_SCI.map((paper, i) => (
                  <a
                    key={i}
                    href={paper.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-6 border-4 border-foreground hover:bg-foreground hover:text-background transition-colors duration-300 cursor-pointer"
                    data-testid={`link-sci-paper-${i}`}
                  >
                    <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider">
                      <span className="bg-foreground text-background px-2 py-1 group-hover:bg-background group-hover:text-foreground">{paper.category}</span>
                      <span className="text-muted-foreground">{paper.year}</span>
                    </div>
                    <p className="font-bold text-lg leading-snug mb-3">
                      {paper.title}
                    </p>
                    <p className="text-sm font-medium leading-relaxed text-foreground/70 group-hover:text-background/80 break-keep mb-4">
                      {paper.summary}
                    </p>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider group-hover:text-primary transition-colors">
                        <span className="bg-muted text-foreground px-2 py-1 group-hover:bg-primary group-hover:text-primary-foreground">{paper.journal}</span>
                        <span className={paper.note === '제1저자' ? 'text-accent' : 'text-muted-foreground'}>{paper.note}</span>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-background shrink-0">
                        DOI <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
              <DomesticPapers />
            </div>
          </div>

        </div>
      </section>

      {/* TECH STACK */}
      <section className="border-b-8 border-foreground py-12 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3 md:gap-4 text-lg md:text-2xl font-bold uppercase">
          {STACK.map((tech, j) => (
            <span
              key={j}
              className="border-2 border-foreground px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8">
              Let's Build<br/>
              <span className="text-primary">Something</span><br/>
              Real.
            </h2>
            
            <div className="flex flex-col gap-4 text-xl font-bold">
              <a href="mailto:mintai09@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors w-fit">
                <Mail size={24} /> mintai09@gmail.com
              </a>
              <a href="https://github.com/mintai09" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors w-fit">
                <Github size={24} /> github.com/mintai09
              </a>
              <a href="https://demo-gateway.mintai.workers.dev/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent transition-colors w-fit">
                <ExternalLink size={24} /> Demo Gateway
              </a>
            </div>
          </div>
          
          <div className="text-left md:text-right">
            <p className="font-bold text-muted-foreground">© {new Date().getFullYear()} Mintai Kim</p>
            <p className="text-sm font-bold text-muted-foreground mt-2">AI RESEARCHER / DEEP LEARNING ENGINEER</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
