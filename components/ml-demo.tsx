"use client";

import { useMemo, useState } from "react";
import { ExternalIcon } from "./icons";
import { profile } from "@/lib/data";

export default function MLDemo() {
  const [depth, setDepth] = useState(3500);
  const [sn, setSn] = useState(12);
  const [period, setPeriod] = useState(8);

  const { prob, depthN, snN, perN } = useMemo(() => {
    const d = Math.min(Math.max((depth - 300) / 12000, 0), 1);
    const s = Math.min(Math.max((sn - 3) / 37, 0), 1);
    const p = Math.min(Math.max(1 - Math.abs(Math.log10(period) - 0.9) / 1.6, 0), 1);
    const z = -3.1 + 3.4 * s + 2.8 * d + 0.9 * p;
    return { prob: 1 / (1 + Math.exp(-z)), depthN: d, snN: s, perN: p };
  }, [depth, sn, period]);

  const candidate = prob >= 0.5;

  const sliders = [
    { label: "transit_depth", unit: "ppm", min: 300, max: 15000, step: 50, value: depth, set: setDepth },
    { label: "signal_to_noise", unit: "σ", min: 3, max: 40, step: 0.5, value: sn, set: setSn },
    { label: "orbital_period", unit: "days", min: 0.5, max: 200, step: 0.5, value: period, set: setPeriod },
  ];

  return (
    <div className="glass glow-hover grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1.2fr,1fr]">
      <div>
        <div className="space-y-5">
          {sliders.map((s) => (
            <label key={s.label} className="block">
              <div className="flex items-baseline justify-between font-mono text-xs">
                <span className="text-slate-700 dark:text-slate-200">{s.label}</span>
                <span className="text-cyan-700 dark:text-cyan-400">
                  {s.value} {s.unit}
                </span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.value}
                onChange={(e) => s.set(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-cyan-500 dark:bg-white/10"
                aria-label={s.label}
              />
            </label>
          ))}
        </div>
        <p className="txt-dim mt-6 font-mono text-[11px] leading-relaxed">
          heuristic logistic demo — normalized(σ, depth, period) → sigmoid(z). for UI illustration only;
          the production model is a LightGBM classifier on 23 physics-informed features (ROC-AUC 0.9782).
        </p>
      </div>

      <div className="flex flex-col justify-center rounded-xl border border-slate-200/70 bg-slate-950/5 p-6 text-center dark:border-white/10 dark:bg-white/[0.03]">
        <p className="font-mono text-xs uppercase tracking-widest txt-dim">classification</p>
        <p
          className={`mt-3 font-mono text-4xl font-bold sm:text-5xl ${
            candidate ? "text-emerald-500 dark:text-emerald-400" : "text-rose-500 dark:text-rose-400"
          }`}
        >
          {(prob * 100).toFixed(1)}%
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-400 transition-all duration-500"
            style={{ width: `${prob * 100}%` }}
          />
        </div>
        <span
          className={`mx-auto mt-5 inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-xs font-semibold ${
            candidate
              ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300"
              : "border-rose-400/40 bg-rose-400/10 text-rose-600 dark:text-rose-300"
          }`}
        >
          {candidate ? "● PLANET CANDIDATE" : "○ FALSE POSITIVE"}
        </span>
        <p className="txt-dim mt-4 font-mono text-[10px]">
          σ={snN.toFixed(2)} depth={depthN.toFixed(2)} period={perN.toFixed(2)}
        </p>
        <a
          href="https://github.com/d3v-shailu/exoplanett-finder"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-1.5 font-mono text-xs text-cyan-700 hover:underline dark:text-cyan-400"
        >
          see the real model <ExternalIcon className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
