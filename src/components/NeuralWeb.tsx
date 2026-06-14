import { motion } from "motion/react";
import { useMemo } from "react";

// Mesmerizing animated neural network background overlay
export function NeuralWeb({ density = 14 }: { density?: number }) {
  const nodes = useMemo(() => {
    const rng = mulberry32(7);
    return Array.from({ length: density }, () => ({
      x: rng() * 100,
      y: rng() * 100,
      r: 1.2 + rng() * 1.8,
      d: 4 + rng() * 6,
    }));
  }, [density]);

  const edges = useMemo(() => {
    const out: Array<{ a: number; b: number; dist: number }> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 32) out.push({ a: i, b: j, dist: d });
      }
    }
    return out;
  }, [nodes]);

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--brand-glow)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="edgeStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--brand-glow)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {edges.map((e, i) => {
        const A = nodes[e.a];
        const B = nodes[e.b];
        const opacity = Math.max(0, 0.35 - e.dist / 120);
        return (
          <motion.line
            key={`e-${i}`}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke="url(#edgeStroke)"
            strokeWidth={0.12}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, opacity, 0] }}
            transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.3, ease: "easeInOut" }}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {nodes.map((n, i) => (
        <motion.circle
          key={`n-${i}`}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill="url(#nodeGlow)"
          initial={{ opacity: 0.2, scale: 0.8 }}
          animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: n.d, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
        />
      ))}
      {edges.slice(0, 6).map((e, i) => {
        const A = nodes[e.a];
        const B = nodes[e.b];
        return (
          <motion.circle
            key={`p-${i}`}
            r={0.55}
            fill="var(--brand-glow)"
            initial={{ cx: A.x, cy: A.y, opacity: 0 }}
            animate={{ cx: [A.x, B.x], cy: [A.y, B.y], opacity: [0, 1, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 1.5px var(--brand-glow))" }}
          />
        );
      })}
    </svg>
  );
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
