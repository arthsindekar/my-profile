import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "[A one-line description of the projects you've built.]",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Container className="pt-12 sm:pt-20">
      <Reveal onMount>
        <SectionHeading as="h1" eyebrow="Work" title="All projects">
          [One or two lines introducing the kind of things you build.]
        </SectionHeading>
      </Reveal>

      <ul className="space-y-24 sm:space-y-32">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug}>
            <ProjectRow project={project} index={i} />
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}
