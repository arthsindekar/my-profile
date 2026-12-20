import type { Role } from "@/types";

/** Most recent first. Each role expands to show its bullets. */
export const experience: Role[] = [
  {
    company: "[Company One]",
    title: "[Job Title]",
    start: "[Mon YYYY]",
    end: "Present",
    location: "[City]",
    bullets: [
      "[Impact bullet: what you built or changed, and the measurable result.]",
      "[Impact bullet: a problem you solved and who it helped.]",
      "[Impact bullet: a technical decision you drove and its outcome.]",
    ],
  },
  {
    company: "[Company Two]",
    title: "[Job Title]",
    start: "[Mon YYYY]",
    end: "[Mon YYYY]",
    location: "[City]",
    bullets: [
      "[Impact bullet: what you built or changed, and the measurable result.]",
      "[Impact bullet: a problem you solved and who it helped.]",
    ],
  },
  {
    company: "[Company Three]",
    title: "[Job Title]",
    start: "[Mon YYYY]",
    end: "[Mon YYYY]",
    location: "[City]",
    bullets: [
      "[Impact bullet: what you built or changed, and the measurable result.]",
      "[Impact bullet: a problem you solved and who it helped.]",
    ],
  },
];
