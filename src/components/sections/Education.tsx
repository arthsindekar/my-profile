import { ExpandableRow } from "@/components/ui/ExpandableRow";
import { Reveal } from "@/components/ui/Reveal";
import { education } from "@/data/education";

/** Smaller sub-list shown beneath Experience. */
export function Education() {
  return (
    // scroll-mt keeps the heading clear of the fixed nav pill
    <Reveal as="section" className="mt-16 scroll-mt-28" id="education" aria-labelledby="education-title">
      <h3 id="education-title" className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
        Education
      </h3>
      <ul className="mt-4 border-t border-line">
        {education.map((e, i) => (
          <li key={`${i}-${e.school}`}>
            <ExpandableRow
              size="sm"
              title={e.school}
              subtitle={e.degree}
              meta={`${e.start} – ${e.end}`}
              bullets={e.bullets}
            />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
