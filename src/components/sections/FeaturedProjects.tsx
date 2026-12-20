import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-8 pt-28 sm:pt-36">
      <Container>
        <Reveal>
          <SectionHeading id="work-title" eyebrow="Selected work" title="Featured projects" />
        </Reveal>

        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featuredProjects.map((project, i) => {
            // With an odd count, the first card spans the full width.
            const large = featuredProjects.length % 2 === 1 && i === 0;
            return (
              <Reveal as="li" key={project.slug} delay={large ? 0 : (i % 2) * 0.08} className={large ? "md:col-span-2" : undefined}>
                <ProjectCard project={project} large={large} />
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/projects">View all projects</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
