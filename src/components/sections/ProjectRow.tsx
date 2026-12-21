import Image from "next/image";
import Link from "next/link";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { TagList } from "@/components/ui/TechPill";
import type { Project } from "@/types";
import { cn } from "@/lib/cn";
import { ProjectLinks } from "./ProjectLinks";

type Props = {
  project: Project;
  index: number;
};

/** Large row on /projects. Image side alternates on desktop. */
export function ProjectRow({ project, index }: Props) {
  const flip = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden
        className={cn("group block", flip && "md:order-2")}
      >
        <BrowserWindow size="sm" className="transition-[border-color] duration-300 group-hover:border-white/15">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image.src}
              alt=""
              fill
              priority={index === 0}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
            />
          </div>
        </BrowserWindow>
      </Link>

      <div className={cn(flip && "md:order-1")}>
        <p className="font-mono text-xs text-subtle">
          {number}
          {project.year && <span className="ml-3">{project.year}</span>}
        </p>
        <h2 className="text-glow mt-3 text-3xl font-medium tracking-[-0.035em] text-fg sm:text-4xl">
          <Link href={`/projects/${project.slug}`} className="rounded-sm transition-opacity hover:opacity-80">
            {project.name}
          </Link>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-fg/95 sm:text-lg">{project.impact}</p>
        <TagList tags={project.tags} className="mt-5" />
        <ProjectLinks project={project} withCaseStudy className="mt-7" />
      </div>
    </article>
  );
}
