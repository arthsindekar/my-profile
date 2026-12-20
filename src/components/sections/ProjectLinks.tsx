import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/types";
import { cn } from "@/lib/cn";

type Props = {
  project: Project;
  /** Include a "Case study" button linking to /projects/[slug]. */
  withCaseStudy?: boolean;
  className?: string;
};

export function ProjectLinks({ project, withCaseStudy, className }: Props) {
  const { live, github } = project.links;
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {withCaseStudy && (
        <ButtonLink href={`/projects/${project.slug}`}>
          Case study<span className="sr-only">: {project.name}</span>
        </ButtonLink>
      )}
      {live && (
        <ButtonLink href={live} variant="secondary">
          Live demo<span className="sr-only">: {project.name}</span>
        </ButtonLink>
      )}
      {github && (
        <ButtonLink href={github} variant="secondary">
          GitHub<span className="sr-only">: {project.name}</span>
        </ButtonLink>
      )}
    </div>
  );
}
