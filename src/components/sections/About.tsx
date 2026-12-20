import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

/** Intro for the Info page: bio paragraphs + stack. */
export function About() {
  return (
    <Reveal onMount>
      <SectionHeading as="h1" eyebrow="Info" title={`About ${profile.name}`} />
      <div className="space-y-5 text-lg leading-relaxed text-muted">
        {profile.about.map((p, i) => (
          <p key={i} className={i === 0 ? "text-fg" : undefined}>
            {p}
          </p>
        ))}
      </div>

      <h2 className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-subtle">Stack</h2>
      <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
        {skills.map((s) => (
          <li key={s.name}>
            <TechPill>{s.name}</TechPill>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
