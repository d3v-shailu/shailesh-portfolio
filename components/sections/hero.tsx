import Reveal from "@/components/reveal";
import Counter from "@/components/counter";
import Terminal from "@/components/terminal";
import { GitHubIcon, LinkedInIcon, DownloadIcon, ArrowRightIcon } from "@/components/icons";
import { profile, stats } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative flex min-h-screen flex-col justify-center pb-16 pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr,1fr]">
          <div>
            <Reveal>
              <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="kicker mt-6">{"// hello world, I'm"}</p>
              <h1 className="mt-3 text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="text-gradient mt-4 text-xl font-semibold sm:text-2xl">{profile.role}</p>
              <p className="txt-dim mt-3 max-w-xl text-base sm:text-lg">{profile.tagline}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="/projects" className="btn btn-primary">
                  View Projects <ArrowRightIcon className="size-4" />
                </a>
                <a href={profile.resume} download className="btn btn-ghost">
                  <DownloadIcon className="size-4" /> Resume
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="btn btn-ghost px-3!"
                >
                  <GitHubIcon className="size-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="btn btn-ghost px-3!"
                >
                  <LinkedInIcon className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.24}>
            <div className="glass glow-hover overflow-hidden rounded-2xl">
              <div className="flex items-center gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-white/10">
                <span className="size-3 rounded-full bg-rose-400/70" />
                <span className="size-3 rounded-full bg-amber-400/70" />
                <span className="size-3 rounded-full bg-emerald-400/70" />
                <span className="txt-dim ml-2 font-mono text-xs">shailesh@ballia: ~/portfolio</span>
              </div>
              <Terminal />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.08}>
              <div className="glass glow-hover rounded-2xl p-5">
                <p className="font-mono text-2xl font-bold text-cyan-700 dark:text-cyan-300 sm:text-3xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="txt-dim mt-2 text-xs leading-relaxed">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
