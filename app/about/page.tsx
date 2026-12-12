import type { Metadata } from "next";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shailesh Gond — AI/ML Engineer & Security Analyst at Vaididea, freelance full-stack developer, GDS BPM at India Post. Honest education: 2 years of BSc Mathematics, preparing for CUET.",
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
    </>
  );
}
