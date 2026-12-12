import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="06 · certifications"
          title="Verified learning."
          desc="Job simulations from Forage plus ISRO's geodata-analysis course — real programs, real completion dates."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.program} delay={(i % 3) * 0.07}>
              <div className="glass glow-hover h-full rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  {c.org}
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">{c.program}</p>
                <p className="txt-dim mt-1 font-mono text-xs">completed {c.date}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
