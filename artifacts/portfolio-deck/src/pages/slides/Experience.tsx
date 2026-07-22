export default function Experience() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Experience
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] font-display font-extrabold uppercase tracking-tighter text-[4.5vw]">
        Experience<span className="text-primary">.</span>
      </h2>

      <div className="absolute left-[5vw] right-[5vw] top-[30vh] border-l-[0.4vw] border-text pl-[3vw] flex flex-col gap-[5.5vh]">
        <div className="relative">
          <div className="absolute -left-[3.85vw] top-[0.8vh] w-[1.4vw] h-[1.4vw] bg-accent border-[0.25vw] border-text" />
          <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">2024.06 – 2024.11</p>
          <p className="mt-[0.8vh] font-display font-bold text-[2.4vw]">AI Researcher <span className="text-primary">@ Synerin</span></p>
          <p className="mt-[0.8vh] text-[1.7vw] font-medium leading-snug text-muted">
            LLM 기반 의료 질의응답(RAG) 시스템 연구, 디지털 헬스케어 임베디드 모델 개발
          </p>
        </div>
        <div className="relative">
          <div className="absolute -left-[3.85vw] top-[0.8vh] w-[1.4vw] h-[1.4vw] bg-accent border-[0.25vw] border-text" />
          <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">2022.03 – 2024.06</p>
          <p className="mt-[0.8vh] font-display font-bold text-[2.4vw]">석사연구원 <span className="text-primary">@ 상명대학교</span></p>
          <p className="mt-[0.8vh] text-[1.7vw] font-medium leading-snug text-muted">
            무인 로봇 카페 음성 주문 시스템 설계·구현, 시계열 기반 자연환기 예측 연구 — SCI 3편 (제1저자 2편)
          </p>
        </div>
        <div className="relative">
          <div className="absolute -left-[3.85vw] top-[0.8vh] w-[1.4vw] h-[1.4vw] bg-accent border-[0.25vw] border-text" />
          <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">2018.03 – 2022.02</p>
          <p className="mt-[0.8vh] font-display font-bold text-[2.4vw]">학부연구원 <span className="text-primary">@ 상명대학교</span></p>
          <p className="mt-[0.8vh] text-[1.7vw] font-medium leading-snug text-muted">
            변압기 음향 진단 연구(SCI 제1저자, Sensors), 임상시험 NLP·의료 데이터 분석, 추천 시스템 개발
          </p>
        </div>
      </div>
    </div>
  );
}
