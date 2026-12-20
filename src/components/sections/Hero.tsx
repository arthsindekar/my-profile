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
  const [primary, secondary] = profile.bio;

  return (
    <section id="top" aria-label="Introduction" className="pt-0 sm:pt-1">
      <Container>
        <Reveal onMount y={20} className="mx-auto max-w-3xl">
          <BrowserWindow contentClassName="flex flex-col">
            <div className="px-6 pt-9 pb-3 sm:px-10 sm:pt-11 lg:px-12 lg:pt-12">
              {profile.availability && (
                <Reveal onMount delay={0.1} className="mb-6 sm:mb-7">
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

              <Reveal onMount delay={0.3} className="mt-8 sm:mt-10 md:ml-auto md:w-fit md:max-w-md md:pr-[4%]">
                <p className="text-base leading-snug text-fg sm:text-[17px]">{primary}</p>
                <p className="mt-1 text-base leading-snug text-muted sm:text-[17px]">{secondary}</p>
              </Reveal>

              <div className="mt-6 flex justify-center sm:mt-8">
                <ScrollHint href="#work" label="Scroll to featured projects" />
              </div>
            </div>

            <Reveal onMount delay={0.45} y={0}>
              <div className="border-t border-white/[0.06] bg-black/20 px-6 py-3.5 sm:px-10">
                <ul aria-label="Tech stack" className="flex flex-wrap items-center justify-center gap-2">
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
