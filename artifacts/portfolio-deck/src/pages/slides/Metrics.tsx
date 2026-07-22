export default function Metrics() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        By the Numbers
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] font-display font-extrabold uppercase tracking-tighter text-[4.5vw]">
        검증된 실적<span className="text-primary">.</span>
      </h2>

      <div className="absolute left-[5vw] right-[5vw] top-[30vh] grid grid-cols-2 gap-x-[4vw] gap-y-[7vh]">
        <div className="border-l-[0.5vw] border-primary pl-[2vw]">
          <p className="font-display font-extrabold text-[7vw] leading-none">6년+</p>
          <p className="mt-[1vh] text-[1.9vw] font-bold">연구 경력</p>
        </div>
        <div className="border-l-[0.5vw] border-primary pl-[2vw]">
          <p className="font-display font-extrabold text-[7vw] leading-none">4편</p>
          <p className="mt-[1vh] text-[1.9vw] font-bold">SCI(E) 논문 <span className="text-accent">제1저자 3편</span></p>
        </div>
        <div className="border-l-[0.5vw] border-primary pl-[2vw]">
          <p className="font-display font-extrabold text-[7vw] leading-none">12편</p>
          <p className="mt-[1vh] text-[1.9vw] font-bold">국내 논문 <span className="text-muted">KCI · 학회 · 학위논문</span></p>
        </div>
        <div className="border-l-[0.5vw] border-primary pl-[2vw]">
          <p className="font-display font-extrabold text-[7vw] leading-none">6개</p>
          <p className="mt-[1vh] text-[1.9vw] font-bold">참여 국가과제</p>
        </div>
      </div>
    </div>
  );
}
