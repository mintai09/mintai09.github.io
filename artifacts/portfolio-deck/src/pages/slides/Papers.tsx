export default function Papers() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Publications & Awards
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] font-display font-extrabold uppercase tracking-tighter text-[4vw]">
        논문과 수상<span className="text-primary">.</span>
      </h2>

      <div className="absolute left-[5vw] top-[27vh] w-[52vw]">
        <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase border-b-[0.25vw] border-text pb-[1vh]">SCI(E) 4편 — 제1저자 3편</p>
        <div className="mt-[2.4vh] flex items-start gap-[1vw]">
          <span className="font-mono text-[1.5vw] font-bold text-primary shrink-0">2022</span>
          <p className="text-[1.6vw] font-bold leading-snug">변압기 음향 이상전압 분류 — Sensors <span className="text-accent">제1저자</span></p>
        </div>
        <div className="mt-[2vh] flex items-start gap-[1vw]">
          <span className="font-mono text-[1.5vw] font-bold text-primary shrink-0">2023</span>
          <p className="text-[1.6vw] font-bold leading-snug">실측 데이터 시계열 예측 앙상블 — Electronics <span className="text-accent">제1저자</span></p>
        </div>
        <div className="mt-[2vh] flex items-start gap-[1vw]">
          <span className="font-mono text-[1.5vw] font-bold text-primary shrink-0">2023</span>
          <p className="text-[1.6vw] font-bold leading-snug">오측정 환경 자연환기량 예측 — Electronics 공동저자</p>
        </div>
        <div className="mt-[2vh] flex items-start gap-[1vw]">
          <span className="font-mono text-[1.5vw] font-bold text-primary shrink-0">2024</span>
          <p className="text-[1.6vw] font-bold leading-snug">Cross-Building 예측 지식 증강 — Electronics <span className="text-accent">제1저자</span></p>
        </div>
        <p className="mt-[3vh] text-[1.6vw] font-medium text-muted">+ 국내 논문 12편 (KCI · 학회 · 학위논문)</p>
      </div>

      <div className="absolute right-[5vw] top-[27vh] w-[32vw]">
        <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase border-b-[0.25vw] border-text pb-[1vh]">주요 수상</p>
        <div className="mt-[2.4vh] border-[0.3vw] border-text bg-white p-[1.4vw]">
          <p className="text-[1.7vw] font-bold leading-snug">서울시장상</p>
          <p className="text-[1.5vw] text-muted">SeSac 해커톤 · 2024</p>
        </div>
        <div className="mt-[1.6vh] border-[0.3vw] border-text bg-white p-[1.4vw]">
          <p className="text-[1.7vw] font-bold leading-snug">한국정보과학회 우수논문상</p>
          <p className="text-[1.5vw] text-muted">2024</p>
        </div>
        <div className="mt-[1.6vh] border-[0.3vw] border-text bg-white p-[1.4vw]">
          <p className="text-[1.7vw] font-bold leading-snug">POSTECH 태양광 발전량 예측 경진대회 수상</p>
          <p className="text-[1.5vw] text-muted">2022</p>
        </div>
      </div>
    </div>
  );
}
