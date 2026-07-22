import React from 'react';

/**
 * Domain-motif mini graphics for the Selected Work project cards.
 * Brutalist palette: black (foreground), off-white (background),
 * blue #0044FF (primary), orange #FF3300 (accent).
 * Each motif is a pure SVG rendered with currentColor-safe theme classes.
 */

type MotifKind = 'voice' | 'rag' | 'medical' | 'spectrogram' | 'timeseries';

const VIEW_W = 320;
const VIEW_H = 96;

/** 01 — 음성 주문: HotWord 트리거 파형 (조용함 → 트리거 스파이크 → 발화) */
const VoiceWaveform = () => {
  const bars: { x: number; h: number; hot?: boolean }[] = [];
  const heights = [6, 8, 5, 7, 6, 9, 7, 40, 62, 78, 58, 70, 44, 30, 52, 66, 48, 60, 36, 24, 42, 54, 34, 20, 12, 8];
  heights.forEach((h, i) => {
    bars.push({ x: 10 + i * 12, h, hot: i >= 7 && i <= 10 });
  });
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={VIEW_H / 2 - b.h / 2}
          width={7}
          height={b.h}
          className={b.hot ? 'fill-[#FF3300]' : 'fill-[#0044FF]'}
        />
      ))}
      <line x1={0} y1={VIEW_H / 2} x2={VIEW_W} y2={VIEW_H / 2} className="stroke-foreground/20" strokeWidth={2} strokeDasharray="4 6" />
    </svg>
  );
};

/** 02 — 다국어 AICC: 의도 분석 → RAG 노드 그래프 (질의 노드가 지식 노드로 분기) */
const RagNodes = () => {
  const hub = { x: 60, y: VIEW_H / 2 };
  const nodes = [
    { x: 170, y: 16 },
    { x: 200, y: 48 },
    { x: 170, y: 80 },
  ];
  const outs = [
    { x: 285, y: 30 },
    { x: 285, y: 66 },
  ];
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      {nodes.map((n, i) => (
        <line key={i} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} className="stroke-foreground" strokeWidth={3} />
      ))}
      {outs.map((o, i) => (
        <line key={i} x1={nodes[1].x} y1={nodes[1].y} x2={o.x} y2={o.y} className="stroke-foreground/40" strokeWidth={3} strokeDasharray="6 5" />
      ))}
      <rect x={hub.x - 14} y={hub.y - 14} width={28} height={28} className="fill-[#FF3300] stroke-foreground" strokeWidth={3} />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={10} className="fill-[#0044FF] stroke-foreground" strokeWidth={3} />
      ))}
      {outs.map((o, i) => (
        <rect key={i} x={o.x - 8} y={o.y - 8} width={16} height={16} className="fill-background stroke-foreground" strokeWidth={3} />
      ))}
    </svg>
  );
};

/** 03 — 의료 LLM: Retrieval 우선 — 문서 스택에서 검증된 응답 하나로 수렴 */
const MedicalRetrieval = () => (
  <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
    {[0, 1, 2].map((i) => (
      <rect
        key={i}
        x={16 + i * 10}
        y={14 + i * 10}
        width={72}
        height={52}
        className={i === 2 ? 'fill-background stroke-foreground' : 'fill-muted stroke-foreground/50'}
        strokeWidth={3}
      />
    ))}
    {[0, 1, 2].map((i) => (
      <line key={i} x1={46} y1={34 + i * 10} x2={92} y2={34 + i * 10} className="stroke-foreground/60" strokeWidth={3} />
    ))}
    <path d="M 120 44 L 180 44" className="stroke-foreground" strokeWidth={3} />
    <path d="M 172 36 L 182 44 L 172 52" className="stroke-foreground" strokeWidth={3} fill="none" />
    <rect x={196} y={20} width={100} height={48} className="fill-[#0044FF] stroke-foreground" strokeWidth={3} />
    {/* medical cross */}
    <rect x={214} y={38} width={20} height={8} className="fill-background" />
    <rect x={220} y={32} width={8} height={20} className="fill-background" />
    <line x1={248} y1={36} x2={284} y2={36} className="stroke-background" strokeWidth={4} />
    <line x1={248} y1={50} x2={272} y2={50} className="stroke-background/70" strokeWidth={4} />
  </svg>
);

/** 04 — 변압기 음향 진단: Mel-Spectrogram 그리드 (노이즈 → 억제 후 신호 강조) */
const Spectrogram = () => {
  const cols = 16;
  const rows = 5;
  // deterministic pseudo-noise pattern
  const cell = (c: number, r: number) => {
    const v = (c * 7 + r * 13 + ((c * r) % 5) * 11) % 10;
    const signal = r === 2 && c >= 5 && c <= 12;
    const strong = signal && c >= 7 && c <= 10;
    if (strong) return 'fill-[#FF3300]';
    if (signal) return 'fill-[#0044FF]';
    if (v > 7) return 'fill-foreground/50';
    if (v > 5) return 'fill-foreground/25';
    return 'fill-foreground/10';
  };
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <rect key={`${r}-${c}`} x={8 + c * 19} y={8 + r * 17} width={16} height={14} className={cell(c, r)} />
        ))
      )}
    </svg>
  );
};

/** 05 — 시계열 예측: 실측(노이즈 점) 위 앙상블 예측 곡선 + 예측 구간 */
const TimeSeries = () => {
  const pts = [
    [10, 70], [40, 62], [70, 66], [100, 50], [130, 56], [160, 40], [190, 46], [220, 30], [250, 36], [285, 22],
  ];
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const band = `M 190 46 L 220 24 L 250 32 L 285 12 L 285 34 L 250 44 L 220 40 L 190 50 Z`;
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      <path d={band} className="fill-[#FF3300]/25" />
      <path d={line} className="stroke-[#0044FF]" strokeWidth={4} fill="none" />
      {pts.map((p, i) => (
        <rect key={i} x={p[0] - 4} y={p[1] + (i % 3 === 0 ? 8 : 12)} width={8} height={8} className="fill-foreground" />
      ))}
      <line x1={190} y1={4} x2={190} y2={VIEW_H - 4} className="stroke-foreground/40" strokeWidth={2} strokeDasharray="5 5" />
    </svg>
  );
};

const MOTIFS: Record<MotifKind, { node: React.ReactNode; label: string }> = {
  voice: { node: <VoiceWaveform />, label: 'Voice / HotWord' },
  rag: { node: <RagNodes />, label: 'Intent → RAG' },
  medical: { node: <MedicalRetrieval />, label: 'Retrieval-First' },
  spectrogram: { node: <Spectrogram />, label: 'Mel-Spectrogram' },
  timeseries: { node: <TimeSeries />, label: 'Forecast + Ensemble' },
};

export type { MotifKind };

export default function ProjectGraphic({ kind, className = '' }: { kind: MotifKind; className?: string }) {
  const motif = MOTIFS[kind];
  return (
    <div className={`border-4 border-foreground bg-background ${className}`} data-testid={`graphic-${kind}`}>
      <div className="h-20 md:h-24 px-2 py-1.5">{motif.node}</div>
      <div className="border-t-4 border-foreground px-3 py-1 text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center justify-between gap-2">
        <span>{motif.label}</span>
        <span className="w-2.5 h-2.5 bg-[#FF3300] shrink-0" />
      </div>
    </div>
  );
}
