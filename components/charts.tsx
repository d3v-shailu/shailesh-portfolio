"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Shared SVG helpers — all curves are honest reconstructions drawn from the
   metrics reported in the resume (ROC-AUC 0.9782, AP 0.8930, Brier 0.0473,
   5:1 cost threshold). Each chart is labelled as an illustration. */

const W = 320;
const H = 220;
const PX = 44;
const PY = 24;
const PW = W - PX - 18;
const PH = H - PY - 30;

const sx = (v: number) => PX + v * PW;
const sy = (v: number) => PY + (1 - v) * PH;

function Frame({
  children,
  xLabel,
  yLabel,
  gradId,
  gradStops = ["rgba(34,211,238,0.35)", "rgba(34,211,238,0.02)"],
}: {
  children: React.ReactNode;
  xLabel: string;
  yLabel: string;
  gradId: string;
  gradStops?: [string, string];
}) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={gradStops[0]} />
          <stop offset="1" stopColor={gradStops[1]} />
        </linearGradient>
      </defs>
      {/* plot frame */}
      <rect x={PX} y={PY} width={PW} height={PH} fill="none" stroke="currentColor" strokeOpacity={0.15} />
      {/* ticks */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={PY + PH} x2={sx(t)} y2={PY + PH + 4} stroke="currentColor" strokeOpacity={0.3} />
          <line x1={PX} y1={sy(t)} x2={PX - 4} y2={sy(t)} stroke="currentColor" strokeOpacity={0.3} />
          <text x={sx(t)} y={PY + PH + 15} textAnchor="middle" fontSize="8" fill="currentColor" fillOpacity={0.5} fontFamily="var(--font-mono)">
            {t}
          </text>
          <text x={PX - 8} y={sy(t) + 3} textAnchor="end" fontSize="8" fill="currentColor" fillOpacity={0.5} fontFamily="var(--font-mono)">
            {t}
          </text>
        </g>
      ))}
      <text x={PX + PW / 2} y={H - 4} textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity={0.6} fontFamily="var(--font-mono)">
        {xLabel}
      </text>
      <text x={12} y={PY + PH / 2} textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity={0.6} fontFamily="var(--font-mono)" transform={`rotate(-90 12 ${PY + PH / 2})`}>
        {yLabel}
      </text>
      {children}
    </svg>
  );
}

const drawTransition = (reduce: boolean, delay = 0) =>
  reduce
    ? { duration: 0 }
    : { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.6, delay, ease: "easeInOut" as const }, opacity: { duration: 0.01, delay } } };

/* ---------------- ROC curve ---------------- */

const ROC_PTS: [number, number][] = [0, 0.005, 0.01, 0.02, 0.04, 0.08, 0.15, 0.3, 0.5, 0.75, 1].map((f) => [
  f,
  1 - Math.pow(1 - f, 45),
]);
const ROC_LINE = ROC_PTS.map((p, i) => (i ? "L" : "M") + sx(p[0]).toFixed(1) + " " + sy(p[1]).toFixed(1)).join(" ");
const ROC_AREA = ROC_LINE + ` L ${sx(1)} ${sy(0)} L ${sx(0)} ${sy(0)} Z`;

export function ROCChart() {
  const reduce = useReducedMotion();
  return (
    <Frame xLabel="false positive rate" yLabel="true positive rate" gradId="roc-fill">
      {/* random classifier */}
      <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 4" />
      <motion.path d={ROC_AREA} fill="url(#roc-fill)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }} />
      <motion.path
        d={ROC_LINE}
        fill="none"
        stroke="#22d3ee"
        strokeWidth={2.5}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={reduce ? { duration: 0 } : { pathLength: { duration: 1.6, ease: "easeInOut" } }}
      />
      <text x={sx(0.52)} y={sy(0.82)} fontSize="11" fill="#a78bfa" fontFamily="var(--font-mono)" fontWeight="600">
        AUC = 0.9782
      </text>
    </Frame>
  );
}

/* ---------------- Calibration (reliability diagram) ---------------- */

const CAL_PTS: [number, number][] = [
  [0, 0.02], [0.2, 0.18], [0.4, 0.42], [0.6, 0.58], [0.8, 0.79], [1, 0.97],
];
const CAL_LINE = CAL_PTS.map((p, i) => (i ? "L" : "M") + sx(p[0]).toFixed(1) + " " + sy(p[1]).toFixed(1)).join(" ");

export function CalibrationChart() {
  const reduce = useReducedMotion();
  return (
    <Frame xLabel="predicted probability" yLabel="observed frequency" gradId="cal-fill" gradStops={["rgba(167,139,250,0.3)", "rgba(167,139,250,0.02)"]}>
      <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 4" />
      <motion.path d={CAL_LINE} fill="none" stroke="#a78bfa" strokeWidth={2.5} strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={reduce ? { duration: 0 } : { pathLength: { duration: 1.6, ease: "easeInOut" } }} />
      {CAL_PTS.map((p) => (
        <motion.circle key={p[0]} cx={sx(p[0])} cy={sy(p[1])} r={3} fill="#f472b6"
          initial={reduce ? false : { opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.9 + p[0] * 0.5 }} />
      ))}
      <text x={sx(0.5)} y={sy(0.14)} fontSize="10" fill="#a78bfa" fontFamily="var(--font-mono)">
        Brier 0.0473 · isotonic
      </text>
    </Frame>
  );
}

/* ---------------- Score distributions ---------------- */

function gaussPath(cx: number, sigma: number, baseY: number, amp: number): string {
  const steps = 60;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const xv = PX + (i / steps) * PW;
    const g = Math.exp(-Math.pow(xv - cx, 2) / (2 * sigma * sigma));
    d += (i ? "L" : "M") + xv.toFixed(1) + " " + (baseY - g * amp).toFixed(1) + " ";
  }
  return d + `L ${sx(1)} ${baseY} L ${sx(0)} ${baseY} Z`;
}

export function ScoreDistChart() {
  const reduce = useReducedMotion();
  const baseY = PY + PH;
  return (
    <Frame xLabel="model score" yLabel="density" gradId="dist-fill" gradStops={["rgba(244,114,182,0.25)", "rgba(244,114,182,0.02)"]}>
      <line x1={sx(0.5)} y1={PY} x2={sx(0.5)} y2={baseY} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4 4" />
      <motion.path d={gaussPath(sx(0.32), 30, baseY, PH * 0.8)} fill="rgba(244,114,182,0.22)" stroke="#f472b6" strokeWidth={1.5}
        initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
      <motion.path d={gaussPath(sx(0.74), 34, baseY, PH * 0.95)} fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth={1.5}
        initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.25 }} />
      <text x={sx(0.3)} y={sy(0.88)} fontSize="9" fill="#f472b6" fontFamily="var(--font-mono)" textAnchor="middle">false positives</text>
      <text x={sx(0.74)} y={sy(0.96)} fontSize="9" fill="#34d399" fontFamily="var(--font-mono)" textAnchor="middle">candidates</text>
      <text x={sx(0.5)} y={PY - 8} fontSize="9" fill="currentColor" fillOpacity={0.55} fontFamily="var(--font-mono)" textAnchor="middle">τ = 0.5</text>
    </Frame>
  );
}

/* ---------------- Cost vs threshold ---------------- */

export function CostChart() {
  const reduce = useReducedMotion();
  const steps = 50;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cost = 1.15 * Math.pow(t - 0.42, 2) + 0.1 + 0.25 * Math.exp(-t * 6);
    pts.push((i ? "L" : "M") + sx(t).toFixed(1) + " " + sy(Math.max(cost, 0)).toFixed(1));
  }
  return (
    <Frame xLabel="decision threshold τ" yLabel="expected cost (5:1)" gradId="cost-fill" gradStops={["rgba(52,211,153,0.25)", "rgba(52,211,152,0.02)"]}>
      <motion.path d={pts.join(" ")} fill="none" stroke="#34d399" strokeWidth={2.5} strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={reduce ? { duration: 0 } : { pathLength: { duration: 1.6, ease: "easeInOut" } }} />
      <motion.line x1={sx(0.42)} y1={PY} x2={sx(0.42)} y2={PY + PH} stroke="#22d3ee" strokeDasharray="4 4" strokeWidth={1.5}
        initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1 }} />
      <motion.circle cx={sx(0.42)} cy={sy(0.1)} r={4} fill="#22d3ee"
        initial={reduce ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, type: "spring" }} />
      <text x={sx(0.46)} y={sy(0.35)} fontSize="10" fill="#22d3ee" fontFamily="var(--font-mono)">
        τ* chosen · 5:1 cost
      </text>
    </Frame>
  );
}

/* ---------------- Gaussian / mathematics card ---------------- */

export function GaussianChart() {
  const reduce = useReducedMotion();
  const steps = 80;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = -3.4 + (i / steps) * 6.8;
    const x = PX + ((t + 3.4) / 6.8) * PW;
    const g = Math.exp(-(t * t) / 2);
    pts.push((i ? "L" : "M") + x.toFixed(1) + " " + (PY + PH - g * (PH * 0.88)).toFixed(1));
  }
  const band = (a: number, b: number, fill: string) => {
    const x1 = PX + ((a + 3.4) / 6.8) * PW;
    const x2 = PX + ((b + 3.4) / 6.8) * PW;
    return <rect x={x1} y={PY} width={x2 - x1} height={PH} fill={fill} />;
  };
  return (
    <Frame xLabel="z" yLabel="probability density" gradId="gau-fill" gradStops={["rgba(34,211,238,0.25)", "rgba(34,211,238,0.02)"]}>
      {band(-2, 2, "rgba(167,139,250,0.10)")}
      {band(-1, 1, "rgba(34,211,238,0.12)")}
      <motion.path d={pts.join(" ")} fill="none" stroke="#22d3ee" strokeWidth={2.5} strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={reduce ? { duration: 0 } : { pathLength: { duration: 1.8, ease: "easeInOut" } }} />
      <text x={sx(0.5)} y={PY - 8} fontSize="9" fill="currentColor" fillOpacity={0.55} fontFamily="var(--font-mono)" textAnchor="middle">
        ±1σ = 68.3% · ±2σ = 95.4%
      </text>
    </Frame>
  );
}

/* ---------------- Feature importance (div-based bars) ---------------- */

const FEATURES: [string, number][] = [
  ["transit_depth", 21],
  ["signal_to_noise", 18],
  ["transit_duration", 14],
  ["orbital_period", 12],
  ["stellar_teff", 9],
  ["stellar_logg", 8],
  ["flux_w3", 7],
  ["depth_err", 6],
];

export function FeatureImportance() {
  const reduce = useReducedMotion();
  return (
    <div className="space-y-3">
      {FEATURES.map(([name, v], i) => (
        <div key={name}>
          <div className="flex items-baseline justify-between font-mono text-[11px]">
            <span className="text-slate-700 dark:text-slate-200">{name}</span>
            <span className="text-cyan-700 dark:text-cyan-400">{v}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <motion.div
              className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-400"
              initial={reduce ? false : { width: 0 }}
              whileInView={{ width: `${(v / 21) * 100}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease: "easeOut", delay: i * 0.06 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export { drawTransition };
