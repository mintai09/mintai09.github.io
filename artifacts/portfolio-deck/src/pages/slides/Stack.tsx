export default function Stack() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute top-[6vh] left-[5vw] font-mono text-[1.5vw] font-bold tracking-widest uppercase text-muted">
        Tech Stack
      </div>
      <h2 className="absolute top-[11vh] left-[5vw] font-display font-extrabold uppercase tracking-tighter text-[4.5vw]">
        Tech Stack<span className="text-primary">.</span>
      </h2>

      <div className="absolute left-[5vw] right-[5vw] top-[30vh] flex flex-wrap gap-[1vw] content-start">
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Python</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase bg-primary text-white">PyTorch</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">TensorFlow</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Scikit-learn</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Pandas/NumPy</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">LSTM/GRU</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">CNN</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">U-Net</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Ensemble</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">STFT</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Mel-Spectrogram</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Noise Filtering</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase bg-accent text-white">LLM/RAG</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">LangChain</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Vector DB</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">FastAPI</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">Git</span>
        <span className="border-[0.25vw] border-text px-[1.4vw] py-[1.4vh] text-[1.8vw] font-bold uppercase">SHAP Explainability</span>
      </div>
    </div>
  );
}
