export default function Closing() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-text text-bg font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">
        Contact
      </div>

      <div className="absolute left-[5vw] top-[16vh]">
        <h2 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-[8vw]">
          Let's Build
        </h2>
        <h2 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-[8vw] text-primary">
          Something
        </h2>
        <h2 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-[8vw]">
          Real<span className="text-accent">.</span>
        </h2>
      </div>

      <div className="absolute left-[5vw] bottom-[10vh] flex flex-col gap-[1.8vh]">
        <p className="text-[2vw] font-bold">mintai09@gmail.com</p>
        <p className="text-[2vw] font-bold">github.com/mintai09</p>
        <p className="text-[2vw] font-bold text-bg/70">Demo Gateway — demo-gateway.mintai.workers.dev</p>
      </div>

      <div className="absolute right-[5vw] bottom-[10vh] text-right">
        <p className="font-display font-extrabold uppercase tracking-tighter text-[3vw] leading-none">Mintai Kim</p>
        <p className="mt-[1.6vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">AI Researcher / Deep Learning Engineer</p>
        <p className="mt-[1vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">감사합니다 — Thank You</p>
      </div>
    </div>
  );
}
