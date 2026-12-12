import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { PinIcon } from "@/components/icons";

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="01 · about"
          title="Engineer first — everything else by shipping."
        />

        <div className="grid gap-8 lg:grid-cols-[1.3fr,1fr]">
          <Reveal>
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                I&apos;m an <strong className="text-slate-900 dark:text-white">AI/ML engineer and full-stack developer</strong>{" "}
                from Ballia, Uttar Pradesh. I ship production AI systems end to end — from LLM integration,
                AI agents and data pipelines to responsive web apps and REST APIs.
              </p>
              <p>
                Currently at{" "}
                <strong className="text-slate-900 dark:text-white">Vaididea (SWASTIK Telemedicine)</strong> as
                AI/ML Engineer &amp; Security Analyst (since Jan 2026) — building a Doctor Specialist agent on
                NVIDIA NIM, FastAPI and PostgreSQL, and owning backend security for the platform. Before that,
                freelance full-stack work for real clients (since Jun 2025): school websites, broken
                admissions funnels, hydration bugs.
              </p>
              <p>
                I also serve as{" "}
                <strong className="text-slate-900 dark:text-white">GDS BPM (Branch Postmaster)</strong> with the
                Department of India Post (since Jun 2026) — a government role I hold alongside engineering. It
                taught me operational discipline: every rupee accounted for, every deadline real.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["LLM agents", "ML calibration", "Backend security", "Product delivery"].map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass glow-hover rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                education — the honest version
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">BSc Mathematics — 2 years (2024–2026)</strong>
                <br />
                Satish Chandra College, Ballia. Coursework in Mathematics, Physics and Computer Programming.
              </p>
              <p className="txt-dim mt-3 text-sm leading-relaxed">
                Left in the 3rd year after joining the Department of India Post. Currently preparing for{" "}
                <strong className="text-slate-800 dark:text-slate-200">CUET</strong> to pursue a BCA / BTech —
                formal education on my terms, alongside professional work.
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-slate-200/70 pt-4 font-mono text-[11px] dark:border-white/10">
                <PinIcon className="size-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <span className="txt-dim">Ballia, Uttar Pradesh, India · Hindi (native) · English (professional)</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
