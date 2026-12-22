import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { TagList } from "@/components/ui/TechPill";
import type { Project } from "@/types";
import { ProjectLinks } from "./ProjectLinks";

type Props = {
  project: Project;
  next?: Project;
};

/**
 * Sticky "All projects" pill. It sits in the article (not a container)
 * so it stays pinned for the whole case study, just below the
 * condensed nav pill (which ends ~68px from the top).
 */
function BackLink() {
  return (
    <div className="pointer-events-none sticky top-20 z-40 flex justify-center px-5">
      {/* Same treatment as the nav: a frosted outer pill holding a
          highlighted chip styled like the active tab, with its glowing tick. */}
      <div className="pointer-events-auto rounded-full border border-white/10 bg-[#101010]/75 p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_12px_40px_-12px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <Link
          href="/projects"
          className="group relative inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-gradient-to-b from-white/[0.18] to-white/[0.07] py-2 pr-5 pl-4 text-base font-medium text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_4px_12px_-4px_rgb(0_0_0/0.6),0_0_24px_-6px_rgb(255_255_255/0.25)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-white/25 hover:from-white/[0.24] hover:to-white/[0.1] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_4px_12px_-4px_rgb(0_0_0/0.6),0_0_32px_-4px_rgb(255_255_255/0.35)]"
        >
          <span
            aria-hidden
            className="absolute -top-[5px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-white/80 shadow-[0_0_8px_2px_rgb(255_255_255/0.45)]"
          />
          <ArrowLeft
            width={18}
            height={18}
            className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          />
          All projects
        </Link>
      </div>
    </div>
  );
}

/** Placeholder with the same shape as the page, shown while it streams in. */
export function CaseStudySkeleton() {
  const bar = "rounded-full bg-white/[0.06]";
  return (
    <div aria-busy="true" aria-label="Loading project" className="pt-6 sm:pt-10">
      <BackLink />
      <Container size="narrow">
        <div className="mt-10 animate-pulse motion-reduce:animate-none">
          <div className={`${bar} h-3 w-12`} />
          <div className={`${bar} mt-5 h-10 w-2/3 sm:h-12`} />
          <div className={`${bar} mt-5 h-4 w-full max-w-xl`} />
          <div className="mt-8 flex gap-3">
            <div className={`${bar} h-10 w-28`} />
            <div className={`${bar} h-10 w-24`} />
          </div>
        </div>
      </Container>
      <Container className="mt-14 sm:mt-20">
        <div className="mx-auto aspect-[16/10] max-w-2xl animate-pulse rounded-[28px] border border-white/[0.07] bg-white/[0.02] motion-reduce:animate-none" />
      </Container>
    </div>
  );
}

export function CaseStudy({ project, next }: Props) {
  const sections = [
    { title: "Problem", body: project.caseStudy.problem },
    { title: "What I built", body: project.caseStudy.built },
    { title: "Result", body: project.caseStudy.result },
  ];

  return (
    <article className="pt-6 sm:pt-10">
      <BackLink />

      <Container size="narrow">
        <Reveal onMount className="mt-10">
          {project.year && <p className="font-mono text-xs text-subtle">{project.year}</p>}
          <h1 className="text-glow mt-3 text-4xl font-medium tracking-[-0.04em] text-fg sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.impact}</p>
          <TagList tags={project.tags} size="md" className="mt-6" />
          <ProjectLinks project={project} className="mt-8" />
        </Reveal>
      </Container>

      <Container className="mt-14 sm:mt-20">
        <Reveal onMount delay={0.15} className="mx-auto max-w-2xl">
          <BrowserWindow>
            <div className="relative aspect-[16/10] bg-[radial-gradient(ellipse_at_50%_0%,#1c1c1f,#0b0b0c_70%)]">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                priority
                sizes="(min-width: 768px) 672px, 100vw"
                className="object-contain p-4 sm:p-6"
              />
            </div>
          </BrowserWindow>
        </Reveal>
      </Container>

      <Container size="narrow" className="mt-20 space-y-16 sm:mt-28 sm:space-y-20">
        {sections.map((s, i) => (
          <Reveal key={s.title}>
            <section
              aria-labelledby={`cs-${i}`}
              className="grid gap-4 border-t border-line pt-8 md:grid-cols-[180px_1fr] md:gap-10"
            >
              <div>
                <p className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`cs-${i}`} className="mt-2 text-xl font-medium tracking-tight text-fg">
                  {s.title}
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </Container>

      {next && (
        <Container size="narrow" className="mt-24">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-line bg-white/[0.02] px-6 py-6 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.18em] text-subtle">
                Next project
              </span>
              <span className="mt-1 block text-xl font-medium tracking-tight text-fg">{next.name}</span>
            </span>
            <ArrowRight width={20} height={20} className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-fg" />
          </Link>
        </Container>
      )}
    </article>
  );
}
