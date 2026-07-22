export default function Title() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-0 left-0 w-full h-[1.2vh] bg-text" />
      <div className="absolute bottom-0 left-0 w-full h-[1.2vh] bg-text" />

      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase">
        Portfolio 2026
      </div>
      <div className="absolute top-[6vh] right-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-right">
        AI Researcher · Deep Learning Eng.
      </div>

      <div className="absolute left-[5vw] top-[22vh]">
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.85] text-[13vw]">
          Mintai
        </h1>
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.85] text-[13vw]">
          Kim<span className="text-primary">.</span>
        </h1>
        <p className="mt-[5vh] text-[2.4vw] font-bold leading-snug max-w-[52vw]">
          논문에 머무르지 않고 <span className="bg-primary text-white px-[0.6vw]">실제로 동작하는</span> AI 서비스를 만드는 실전형 연구자
        </p>
      </div>

      <div className="absolute right-[5vw] top-[24vh] w-[24vw] h-[56vh]">
        <div className="absolute inset-0 bg-primary translate-x-[1vw] translate-y-[1.8vh] border-[0.35vw] border-text" />
        <div className="absolute inset-0 border-[0.35vw] border-text bg-bg flex flex-col justify-between p-[1.6vw]">
          <div>
            <p className="font-mono text-[1.5vw] font-bold tracking-widest">01 / SIGNAL</p>
            <div className="mt-[1.6vh] flex items-end gap-[0.45vw]">
              <div className="w-[0.8vw] h-[6vh] bg-text" />
              <div className="w-[0.8vw] h-[10vh] bg-text" />
              <div className="w-[0.8vw] h-[4vh] bg-primary" />
              <div className="w-[0.8vw] h-[12vh] bg-text" />
              <div className="w-[0.8vw] h-[7vh] bg-text" />
              <div className="w-[0.8vw] h-[9vh] bg-primary" />
              <div className="w-[0.8vw] h-[5vh] bg-text" />
              <div className="w-[0.8vw] h-[11vh] bg-text" />
            </div>
          </div>
          <div>
            <p className="font-mono text-[1.5vw] font-bold tracking-widest">02 / FORECAST</p>
            <div className="mt-[1.6vh] h-[8vh] border-[0.25vw] border-text relative overflow-hidden">
              <div className="absolute left-[10%] bottom-0 w-[0.3vw] h-[45%] bg-primary" />
              <div className="absolute left-[30%] bottom-0 w-[0.3vw] h-[70%] bg-primary" />
              <div className="absolute left-[50%] bottom-0 w-[0.3vw] h-[55%] bg-accent" />
              <div className="absolute left-[70%] bottom-0 w-[0.3vw] h-[85%] bg-primary" />
              <div className="absolute left-[90%] bottom-0 w-[0.3vw] h-[65%] bg-primary" />
            </div>
          </div>
          <div>
            <p className="font-mono text-[1.5vw] font-bold tracking-widest">03 / LLM</p>
            <div className="mt-[1.6vh] flex flex-wrap gap-[0.5vw]">
              <div className="w-[4vw] h-[3.4vh] border-[0.25vw] border-text bg-primary" />
              <div className="w-[6vw] h-[3.4vh] border-[0.25vw] border-text" />
              <div className="w-[3vw] h-[3.4vh] border-[0.25vw] border-text bg-accent" />
              <div className="w-[5vw] h-[3.4vh] border-[0.25vw] border-text" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase">
        김민태 — 채용 발표 자료
      </div>
    </div>
  );
}
