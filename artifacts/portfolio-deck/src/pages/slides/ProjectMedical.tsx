export default function ProjectMedical() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Selected Work 03 / Medical LLM · RAG
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] max-w-[62vw] font-display font-extrabold tracking-tight leading-[1.05] text-[4vw]">
        의료 LLM 질의응답 시스템
      </h2>
      <p className="absolute top-[22vh] left-[5vw] text-[1.8vw] font-bold text-primary">
        Synerin AI Research
      </p>

      <div className="absolute left-[5vw] top-[34vh] max-w-[52vw]">
        <p className="text-[2vw] font-medium leading-relaxed">
          환각(Hallucination) 현상을 감소시키기 위한 Retrieval 우선 설계 적용. 임상 의료진을 위한 높은 신뢰도의 응답 제공.
        </p>
        <p className="mt-[4vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Role</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">의료 지식 RAG 파이프라인 설계</p>
        <p className="mt-[3vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Tech</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">LangChain · Vector DB · FastAPI · REST API</p>
      </div>

      <div className="absolute right-[5vw] top-[32vh] w-[30vw]">
        <div className="border-[0.3vw] border-text bg-text text-bg p-[1.8vw]">
          <p className="font-display font-extrabold text-[2.6vw] leading-tight">응답 신뢰도<br />대폭 향상</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold text-bg/70">Retrieval 우선 설계</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[2.6vw] leading-tight">실시간 API 서빙</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold text-muted">FastAPI · REST API</p>
        </div>
      </div>
    </div>
  );
}
