export default function ProjectVoice() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Selected Work 01 / LLM · Voice AI
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] max-w-[62vw] font-display font-extrabold tracking-tight leading-[1.05] text-[4vw]">
        무인 드라이브 스루 로봇 카페 음성 주문
      </h2>

      <div className="absolute left-[5vw] top-[34vh] max-w-[52vw]">
        <p className="text-[2vw] font-medium leading-relaxed">
          차량 내 자연어 주문을 AI가 인지해 메뉴와 옵션을 확정하고 로봇에 전달. HotWord 트리거로 소음 환경에 대응하며 불필요한 LLM 호출을 최소화.
        </p>
        <p className="mt-[4vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Role</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">기획부터 아키텍처, 구현 전 과정 담당</p>
        <p className="mt-[3vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Tech</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">ChatGPT · HotWord · Google TTS</p>
      </div>

      <div className="absolute right-[5vw] top-[30vh] w-[30vw]">
        <div className="border-[0.3vw] border-text bg-primary text-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">2초</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">평균 응답 시간 이내</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">90%+</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">주문 인식 정확도</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="text-[1.7vw] font-bold">KCI 논문 게재 · 언론 보도</p>
        </div>
      </div>
    </div>
  );
}
