import Image from "next/image";
import Link from "next/link";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { ArrowUpRight } from "@/components/ui/icons";
import { TagList } from "@/components/ui/TechPill";
import type { Project } from "@/types";

type Props = {
  project: Project;
  priority?: boolean;
};

/** Featured project: screenshot in a mini browser window + name, impact, tags. */
export function ProjectCard({ project, priority }: Props) {
  return (
    <article className="group relative">
      <BrowserWindow size="sm" className="transition-[border-color,box-shadow] duration-300 group-hover:border-white/15">
        {/* contain, not cover: screenshots vary in shape, so show each one whole */}
        <div className="relative aspect-[16/9] overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#1c1c1f,#0b0b0c_70%)]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 576px, 100vw"
            className="object-contain p-2.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />
        </div>
      </BrowserWindow>

      <div className="mt-5 flex items-start justify-between gap-6 px-1">
        <div className="min-w-0">
          <h3 className="text-glow text-2xl font-medium tracking-[-0.03em] text-fg sm:text-[26px] sm:leading-tight">
            {/* stretched link: the whole card is clickable */}
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-sm after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-base leading-relaxed text-fg/95 sm:text-[17px]">{project.impact}</p>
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
