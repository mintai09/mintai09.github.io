export default function Closing() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-primary text-white font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-white/70">
        Approach & Closing
      </div>

      <div className="absolute left-[5vw] top-[20vh] max-w-[80vw]">
        <h2 className="font-display font-extrabold tracking-tight leading-[1.1] text-[4.6vw]">
          "단순한 모델 호출을 넘어,
        </h2>
        <h2 className="font-display font-extrabold tracking-tight leading-[1.1] text-[4.6vw]">
          <span className="bg-text text-bg px-[0.8vw]">엔드투엔드 AI 파이프라인</span>을 설계합니다."
        </h2>
      </div>

      <div className="absolute left-[5vw] top-[48vh] grid grid-cols-2 gap-[4vw] w-[80vw]">
        <div className="border-t-[0.4vw] border-white/40 pt-[2.4vh]">
          <h3 className="font-display font-bold text-[2.2vw]">LLM as an Agent</h3>
          <p className="mt-[1.4vh] text-[1.7vw] font-medium leading-snug text-white/85">
            Rule, Workflow, Backend API와 결합한 Agent 구조. 응답 품질·실시간성·비용·장애 대응까지 고려한 현실적인 시스템.
          </p>
        </div>
        <div className="border-t-[0.4vw] border-white/40 pt-[2.4vh]">
          <h3 className="font-display font-bold text-[2.2vw]">Robust Pipeline</h3>
          <p className="mt-[1.4vh] text-[1.7vw] font-medium leading-snug text-white/85">
            원시 신호부터 전처리, 노이즈 복원, 예측, SHAP 해석, Cross-domain 일반화까지 — 전 과정을 직접 설계하고 검증.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[8vh] left-[5vw] right-[5vw] flex items-end justify-between border-t-[0.3vw] border-white/40 pt-[3vh]">
        <p className="font-display font-extrabold uppercase tracking-tighter text-[3.4vw] leading-none">Mintai Kim</p>
        <p className="font-mono text-[1.5vw] font-bold tracking-widest uppercase text-white/80">감사합니다 — Thank You</p>
      </div>
    </div>
  );
}
