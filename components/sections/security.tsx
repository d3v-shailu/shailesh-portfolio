import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";

const vulnClasses = [
  "IDOR",
  "Supabase RLS bypass",
  "JWT secret reuse",
  "WebSocket auth bypass",
  "Secrets exposure",
  "Broken access control",
];

export default function Security() {
  return (
    <section id="security" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="05 · security"
          title="Breaking things to build them better."
          desc="Independent bug-bounty research on HackerOne, plus production security ownership — no findings inflated, no numbers invented."
        />

        <div className="grid gap-5 lg:grid-cols-[1fr,1.2fr]">
          <Reveal>
            <div className="glass glow-hover flex h-full flex-col justify-center rounded-2xl p-8 text-center">
              <p className="font-mono text-6xl font-bold text-gradient">118</p>
              <p className="txt-dim mt-3 text-sm leading-relaxed">
                findings in a single security audit of Vaididea&apos;s live patient-journey platform — including a
                critical credential exposure and immediate secret rotation.
              </p>
              <p className="mt-5 font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                hackerone · independent researcher
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass glow-hover h-full rounded-2xl p-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                vulnerability classes i hunt
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {vulnClasses.map((v) => (
                  <span key={v} className="chip">
                    {v}
                  </span>
                ))}
              </div>
              <ul className="txt-dim mt-6 space-y-3 text-sm leading-relaxed">
                <li className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400">▸</span>
                  Two-pass method: an LLM combs the codebase for suspicious patterns at breadth, then I manually
                  verify every candidate for real exploitability.
                </li>
                <li className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400">▸</span>
                  RLS policies reviewed like code — then a second pass that actively tries to bypass them.
                </li>
                <li className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400">▸</span>
                  Security-first engineering by default: RLS on every table, secrets never in committed config,
                  WebSocket upgrades authenticated.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
