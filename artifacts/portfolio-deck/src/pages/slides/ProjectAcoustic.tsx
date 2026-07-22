export default function ProjectAcoustic() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-text text-bg font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">
        Selected Work 04 / Signal Processing
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] max-w-[70vw] font-display font-extrabold tracking-tight leading-[1.05] text-[4vw]">
        소음 환경 변압기 음향 진단
      </h2>

      <div className="absolute left-[5vw] top-[32vh] max-w-[52vw]">
        <p className="text-[2vw] font-medium leading-relaxed text-bg/85">
          실제 소음이 섞인 변압기 음향 신호에서 이상 전압을 진단. Mel-Spectrogram 변환, U-Net 노이즈 억제, CNN 분류로 이어지는 파이프라인을 실측 테스트베드에서 검증.
        </p>
        <div className="mt-[5vh] flex items-center gap-[1.2vw] font-mono text-[1.7vw] font-bold">
          <span className="border-[0.2vw] border-bg px-[1vw] py-[0.6vh]">신호</span>
          <span className="text-primary">→</span>
          <span className="border-[0.2vw] border-bg px-[1vw] py-[0.6vh]">노이즈 억제</span>
          <span className="text-primary">→</span>
          <span className="border-[0.2vw] border-bg px-[1vw] py-[0.6vh]">분류</span>
        </div>
      </div>

      <div className="absolute right-[5vw] top-[30vh] w-[30vw]">
        <div className="border-[0.3vw] border-bg bg-primary text-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">94%+</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">소음 환경 분류 정확도</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-bg p-[1.8vw]">
          <p className="font-display font-bold text-[2.2vw] leading-tight">SCI 제1저자 논문</p>
          <p className="mt-[1vh] font-mono text-[1.6vw] text-bg/70">Sensors, 2022</p>
        </div>
      </div>

      <p className="absolute bottom-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-bg/60">
        실환경 문제 해결의 원형 — 데이터와 파이프라인으로
      </p>
    </div>
  );
}
