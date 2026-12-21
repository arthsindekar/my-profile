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

        {/* Three across on desktop; a single, width-capped column below
            that, so screenshots never dominate the page. */}
        <ul className="mx-auto grid max-w-xl gap-x-8 gap-y-14 lg:max-w-none lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/projects">View all projects</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
