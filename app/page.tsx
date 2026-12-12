import Link from "next/link";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import Hero from "@/components/sections/hero";
import { ROCChart, ScoreDistChart } from "@/components/charts";
import { ArrowRightIcon } from "@/components/icons";
import { profile, projects } from "@/lib/data";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            kicker="featured work"
            title="Production systems, not tutorials."
            desc="A sample of what ships when model, backend and frontend are one person's job."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08} className={p.highlight ? "md:col-span-2" : ""}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link href="/projects" className="more-link">
              All {projects.length} projects →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-x">
          <SectionHeading
            kicker="the data lab"
            title="Where the numbers live."
            desc="ROC curves, calibration diagrams, score separation, cost-based thresholds — drawn honestly from real project metrics, with an interactive probability demo."
          />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="glass glow-hover rounded-2xl p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  ROC — Kepler classifier
                </p>
                <div className="mt-4 text-slate-700 dark:text-slate-200">
                  <ROCChart />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass glow-hover rounded-2xl p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  score separation
                </p>
                <div className="mt-4 text-slate-700 dark:text-slate-200">
                  <ScoreDistChart />
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link href="/lab" className="more-link">
              Explore the Data Lab →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-x">
          <Reveal>
            <div className="glass glow-hover rounded-3xl p-10 text-center">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Have an AI product, quant problem or full-stack role in mind?
              </h2>
              <p className="txt-dim mx-auto mt-3 max-w-xl">
                {profile.availability}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Get in touch <ArrowRightIcon className="size-4" />
                </Link>
                <a href={"mailto:" + profile.email} className="btn btn-ghost">
                  Email me directly
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
