export default function Approach() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-primary text-white font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-white/70">
        Approach
      </div>

      <div className="absolute left-[5vw] top-[18vh] max-w-[84vw]">
        <h2 className="font-display font-extrabold tracking-tight leading-[1.15] text-[4.4vw]">
          "단순한 모델 호출을 넘어,
        </h2>
        <h2 className="mt-[1vh] font-display font-extrabold tracking-tight leading-[1.15] text-[4.4vw]">
          <span className="bg-text text-bg px-[0.8vw]">엔드투엔드 AI 파이프라인</span>을 설계합니다."
        </h2>
      </div>

      <div className="absolute left-[5vw] top-[50vh] grid grid-cols-2 gap-[4vw] w-[84vw]">
        <div className="border-t-[0.4vw] border-white/40 pt-[2.6vh]">
          <h3 className="font-display font-bold text-[2.3vw]">LLM as an Agent</h3>
          <p className="mt-[1.6vh] text-[1.7vw] font-medium leading-snug text-white/85">
            LLM을 단독 모델이 아닌 Rule, Workflow, Backend API와 결합한 Agent 구조로 설계합니다. 응답 품질, 실시간성, 비용 효율, 장애 대응까지 고려한 현실적인 시스템을 구축합니다.
          </p>
        </div>
        <div className="border-t-[0.4vw] border-white/40 pt-[2.6vh]">
          <h3 className="font-display font-bold text-[2.3vw]">Robust Pipeline</h3>
          <p className="mt-[1.6vh] text-[1.7vw] font-medium leading-snug text-white/85">
            원시 신호(Raw Signal)부터 전처리, 노이즈 복원, 예측, 그리고 SHAP를 활용한 해석과 Cross-domain 일반화까지. 전체 AI 파이프라인을 처음부터 끝까지 직접 설계하고 검증합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
