// 커리어 모티브 추상 그래픽: 음향 스펙트로그램(파형) → 시계열 곡선 → LLM 토큰 블록
// 브루탈리스트 팔레트: 오프화이트 / 블랙 / 일렉트릭 블루 / 오렌지 포인트
const BLUE = '#0044FF';
const BLACK = '#17171a';
const ORANGE = '#FF5227';
const PAPER = '#f5f4f0';

// 결정적 의사난수 (렌더마다 동일한 그래픽)
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function HeroGraphic() {
  // 1) 스펙트로그램 바 (상단)
  const bars = Array.from({ length: 26 }, (_, i) => {
    const h = 18 + rand(i) * 120;
    return { x: 16 + i * 14.5, h };
  });

  // 2) 시계열 라인 (중단)
  const pts = Array.from({ length: 40 }, (_, i) => {
    const x = 16 + (i * 368) / 39;
    const y = 300 - Math.sin(i * 0.45) * 34 - rand(i + 50) * 22;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  // 3) LLM 토큰 블록 (하단)
  const tokens: { w: number; fill: string }[] = Array.from({ length: 14 }, (_, i) => ({
    w: 28 + rand(i + 99) * 52,
    fill: i % 5 === 0 ? BLUE : i % 7 === 3 ? ORANGE : PAPER,
  }));
  let tx = 16, ty = 392;
  const tokenRects = tokens.map((t, i) => {
    if (tx + t.w > 384) { tx = 16; ty += 40; }
    const r = { x: tx, y: ty, w: t.w, fill: t.fill, key: i };
    tx += t.w + 10;
    return r;
  });

  return (
    <svg
      viewBox="0 0 400 560"
      role="img"
      aria-label="음향 신호에서 시계열 예측, LLM 서비스로 이어지는 연구 커리어를 상징하는 추상 그래픽"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      data-testid="hero-graphic"
    >
      <rect width="400" height="560" fill={PAPER} />

      {/* SIGNAL — 스펙트로그램 바 */}
      <text x="16" y="34" fontFamily="Space Mono, monospace" fontSize="13" fontWeight="700" fill={BLACK} letterSpacing="2">01 / ACOUSTIC SIGNAL</text>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={176 - b.h} width="9" height={b.h} fill={i % 6 === 2 ? BLUE : BLACK} />
      ))}
      <line x1="16" y1="178" x2="384" y2="178" stroke={BLACK} strokeWidth="4" />

      {/* TIME SERIES — 예측 곡선 */}
      <text x="16" y="216" fontFamily="Space Mono, monospace" fontSize="13" fontWeight="700" fill={BLACK} letterSpacing="2">02 / TIME SERIES</text>
      <rect x="16" y="228" width="368" height="112" fill="none" stroke={BLACK} strokeWidth="3" />
      <polyline points={pts} fill="none" stroke={BLUE} strokeWidth="4" strokeLinejoin="round" />
      {/* 결측 구간 표시 */}
      <rect x="238" y="228" width="34" height="112" fill={ORANGE} opacity="0.25" />
      <line x1="238" y1="228" x2="238" y2="340" stroke={ORANGE} strokeWidth="2" strokeDasharray="6 5" />
      <line x1="272" y1="228" x2="272" y2="340" stroke={ORANGE} strokeWidth="2" strokeDasharray="6 5" />

      {/* LLM — 토큰 블록 */}
      <text x="16" y="380" fontFamily="Space Mono, monospace" fontSize="13" fontWeight="700" fill={BLACK} letterSpacing="2">03 / LLM SERVICE</text>
      {tokenRects.map((t) => (
        <rect key={t.key} x={t.x} y={t.y} width={t.w} height="28" fill={t.fill} stroke={BLACK} strokeWidth="3" />
      ))}

      {/* 마침 라벨 */}
      <rect x="16" y="496" width="368" height="44" fill={BLACK} />
      <text x="32" y="524" fontFamily="Space Mono, monospace" fontSize="15" fontWeight="700" fill={PAPER} letterSpacing="2">SIGNAL → FORECAST → SERVICE</text>
    </svg>
  );
}
