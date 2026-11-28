const PRS = [16860, 16861, 16862, 16905, 16906];

/** Tilted 3D git graph: PR branches leave main, commits travel along them and merge back. */
export default function GitGraph() {
  const MAIN_Y = 170;
  const branches = PRS.map((n, i) => {
    const sx = 22 + i * 54;
    const top = 78 + (i % 2) * 26;
    const d = `M ${sx} ${MAIN_Y} C ${sx} ${MAIN_Y - 50}, ${sx + 6} ${top}, ${sx + 20} ${top} C ${sx + 34} ${top}, ${sx + 40} ${MAIN_Y - 50}, ${sx + 40} ${MAIN_Y}`;
    return { n, sx, top, d, delay: i * 0.9 };
  });
  return (
    <div className="p3d mx-auto w-full max-w-[320px]">
      <div style={{ animation: "sway 7s ease-in-out infinite alternate", transformStyle: "preserve-3d" }}>
        <svg viewBox="0 0 320 210" className="w-full overflow-visible">
          <defs>
            <filter id="gg-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* grid plane */}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="0" x2="320" y1={20 + i * 26} y2={20 + i * 26} stroke="#2a2230" strokeWidth="0.6" />
          ))}
          <line x1="6" x2="314" y1={MAIN_Y} y2={MAIN_Y} stroke="#b9a6ff" strokeWidth="2.4" strokeLinecap="round" />
          <text x="8" y={MAIN_Y + 20} fill="#9b91a3" fontSize="10" fontFamily="var(--font-geist-mono), monospace">
            stdlib-js · main
          </text>
          {branches.map((b) => (
            <g key={b.n}>
              <path d={b.d} fill="none" stroke="#8c2f55" strokeWidth="1.6" />
              <circle cx={b.sx} cy={MAIN_Y} r="3.2" fill="#b9a6ff" />
              <circle cx={b.sx + 40} cy={MAIN_Y} r="4" fill="#ffb59e" filter="url(#gg-glow)" />
              <circle cx={b.sx + 20} cy={b.top} r="3" fill="#b9a6ff" filter="url(#gg-glow)" />
              <text
                x={b.sx + 20}
                y={b.top - 9}
                textAnchor="middle"
                fill="#efeaf2"
                fontSize="9.5"
                fontFamily="var(--font-geist-mono), monospace"
              >
                #{b.n}
              </text>
              <circle r="3.4" fill="#ffb59e" filter="url(#gg-glow)">
                <animateMotion dur="4.5s" begin={`${b.delay}s`} repeatCount="indefinite" path={b.d} />
              </circle>
            </g>
          ))}
          <circle r="3" fill="#b9a6ff" filter="url(#gg-glow)">
            <animateMotion dur="6s" repeatCount="indefinite" path={`M 6 ${MAIN_Y} L 314 ${MAIN_Y}`} />
          </circle>
        </svg>
      </div>
    </div>
  );
}
