export default function ProjectAicc() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Selected Work 02 / LLM · RAG · Agent
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] max-w-[62vw] font-display font-extrabold tracking-tight leading-[1.05] text-[4vw]">
        다국어 LLM AICC "소리소리"
      </h2>

      <div className="absolute left-[5vw] top-[32vh] max-w-[52vw]">
        <p className="text-[2vw] font-medium leading-relaxed">
          외국인 근로자의 금융 업무를 위한 다국어 상담 시스템. LLM 의도 분석과 RAG 지식 검색으로 인증·조회·처리 업무 흐름을 Agent 단위로 자동화.
        </p>
        <p className="mt-[4vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Role</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">시스템 아키텍처 설계 및 파이프라인 구현</p>
        <p className="mt-[3vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Tech</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">LLM Intent Analysis · RAG · Agent Workflow</p>
      </div>

      <div className="absolute right-[5vw] top-[30vh] w-[30vw]">
        <div className="border-[0.3vw] border-text bg-accent text-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">75%</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">응답 지연 단축</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="font-display font-bold text-[2.4vw] leading-tight">서울시장상 수상</p>
          <p className="mt-[1vh] text-[1.6vw] font-medium text-muted">SeSac 해커톤 2024</p>
        </div>
      </div>
    </div>
  );
}
