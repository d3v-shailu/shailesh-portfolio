"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import { GitHubIcon, MenuIcon, XIcon } from "./icons";
import { navLinks, profile } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-semibold text-cyan-600 dark:text-cyan-400">
          {"<SG />"}
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                  active
                    ? "text-cyan-600 dark:text-cyan-300"
                    : "text-slate-600 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
                }`}
              >
                {active ? <span className="text-cyan-500">▸ </span> : null}
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass hidden size-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300 sm:flex"
          >
            <GitHubIcon className="size-4" />
          </a>
          <ThemeToggle />
          <button
            className="glass flex size-9 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-slate-200/50 dark:border-white/10 xl:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 font-mono text-sm uppercase tracking-widest hover:bg-cyan-400/10 ${
                  pathname === l.href
                    ? "text-cyan-600 dark:text-cyan-300"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-2 justify-center"
            >
              Hire me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
