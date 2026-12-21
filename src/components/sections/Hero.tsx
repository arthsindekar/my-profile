import { Container } from "@/components/layout/Container";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { GlowHeading } from "@/components/ui/GlowHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollHint } from "@/components/ui/ScrollHint";
import { TechPill } from "@/components/ui/TechPill";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pt-0 sm:pt-1">
      <Container>
        <Reveal onMount y={20} className="mx-auto max-w-2xl">
          <BrowserWindow contentClassName="flex flex-col">
            <div className="px-6 pt-6 pb-2 sm:px-9 sm:pt-7 lg:px-10 lg:pt-7">
              {profile.availability && (
                <Reveal onMount delay={0.1} className="mb-5 flex justify-center sm:mb-6">
                  <AvailabilityBadge {...profile.availability} />
                </Reveal>
              )}

              <Reveal onMount delay={0.15}>
                <GlowHeading
                  lead={profile.headline.lead}
                  emphasis={profile.headline.emphasis}
                  className="max-w-[18ch]"
                />
              </Reveal>

              <Reveal onMount delay={0.3} className="mt-5 sm:mt-6">
                <ul aria-label="About me" className="max-w-xl space-y-2 sm:space-y-2.5">
                  {profile.bio.map((line, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[17px] leading-snug text-fg sm:text-lg"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-fg shadow-[0_0_8px_rgb(255_255_255/0.6)]"
                      />
                      <span className={i === 0 ? "font-medium" : undefined}>{line}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="mt-3 flex justify-center sm:mt-4">
                <ScrollHint href="#experience" label="Scroll to experience" />
              </div>
            </div>

            <Reveal onMount delay={0.45} y={0}>
              <div className="border-t border-white/[0.06] bg-black/20 px-3 py-3 sm:px-4">
                <ul aria-label="Tech stack" className="flex flex-wrap items-center justify-center gap-1.5">
                  {skills.map((s) => (
                    <li key={s.name}>
                      <TechPill>{s.name}</TechPill>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </BrowserWindow>
        </Reveal>
      </Container>
    </section>
  );
}
