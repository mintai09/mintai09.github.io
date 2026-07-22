export default function CareerArc() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Career Arc — 2018-2026
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] font-display font-extrabold uppercase tracking-tighter text-[4.5vw]">
        신호에서 서비스까지<span className="text-primary">.</span>
      </h2>

      <div className="absolute left-[5vw] right-[5vw] top-[32vh] grid grid-cols-4 gap-[1.6vw]">
        <div className="border-[0.3vw] border-text bg-white p-[1.4vw] h-[46vh] flex flex-col">
          <p className="font-mono text-[1.5vw] font-bold text-primary">01</p>
          <h3 className="mt-[1vh] font-display font-bold text-[1.9vw] leading-tight">음향 신호처리</h3>
          <p className="mt-[1.6vh] text-[1.5vw] leading-snug text-muted">소음 환경 변압기 음향 진단 — U-Net 노이즈 억제 + CNN 분류</p>
          <p className="mt-auto font-mono text-[1.5vw] font-bold">학부연구원 2018-2022</p>
        </div>
        <div className="border-[0.3vw] border-text bg-white p-[1.4vw] h-[46vh] flex flex-col translate-y-[3vh]">
          <p className="font-mono text-[1.5vw] font-bold text-primary">02</p>
          <h3 className="mt-[1vh] font-display font-bold text-[1.9vw] leading-tight">시계열 예측</h3>
          <p className="mt-[1.6vh] text-[1.5vw] leading-snug text-muted">오측정·결측 환경 앙상블 예측 — 장기 예측 98%+ 정확도</p>
          <p className="mt-auto font-mono text-[1.5vw] font-bold">석사연구원 2022-2024</p>
        </div>
        <div className="border-[0.3vw] border-text bg-white p-[1.4vw] h-[46vh] flex flex-col">
          <p className="font-mono text-[1.5vw] font-bold text-accent">03</p>
          <h3 className="mt-[1vh] font-display font-bold text-[1.9vw] leading-tight">의료 NLP</h3>
          <p className="mt-[1.6vh] text-[1.5vw] leading-snug text-muted">임상시험 자격 판독 전문가 시스템, 의료 LLM 질의응답(RAG)</p>
          <p className="mt-auto font-mono text-[1.5vw] font-bold">Synerin 2024</p>
        </div>
        <div className="border-[0.3vw] border-text bg-primary text-white p-[1.4vw] h-[46vh] flex flex-col translate-y-[3vh]">
          <p className="font-mono text-[1.5vw] font-bold">04</p>
          <h3 className="mt-[1vh] font-display font-bold text-[1.9vw] leading-tight">LLM 서비스</h3>
          <p className="mt-[1.6vh] text-[1.5vw] leading-snug text-white/80">음성 주문 시스템, 다국어 AICC — 실서비스 수준의 Agent 설계</p>
          <p className="mt-auto font-mono text-[1.5vw] font-bold">현재</p>
        </div>
      </div>

      <p className="absolute bottom-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        하나의 축 — 실환경의 불확실성 속에서 동작하는 AI
      </p>
    </div>
  );
}
