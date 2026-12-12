"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SkillGroupT } from "@/lib/data";

export default function SkillGroup({ group }: { group: SkillGroupT }) {
  const reduce = useReducedMotion();
  return (
    <div className="glass glow-hover rounded-2xl p-6">
      <h3 className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
        {group.title}
      </h3>
      <p className="txt-dim mt-1 text-xs">{group.blurb}</p>
      <ul className="mt-5 space-y-4">
        {group.skills.map((s, i) => (
          <li key={s.name}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-slate-700 dark:text-slate-200">{s.name}</span>
              <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">{s.level}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-cyan-400 via-sky-400 to-violet-400"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1, ease: "easeOut", delay: i * 0.06 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
