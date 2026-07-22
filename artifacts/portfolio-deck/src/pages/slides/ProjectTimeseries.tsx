export default function ProjectTimeseries() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Selected Work 04 / Time-Series Forecasting
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] max-w-[70vw] font-display font-extrabold tracking-tight leading-[1.05] text-[4vw]">
        오측정 환경 시계열 예측 & 앙상블
      </h2>

      <div className="absolute left-[5vw] top-[32vh] max-w-[52vw]">
        <p className="text-[2vw] font-medium leading-relaxed">
          LSTM/GRU 모델에 보조 데이터와 Bagging Ensemble을 적용해 현실 환경의 결측치와 오측정에 강건한 예측 모델 개발. SHAP 해석과 Cross-Building 일반화까지 확장.
        </p>
        <p className="mt-[4vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Role</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">알고리즘 연구 및 모델 고도화</p>
        <p className="mt-[3vh] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">Tech</p>
        <p className="mt-[1vh] text-[1.9vw] font-bold">LSTM/GRU · Bagging Ensemble · SHAP</p>
      </div>

      <div className="absolute right-[5vw] top-[28vh] w-[30vw]">
        <div className="border-[0.3vw] border-text bg-primary text-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">98%+</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">실환경 장기 예측 정확도</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="font-display font-extrabold text-[4.5vw] leading-none">25%</p>
          <p className="mt-[1vh] text-[1.6vw] font-bold">정확도 개선</p>
        </div>
        <div className="border-[0.3vw] border-t-0 border-text bg-white p-[1.8vw]">
          <p className="text-[1.7vw] font-bold">SCI 3편 게재 <span className="text-accent">제1저자 2편</span> (Electronics)</p>
        </div>
      </div>
    </div>
  );
}
