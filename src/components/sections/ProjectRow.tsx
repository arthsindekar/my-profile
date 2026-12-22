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
    <article
      className={cn(
        "grid items-center gap-8 md:gap-14",
        // narrow column for the image, wide one for the text, whichever side
        flip ? "md:grid-cols-[1fr_0.7fr]" : "md:grid-cols-[0.7fr_1fr]",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden
        className={cn("group mx-auto block w-full max-w-[360px]", flip && "md:order-2")}
      >
        <BrowserWindow size="sm" className="transition-[border-color] duration-300 group-hover:border-white/15">
          {/* contain, not cover: screenshots vary in shape, so show each one whole */}
          <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#1c1c1f,#0b0b0c_70%)]">
            <Image
              src={project.image.src}
              alt=""
              fill
              priority={index === 0}
              sizes="360px"
              className="object-contain p-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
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
