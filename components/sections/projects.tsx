import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="03 · featured projects"
          title="Production systems, not tutorials."
          desc="Each project below was designed, built and deployed end to end — model to deployment, database to pixel."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className={p.highlight ? "md:col-span-2" : ""}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
