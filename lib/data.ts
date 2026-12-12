export const profile = {
  name: "Shailesh Gond",
  role: "AI/ML Engineer | Full-Stack Developer",
  tagline: "Building LLM agents, ML systems and production web apps",
  location: "Ballia, Uttar Pradesh, India",
  email: "root.dev.shailu@gmail.com",
  phone: "+91 83039 55503",
  phoneHref: "tel:+918303955503",
  whatsapp: "https://wa.me/918303955503",
  github: "https://github.com/d3v-shailu",
  linkedin: "https://www.linkedin.com/in/shailesh-gond",
  resume: "/Shailesh-Gond-Resume.pdf",
  availability: "Open to remote AI/ML and full-stack roles, can start immediately.",
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Data Lab", href: "/lab" },
  { label: "Security", href: "/security" },
  { label: "Credentials", href: "/certifications" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 1.5, decimals: 1, suffix: "+", label: "Years building & shipping software" },
  { value: 118, decimals: 0, suffix: "", label: "Security findings in a single audit" },
  { value: 0.9782, decimals: 4, suffix: "", label: "ROC-AUC on a NASA Kepler classifier" },
  { value: 6, decimals: 0, suffix: "", label: "Projects designed, built & shipped end-to-end" },
];

export type Skill = { name: string; level: number };
export type SkillGroupT = { title: string; blurb: string; skills: Skill[] };

export const skillGroups: SkillGroupT[] = [
  {
    title: "AI / ML",
    blurb: "Models, pipelines and LLM systems that survive production.",
    skills: [
      { name: "Python", level: 90 },
      { name: "scikit-learn · LightGBM · XGBoost", level: 85 },
      { name: "pandas · NumPy", level: 90 },
      { name: "SHAP · Optuna · calibration", level: 80 },
      { name: "Astropy · lightkurve", level: 70 },
      { name: "LLM APIs · AI agents", level: 85 },
    ],
  },
  {
    title: "Full-Stack",
    blurb: "From database schemas to pixel-perfect dashboards.",
    skills: [
      { name: "Next.js · React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "FastAPI · Node.js", level: 85 },
      { name: "PostgreSQL · Supabase", level: 85 },
      { name: "Redis · BullMQ", level: 75 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Security",
    blurb: "Breaking systems on HackerOne, hardening them at work.",
    skills: [
      { name: "Backend security audits", level: 85 },
      { name: "IDOR · RLS bypass", level: 80 },
      { name: "JWT · session security", level: 78 },
      { name: "WebSocket auth", level: 75 },
      { name: "Secrets detection", level: 82 },
    ],
  },
  {
    title: "Tools & Infra",
    blurb: "Ship, measure, iterate — reproducibly.",
    skills: [
      { name: "Git · GitHub Actions", level: 88 },
      { name: "Docker", level: 80 },
      { name: "Vercel · CI/CD", level: 85 },
      { name: "pytest · Vitest", level: 78 },
      { name: "Razorpay · Cloudflare R2", level: 75 },
    ],
  },
];

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    title: "Exoplanet Finder",
    blurb:
      "NASA Kepler TCE classifier separating planet candidates from false positives — LightGBM over 23 physics-informed features, leakage-blocked AutoVetter columns, star-grouped splits, isotonic calibration and a 5:1 cost-based threshold. Served via FastAPI with a dashboard; a 1-D CNN on phase-folded light curves runs alongside.",
    tags: ["LightGBM", "PyTorch", "Optuna", "SHAP", "FastAPI", "Docker", "Astropy"],
    metrics: [
      { label: "ROC-AUC", value: "0.9782" },
      { label: "Avg precision", value: "0.8930" },
      { label: "Features", value: "23 physics-informed" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/d3v-shailu/exoplanett-finder" }],
    highlight: true,
  },
  {
    title: "ReelFlow",
    blurb:
      "Open-source AI content pipeline — scrapes TikTok via Apify, generates titles/descriptions with LLMs (OpenRouter / NVIDIA), auto-publishes to YouTube, Instagram and Facebook. Next.js 15 dashboard + Python worker with encrypted credentials, RLS and atomic queue claiming.",
    tags: ["Next.js 15", "Python", "Supabase", "LLMs", "Redis"],
    metrics: [{ label: "Status", value: "Live" }],
    links: [
      { label: "Live", href: "https://tk-tk-scraper.vercel.app" },
      { label: "GitHub", href: "https://github.com/d3v-shailu/tktkscraper" },
    ],
  },
  {
    title: "Doctor Specialist AI Agent — Vaididea",
    blurb:
      "Patient-facing agent that triages symptoms, gives first-aid guidance and routes to the nearest suitable hospital. Built on NVIDIA NIM with FastAPI and PostgreSQL; shipped alongside a 118-finding backend security audit.",
    tags: ["NVIDIA NIM", "FastAPI", "PostgreSQL", "Healthcare AI"],
    metrics: [{ label: "Audit", value: "118 findings" }],
  },
  {
    title: "AI Outbound Lead Generation Agent",
    blurb:
      "Voice-AI outbound calling with lead qualification and WhatsApp / SMS follow-up. Fastify + PostgreSQL + Redis/BullMQ, designed around Indian TRAI / DLT / DND compliance.",
    tags: ["Voice AI", "Fastify", "Redis/BullMQ", "Compliance"],
  },
  {
    title: "StudyJarvis",
    blurb:
      "Mobile edtech app for coaching institutes — Expo React Native frontend, FastAPI + Supabase backend, Telegram-based high-capacity video delivery that eliminates CDN costs.",
    tags: ["Expo", "React Native", "FastAPI", "Supabase"],
  },
  {
    title: "Zynote",
    blurb:
      "SaaS PDF-sharing platform — AES-256 encryption, time-limited tokens, watermarking, anti-piracy controls, Cloudflare R2 storage and Razorpay recurring billing.",
    tags: ["AES-256", "Cloudflare R2", "Razorpay", "Redis"],
  },
];

export const experience = [
  {
    role: "AI/ML Engineer & Security Analyst",
    org: "Vaididea (SWASTIK Telemedicine)",
    period: "Jan 2026 — Present",
    points: [
      "Building the Doctor Specialist AI agent — symptom triage, first-aid guidance, nearest-hospital routing — on NVIDIA NIM, FastAPI and PostgreSQL.",
      "Own backend development and security for the patient-journey platform; proposed rPPG vital-sign estimation and FHIR R4 interoperability.",
      "Completed a 118-finding security audit of the live platform; flagged a critical credential exposure and drove immediate secret rotation.",
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Local businesses & schools",
    period: "Jun 2025 — Present",
    points: [
      "Led a responsive Next.js redesign for Divine Global School — site crawl, content audit, gap analysis.",
      "Restored a broken /enquiry route blocking the admissions funnel; fixed mobile navigation and hydration bugs.",
    ],
  },
  {
    role: "GDS BPM (Branch Postmaster)",
    org: "Department of India Post",
    period: "Jun 2026 — Present",
    points: [
      "Run a branch post office end-to-end — operations, records, payments — alongside engineering work.",
    ],
  },
];

export const certifications = [
  { org: "Deloitte Australia", program: "Data Analytics Job Simulation", date: "Nov 2025" },
  { org: "J.P. Morgan", program: "Quantitative Research Job Simulation", date: "Nov 2025" },
  { org: "AWS", program: "Solutions Architecture Job Simulation", date: "Nov 2025" },
  { org: "Quantium", program: "Software Engineering Job Simulation", date: "Nov 2025" },
  { org: "Tata", program: "Cybersecurity Analyst Job Simulation", date: "Aug 2025" },
  { org: "IIRS / ISRO", program: "AI/ML for Geodata Analysis (Course 188)", date: "2025" },
];

export const services = [
  {
    title: "Business Websites",
    price: "₹9,999",
    points: [
      "Responsive Next.js / React site",
      "SEO + performance pass",
      "Contact & lead forms",
      "Deployed, documented, handed over",
    ],
  },
  {
    title: "AI / WhatsApp Automation",
    price: "₹19,999",
    points: [
      "WhatsApp / SMS follow-up flows",
      "LLM-generated content pipelines",
      "Scraping & data automation",
      "Compliance-aware (TRAI / DLT / DND)",
    ],
  },
  {
    title: "AI Agent Development",
    price: "₹29,999",
    points: [
      "Custom LLM agents (RAG, tool use)",
      "Voice or chat interfaces",
      "FastAPI / Node backend + database",
      "Security-hardened by default",
    ],
  },
];
