import type { Metadata } from "next";
import Skills from "@/components/sections/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "AI/ML (Python, LightGBM, XGBoost, SHAP, Optuna, LLM agents), full-stack (Next.js, TypeScript, FastAPI, PostgreSQL, Redis), security and tooling.",
};

export default function SkillsPage() {
  return <Skills />;
}
