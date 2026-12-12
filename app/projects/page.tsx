import type { Metadata } from "next";
import Projects from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Exoplanet Finder (ROC-AUC 0.9782 NASA Kepler classifier), ReelFlow, Doctor Specialist AI agent, AI outbound lead-gen, StudyJarvis, Zynote.",
};

export default function ProjectsPage() {
  return <Projects />;
}
