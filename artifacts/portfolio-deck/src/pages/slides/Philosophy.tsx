export default function Philosophy() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-text text-bg font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">
        Philosophy
      </div>

      <div className="absolute left-[5vw] top-[22vh] max-w-[80vw]">
        <h2 className="font-display font-extrabold tracking-tight leading-[1.15] text-[5.2vw]">
          "데이터는 <span className="text-accent">깨끗하지 않다</span>,
        </h2>
        <h2 className="font-display font-extrabold tracking-tight leading-[1.15] text-[5.2vw]">
          센서는 <span className="text-primary">완벽하지 않다</span>,
        </h2>
        <h2 className="font-display font-extrabold tracking-tight leading-[1.15] text-[5.2vw]">
          환경은 고정되지 않는다"
        </h2>
      </div>

      <p className="absolute left-[5vw] bottom-[12vh] max-w-[58vw] text-[2.1vw] font-medium leading-snug text-bg/80">
        통제된 랩 환경을 넘어, 변수가 가득한 실제 환경에서도 강건하게 동작하는 AI 아키텍처를 설계합니다.
      </p>

      <div className="absolute right-[5vw] bottom-[12vh] w-[14vw] h-[14vw] border-[0.4vw] border-primary" />
      <div className="absolute right-[7vw] bottom-[9vh] w-[14vw] h-[14vw] bg-primary/20" />
    </div>
  );
}
