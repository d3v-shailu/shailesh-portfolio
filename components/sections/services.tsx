import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { ArrowRightIcon } from "@/components/icons";
import { profile, services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="07 · services"
          title="Need something built?"
          desc="Indicative starting prices — final quote depends on scope. Every engagement is security-hardened by default."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glass glow-hover flex h-full flex-col rounded-2xl p-7">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-3 font-mono text-sm txt-dim">
                  starting at{" "}
                  <span className="text-xl font-bold text-cyan-700 dark:text-cyan-300">{s.price}</span>
                </p>
                <ul className="txt-dim mt-5 space-y-2.5 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400">▸</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(`Quote request — ${s.title}`)}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-sm text-cyan-700 hover:underline dark:text-cyan-400"
                >
                  Get a quote <ArrowRightIcon className="size-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
