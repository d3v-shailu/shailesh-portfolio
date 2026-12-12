import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import NeuralBackground from "@/components/neural-background";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shailesh Gond — AI/ML Engineer & Full-Stack Developer",
  description:
    "Shailesh Gond is an AI/ML Engineer and Full-Stack Developer from Ballia, India — building LLM agents, ML systems and production web apps. ROC-AUC 0.9782 NASA Kepler classifier, 118-finding security audit, open to remote roles.",
  keywords: [
    "Shailesh Gond", "AI/ML Engineer", "Full-Stack Developer", "Machine Learning",
    "LLM Agents", "Python", "Next.js", "FastAPI", "Security Researcher", "Ballia",
  ],
  authors: [{ name: "Shailesh Gond" }],
  openGraph: {
    title: "Shailesh Gond — AI/ML Engineer & Full-Stack Developer",
    description: "Building LLM agents, ML systems and production web apps.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

const themeInit = `(function(){try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark");}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shailesh Gond",
  jobTitle: "AI/ML Engineer & Full-Stack Developer",
  email: "mailto:" + profile.email,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ballia",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen font-display antialiased">
        <NeuralBackground />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
