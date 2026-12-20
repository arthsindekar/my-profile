import { Container } from "@/components/layout/Container";
import { ExpandableRow } from "@/components/ui/ExpandableRow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { Education } from "./Education";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8 pt-28 sm:pt-36">
      <Container size="narrow">
        <Reveal>
          <SectionHeading id="experience-title" eyebrow="Career" title="Experience" />
        </Reveal>

        <Reveal>
          <ul className="border-t border-line">
            {experience.map((role, i) => (
              <li key={`${i}-${role.company}`}>
                <ExpandableRow
                  title={role.company}
                  subtitle={role.title}
                  meta={`${role.start} – ${role.end}`}
                  bullets={role.bullets}
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <Education />
      </Container>
    </section>
  );
}
