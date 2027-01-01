"use client";

import { motion, useReducedMotion } from "framer-motion";

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  r: number;
  accent?: boolean;
  label?: string;
}

const NODES: NetworkNode[] = [
  { id: "n1", x: 180, y: 74, r: 6, accent: true, label: "Protocol" },
  { id: "n2", x: 96, y: 124, r: 4.5 },
  { id: "n3", x: 266, y: 120, r: 4.5 },
  { id: "n4", x: 180, y: 158, r: 8, accent: true, label: "Consensus" },
  { id: "n5", x: 76, y: 208, r: 5 },
  { id: "n6", x: 286, y: 204, r: 5, label: "dApps" },
  { id: "n7", x: 142, y: 248, r: 4.5 },
  { id: "n8", x: 224, y: 252, r: 5.5, accent: true, label: "Assets" },
  { id: "n9", x: 180, y: 296, r: 4.5 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 3],
  [2, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [3, 5],
  [3, 6],
  [3, 7],
  [4, 6],
  [5, 7],
  [6, 7],
  [6, 8],
  [7, 8],
];

const PULSE_PATHS = [
  { d: "M 180 74 L 180 158 L 286 204", delay: 0 },
  { d: "M 96 124 L 180 158 L 224 252", delay: 1.1 },
  { d: "M 266 120 L 180 158 L 76 208 L 142 248", delay: 2.2 },
];

export function Web3NetworkVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-[#30332B] bg-gradient-to-br from-[#20221E] via-[#161814] to-[#10110F] p-5 sm:p-6 shadow-2xl shadow-black/60"
    >
      {/* Top hairline accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C4F55C]/80 to-transparent" />

      {/* Subtle ambient lime glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(196,245,92,0.12)_0%,transparent_65%)]" />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#30332B]/80 pb-3.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A4A99B]">
          DECENTRALIZED TOPOLOGY
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#C4F55C]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C4F55C] motion-safe:animate-pulse" />
          Mesh Architecture
        </span>
      </div>

      {/* 3D Isometric Spatial Network Stage */}
      <div className="relative flex items-center justify-center py-4 perspective-1200">
        {/* Background tilted 3D lattice plane */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: [58, 55, 58],
                  rotateZ: [-14, -10, -14],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute h-64 w-64 rounded-3xl border border-[#30332B]/70 bg-[linear-gradient(to_right,rgba(48,51,43,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(48,51,43,0.45)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60"
        />

        {/* Depth ring */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [0.96, 1.03, 0.96], opacity: [0.3, 0.55, 0.3] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute h-52 w-52 rounded-full border border-dashed border-[#C4F55C]/25"
        />

        {/* Interconnected Node SVG */}
        <svg
          viewBox="0 0 360 340"
          className="relative z-10 h-auto w-full max-w-[340px]"
          fill="none"
        >
          <defs>
            <radialGradient id="web3NodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C4F55C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C4F55C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="web3EdgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4F55C" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#A4A99B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#30332B" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* Outer 3D isometric wireframe cube silhouette */}
          <polygon
            points="180,32 308,104 308,242 180,316 52,242 52,104"
            stroke="#30332B"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="rgba(16, 17, 15, 0.35)"
          />
          <line x1="180" y1="32" x2="180" y2="158" stroke="#30332B" strokeWidth="1" opacity="0.6" />
          <line x1="52" y1="242" x2="180" y2="158" stroke="#30332B" strokeWidth="1" opacity="0.6" />
          <line x1="308" y1="242" x2="180" y2="158" stroke="#30332B" strokeWidth="1" opacity="0.6" />

          {/* Interconnected mesh edges */}
          {EDGES.map(([fromIdx, toIdx]) => {
            const a = NODES[fromIdx];
            const b = NODES[toIdx];
            const isHighlighted = Boolean(a.accent && b.accent);
            return (
              <line
                key={`${a.id}-${b.id}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={isHighlighted ? "url(#web3EdgeGrad)" : "#30332B"}
                strokeWidth={isHighlighted ? 1.5 : 1}
              />
            );
          })}

          {/* Subtle lime signal pulses traveling along protocol paths */}
          {!shouldReduceMotion &&
            PULSE_PATHS.map((pulse, idx) => (
              <motion.path
                key={idx}
                d={pulse.d}
                stroke="#C4F55C"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 0.85],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: 3.6,
                  delay: pulse.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

          {/* Network nodes */}
          {NODES.map((node, idx) => (
            <g key={node.id}>
              {node.accent && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r * 2.8}
                  fill="url(#web3NodeGlow)"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.25, 1], opacity: [0.6, 0.95, 0.6] }
                  }
                  transition={{
                    duration: 3.4,
                    delay: idx * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r + 3.5}
                fill="#10110F"
                stroke={node.accent ? "#C4F55C" : "#30332B"}
                strokeWidth="1.25"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r * 0.58}
                fill={node.accent ? "#C4F55C" : "#A4A99B"}
              />
              {node.label && (
                <text
                  x={node.x + (node.x > 200 ? 12 : node.x < 150 ? -12 : 14)}
                  y={node.y + 3}
                  textAnchor={node.x < 150 ? "end" : "start"}
                  fill="#A4A99B"
                  fontSize="9.5"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  letterSpacing="0.06em"
                >
                  {node.label.toUpperCase()}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom Legend Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#30332B]/80 pt-3.5 font-mono text-[10px] text-[#7E8375]">
        <span>Protocol · Ownership · Applications</span>
        <span className="text-[#A4A99B]">Infrastructure &amp; Growth</span>
      </div>
    </div>
  );
}
