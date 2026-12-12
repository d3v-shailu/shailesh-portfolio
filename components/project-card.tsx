import { ExternalIcon, GitHubIcon } from "./icons";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`glass glow-hover flex flex-col rounded-2xl p-6 ${
        project.highlight ? "md:col-span-2 xl:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{project.title}</h3>
        {project.links && project.links.length > 0 && (
          <div className="flex shrink-0 items-center gap-2">
            {project.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${l.label} — ${project.title}`}
                className="txt-dim transition-colors hover:text-cyan-600 dark:hover:text-cyan-300"
              >
                {l.label === "GitHub" ? <GitHubIcon className="size-5" /> : <ExternalIcon className="size-5" />}
              </a>
            ))}
          </div>
        )}
      </div>

      <p className="txt-dim mt-3 text-sm leading-relaxed">{project.blurb}</p>

      {project.metrics && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <span
              key={m.label}
              className="rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
            >
              {m.label}: <strong className="font-semibold">{m.value}</strong>
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        {project.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
