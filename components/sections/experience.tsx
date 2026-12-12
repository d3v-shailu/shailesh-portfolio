import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="04 · experience"
          title="Three tracks, one operator."
          desc="Production AI, freelance client work and a government posting — run in parallel, not as excuses."
        />
        <div className="relative ml-2 border-l-2 border-slate-200 dark:border-white/10 pl-8">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.08} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[41px] top-1 size-3 rounded-full bg-linear-to-r from-cyan-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
              <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">{e.period}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {e.role} <span className="txt-dim font-normal">· {e.org}</span>
              </h3>
              <ul className="txt-dim mt-3 space-y-2 text-sm leading-relaxed">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
