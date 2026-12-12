# Shailesh Gond — Portfolio (v2)

Premium one-page portfolio: Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:3005 (or 3000)
npm run build && npm start
```

## Stack

- **Next.js 15 App Router + TypeScript** — static one-page site, JSON-LD Person schema, SEO metadata
- **Tailwind CSS v4** — `@tailwindcss/postcss`, class-based dark mode via `@custom-variant`
- **Framer Motion** — scroll reveals, animated counters, skill bars (respects `prefers-reduced-motion`)
- **Canvas neural background** — drifting node network, mouse interaction, pauses when tab hidden
- **Terminal widget** — cycles `whoami`, `skills --list`, `projects --featured`, `contact --info`
- **ML demo** — heuristic exoplanet probability predictor (illustrative only; the real model is LightGBM, ROC-AUC 0.9782)
- **Dark/light toggle** — persisted in localStorage, no flash on load

## Structure

```
app/            layout, page, globals.css, icon
components/     nav, footer, terminal, neural-background, ml-demo, cards, sections/
lib/data.ts     all content — edit text, prices, links here
public/         resume PDF
```

All numbers on the site come from the resume: 1.5+ years, 118 audit findings, ROC-AUC 0.9782, 6 projects.
