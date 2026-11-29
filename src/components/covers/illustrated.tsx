/* Animated SVG/CSS cover illustrations for project cards. Pure CSS animation: cheap, no JS loop. */

export function PaperPulseCover() {
  const bars = [52, 34, 70, 44, 82, 58, 38];
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-6 bg-[#0c0a0e] px-6 sm:gap-10">
      <div className="flex h-[58%] items-end gap-2" aria-hidden>
        {bars.map((h, i) => (
          <span
            key={i}
            className="pp-bar w-3 rounded-t-[3px] bg-gradient-to-t from-wine to-lav sm:w-4"
            style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
      <div className="flex flex-col gap-4" aria-hidden>
        {[
          { label: "precision", off: 70, color: "#b9a6ff", d: "0s" },
          { label: "recall", off: 88, color: "#ffb59e", d: "0.6s" },
        ].map((g) => (
          <div key={g.label} className="flex flex-col items-center">
            <svg width="88" height="50" viewBox="0 0 88 50">
              <path d="M8 46 A36 36 0 0 1 80 46" fill="none" stroke="#2a2230" strokeWidth="7" strokeLinecap="round" />
              <path
                d="M8 46 A36 36 0 0 1 80 46"
                fill="none"
                stroke={g.color}
                strokeWidth="7"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                className="pp-gauge"
                style={{ ["--off" as string]: g.off, animationDelay: g.d }}
              />
              {/* random-guess baseline marker */}
              <line x1="23" y1="18" x2="28" y2="24" stroke="#9b91a3" strokeWidth="1.5" />
            </svg>
            <span className="-mt-1 font-mono text-[10px] text-muted-foreground">{g.label}</span>
          </div>
        ))}
        <span className="text-center font-mono text-[9px] text-muted-foreground/70">— vs random baseline</span>
      </div>
    </div>
  );
}

export function RagCover() {
  const nodes = [
    [120, 40], [150, 70], [118, 98], [165, 112], [140, 135], [180, 80], [105, 70],
  ];
  const edges = [[0, 1], [1, 2], [2, 4], [1, 5], [3, 4], [0, 6], [6, 2], [5, 3]];
  return (
    <div className="absolute inset-0 bg-[#0c0a0e]">
      <svg viewBox="0 0 320 176" className="h-full w-full" aria-hidden>
        {/* pages flowing into the vector store */}
        {[0, 1, 2].map((i) => (
          <g key={i} className="rag-page" style={{ animationDelay: `${i * 1.1}s` }}>
            <rect x="14" y={48 + i * 6} width="34" height="44" rx="3" fill="#efeaf2" opacity="0.92" />
            {[0, 1, 2, 3, 4].map((l) => (
              <rect key={l} x="19" y={56 + i * 6 + l * 7} width={l % 2 ? 18 : 24} height="2.4" rx="1" fill="#0c0a0e" opacity="0.35" />
            ))}
          </g>
        ))}
        {/* vector graph */}
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#b9a6ff" strokeOpacity="0.35" />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={i % 3 ? "#b9a6ff" : "#ffb59e"} className="rag-node" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
        {/* chat bubble with a page citation */}
        <g className="rag-chat">
          <rect x="208" y="52" width="98" height="52" rx="10" fill="#141117" stroke="#b9a6ff" strokeOpacity="0.6" />
          <rect x="218" y="64" width="70" height="3" rx="1.5" fill="#efeaf2" opacity="0.7" />
          <rect x="218" y="72" width="54" height="3" rx="1.5" fill="#efeaf2" opacity="0.5" />
          <rect x="218" y="83" width="38" height="12" rx="6" fill="#8c2f55" />
          <text x="237" y="92" textAnchor="middle" fontSize="7" fill="#efeaf2" fontFamily="ui-monospace, monospace">
            p. 12
          </text>
        </g>
        <path d="M 52 70 Q 80 70 100 70" stroke="#ffb59e" strokeOpacity="0.5" strokeDasharray="3 4" fill="none" className="rag-flow" />
        <path d="M 186 78 Q 196 78 206 78" stroke="#ffb59e" strokeOpacity="0.5" strokeDasharray="3 4" fill="none" className="rag-flow" />
      </svg>
    </div>
  );
}
