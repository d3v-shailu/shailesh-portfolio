import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import SkillGroup from "@/components/skill-group";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <SectionHeading
          kicker="02 · skills"
          title="The stack I bet on."
          desc="Self-assessed proficiency — every one of these has shipped to production in a real project, not just a tutorial."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <SkillGroup group={g} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
