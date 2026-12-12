"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

type Row = { kind: "cmd" | "out"; text: string };

const FRAMES: { cmd: string; out: string[] }[] = [
  {
    cmd: "whoami",
    out: ["shailesh-gond — ai/ml engineer & full-stack developer", "location: ballia, uttar pradesh, india"],
  },
  {
    cmd: "skills --list",
    out: [
      "ai/ml      python · lightgbm · xgboost · shap · optuna · llm agents",
      "web        next.js · typescript · fastapi · postgresql · redis",
      "security   idor · rls bypass · jwt · websocket auth · audits",
    ],
  },
  {
    cmd: "projects --featured",
    out: [
      "exoplanet-finder   ROC-AUC 0.9782 · NASA Kepler TCE classifier",
      "reelflow           ai cross-platform video publisher · live",
      "vaididea-agent     doctor specialist agent · NVIDIA NIM",
    ],
  },
  {
    cmd: "contact --info",
    out: [`email     ${profile.email}`, `github    github.com/d3v-shailu`],
  },
  {
    cmd: "uptime --career",
    out: ["1.5+ years building & shipping production systems"],
  },
];

const FLAT: Row[] = FRAMES.flatMap((f) => [
  { kind: "cmd" as const, text: f.cmd },
  ...f.out.map((o) => ({ kind: "out" as const, text: o })),
]);

export default function Terminal() {
  const [rows, setRows] = useState<Row[]>([]);
  const [typing, setTyping] = useState("");
  const [staticMode, setStaticMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRows(FLAT);
      setStaticMode(true);
      return;
    }
    let cancelled = false;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    (async () => {
      while (!cancelled) {
        setRows([]);
        for (const frame of FRAMES) {
          for (let i = 1; i <= frame.cmd.length; i++) {
            if (cancelled) return;
            setTyping(frame.cmd.slice(0, i));
            await sleep(45 + Math.random() * 40);
          }
          setRows((r) => [...r.slice(-14), { kind: "cmd", text: frame.cmd }]);
          setTyping("");
          await sleep(350);
          for (const o of frame.out) {
            if (cancelled) return;
            setRows((r) => [...r.slice(-14), { kind: "out", text: o }]);
            await sleep(140);
          }
          await sleep(2000);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="h-[300px] overflow-hidden p-4 font-mono text-[13px] leading-relaxed">
      <div className="flex h-full flex-col justify-end">
        {rows.map((row, i) =>
          row.kind === "cmd" ? (
            <p key={i} className="truncate">
              <span className="text-cyan-600 dark:text-cyan-400">$ </span>
              <span className="text-slate-800 dark:text-slate-200">{row.text}</span>
            </p>
          ) : (
            <p key={i} className="truncate txt-dim">
              {row.text}
            </p>
          )
        )}
        {!staticMode && (
          <p>
            <span className="text-cyan-600 dark:text-cyan-400">$ </span>
            <span className="text-slate-800 dark:text-slate-200">{typing}</span>
            <span className="animate-blink text-cyan-600 dark:text-cyan-400">▊</span>
          </p>
        )}
      </div>
    </div>
  );
}
