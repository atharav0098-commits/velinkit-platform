"use client";

import { motion, useReducedMotion } from "framer-motion";
import { products } from "@/lib/products";

const COPPER = "#b4531f";

const NODES = [
  { x: 300, y: 74 },
  { x: 492, y: 372 },
  { x: 108, y: 372 },
];

/**
 * Hero ecosystem diagram — a "circuit of products" orbiting the VELINKIT mark.
 * Hairlines draw themselves in; copper pulses travel the paths on load.
 */
export function EcosystemDiagram() {
  const reduce = useReducedMotion();

  const paths = [
    "M300 186 C300 152 300 130 300 112",
    "M341 243 C392 272 430 306 462 336",
    "M259 243 C208 272 170 306 138 336",
  ];

  return (
    <svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Diagram: three VELINKIT products connected to the central VELINKIT mark"
      className="block h-auto w-full"
    >
      <defs>
        <radialGradient id="vk-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COPPER} stopOpacity="0.16" />
          <stop offset="100%" stopColor={COPPER} stopOpacity="0" />
        </radialGradient>
        {paths.map((d, i) => (
          <path key={i} id={`vk-path-${i}`} d={d} />
        ))}
      </defs>

      <circle cx="300" cy="243" r="196" fill="url(#vk-glow)" />

      {/* instrument rings */}
      {[138, 196].map((r, i) => (
        <motion.circle
          key={r}
          cx="300"
          cy="243"
          r={r}
          fill="none"
          stroke="#e3dfd7"
          strokeWidth="1"
          strokeDasharray="3 7"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "300px 243px" }}
        />
      ))}

      {/* connection hairlines */}
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#cfc9be"
          strokeWidth="1.25"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.35 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      {/* copper pulses travelling the paths */}
      {!reduce &&
        paths.map((d, i) => (
          <circle key={`p-${d}`} r="3.5" fill={COPPER}>
            <animateMotion dur="3.2s" begin={`${1.2 + i * 0.5}s`} repeatCount="indefinite" path={d} />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.12;0.8;1"
              dur="3.2s"
              begin={`${1.2 + i * 0.5}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

      {/* central mark */}
      <motion.g
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "300px 243px" }}
      >
        <circle cx="300" cy="243" r="56" fill="#141414" />
        <path d="M277 224 L296 258" stroke="#f7f5f1" strokeWidth="5" strokeLinecap="square" />
        <path d="M306 224 L325 258" stroke="#f7f5f1" strokeWidth="5" strokeLinecap="square" />
        <path d="M300 252 L306.5 263 L300 269 L293.5 263 Z" fill={COPPER} />
        <text
          x="300"
          y="316"
          textAnchor="middle"
          fill="#141414"
          fontSize="12"
          fontWeight="600"
          letterSpacing="3.4"
          fontFamily="var(--font-display)"
        >
          VELINKIT
        </text>
      </motion.g>

      {/* product nodes */}
      {products.slice(0, 3).map((p, i) => {
        const n = NODES[i];
        return (
          <motion.g
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect
              x={n.x - 38}
              y={n.y - 38}
              width="76"
              height="76"
              rx="4"
              fill="#ffffff"
              stroke="#e3dfd7"
            />
            <rect x={n.x - 38} y={n.y - 38} width="76" height="3" fill={COPPER} opacity="0.9" />
            <text
              x={n.x}
              y={n.y + 6}
              textAnchor="middle"
              fill="#141414"
              fontSize="13"
              fontWeight="600"
              letterSpacing="1.6"
              fontFamily="var(--font-mono)"
            >
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={n.x}
              y={n.y + 68}
              textAnchor="middle"
              fill="#5f5b53"
              fontSize="12.5"
              fontFamily="var(--font-display)"
            >
              {p.shortName}
            </text>
            <text
              x={n.x}
              y={n.y + 86}
              textAnchor="middle"
              fill={p.status === "live" ? COPPER : "#756f65"}
              fontSize="10"
              letterSpacing="1.6"
              fontFamily="var(--font-mono)"
            >
              {p.status === "live" ? "LIVE" : "SOON"}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
