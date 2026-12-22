import { Container } from "@/components/layout/Container";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { GlowHeading } from "@/components/ui/GlowHeading";
import { HeroPortrait } from "@/components/ui/HeroPortrait";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollHint } from "@/components/ui/ScrollHint";
import { TechPill } from "@/components/ui/TechPill";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { skills } from "@/data/skills";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pt-0 sm:pt-1">
      <Container>
        <Reveal
          onMount
          y={20}
          className={cn(
            "relative mx-auto max-w-2xl",
            // With the photo on the left, nudge the window right a little so
            // the pair looks balanced (fully centring the pair would need
            // 156px / 194px, which sits too far right under the nav).
            profile.portrait && "xl:left-[90px] 2xl:left-[110px]",
          )}
        >
          {profile.portrait && (
            // Sits in the left gutter beside the window; only where there's room.
            <Reveal
              onMount
              delay={0.35}
              className="absolute top-16 right-full mr-8 hidden w-[280px] xl:block 2xl:mr-12 2xl:w-[340px]"
            >
              <HeroPortrait {...profile.portrait} />
            </Reveal>
          )}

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
