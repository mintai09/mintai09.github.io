import profileImg from '@/assets/profile.jpg';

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
        <div className="absolute inset-0 border-[0.35vw] border-text bg-bg overflow-hidden">
          <img src={profileImg} alt="김민태 프로필 사진" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="absolute bottom-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase">
        김민태 — 포트폴리오
      </div>
    </div>
  );
}
