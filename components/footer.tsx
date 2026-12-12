import Link from "next/link";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { profile } from "@/lib/data";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/lab", label: "Data Lab" },
  { href: "/security", label: "Security" },
  { href: "/certifications", label: "Certifications" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200/60 py-10 dark:border-white/10">
      <div className="container-x grid gap-8 sm:grid-cols-[1.4fr,1.6fr,1fr]">
        <div>
          <p className="font-mono text-sm font-semibold text-cyan-600 dark:text-cyan-400">{"<SG />"}</p>
          <p className="txt-dim mt-2 max-w-xs text-xs leading-relaxed">
            {profile.role} — {profile.tagline.toLowerCase()}.
          </p>
          <p className="txt-dim mt-2 font-mono text-[11px]">
            © {year} {profile.name} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap content-start gap-x-5 gap-y-2">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="font-mono text-xs uppercase tracking-widest text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              {p.label}
            </Link>
          ))}
        </div>

        <div className="flex items-start gap-3 sm:justify-end">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="txt-dim transition-colors hover:text-cyan-600 dark:hover:text-cyan-300">
            <GitHubIcon className="size-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="txt-dim transition-colors hover:text-cyan-600 dark:hover:text-cyan-300">
            <LinkedInIcon className="size-5" />
          </a>
          <a href={"mailto:" + profile.email} aria-label="Email" className="txt-dim transition-colors hover:text-cyan-600 dark:hover:text-cyan-300">
            <MailIcon className="size-5" />
          </a>
        </div>
      </div>
      <div className="container-x mt-8 border-t border-slate-200/60 pt-5 dark:border-white/10">
        <p className="txt-dim text-center font-mono text-[11px]">
          Built with <span className="text-cyan-600 dark:text-cyan-300">Next.js</span> · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  );
}
