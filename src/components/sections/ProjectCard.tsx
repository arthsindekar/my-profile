import Image from "next/image";
import Link from "next/link";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { ArrowUpRight } from "@/components/ui/icons";
import { TagList } from "@/components/ui/TechPill";
import type { Project } from "@/types";
import { cn } from "@/lib/cn";

type Props = {
  project: Project;
  /** Larger type and image for a full-width card. */
  large?: boolean;
  priority?: boolean;
};

/** Featured project: screenshot in a mini browser window + name, impact, tags. */
export function ProjectCard({ project, large, priority }: Props) {
  return (
    <article className="group relative">
      <BrowserWindow size="sm" className="transition-[border-color,box-shadow] duration-300 group-hover:border-white/15">
        <div className={cn("relative aspect-[16/10] overflow-hidden", large && "md:aspect-[21/9]")}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority={priority}
            sizes={large ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />
        </div>
      </BrowserWindow>

      <div className="mt-5 flex items-start justify-between gap-6 px-1">
        <div className="min-w-0">
          <h3 className={cn("font-medium tracking-tight text-fg", large ? "text-xl sm:text-2xl" : "text-lg sm:text-xl")}>
            {/* stretched link: the whole card is clickable */}
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-sm after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-muted">{project.impact}</p>
          <TagList tags={project.tags} className="mt-4" />
        </div>
        <span
          aria-hidden
          className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-line-strong group-hover:text-fg"
        >
          <ArrowUpRight width={15} height={15} />
        </span>
      </div>
    </article>
  );
}
