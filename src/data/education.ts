import type { Education } from "@/types";

/** `bullets` is optional; rows without bullets are not expandable. */
export const education: Education[] = [
  {
    school: "[University Name]",
    degree: "[Degree, Major]",
    start: "[YYYY]",
    end: "[YYYY]",
    bullets: [
      "[Relevant coursework, honours, or activities.]",
      "[A project, role or achievement worth calling out.]",
    ],
  },
  {
    school: "[University Name]",
    degree: "[Degree, Major]",
    start: "[YYYY]",
    end: "[YYYY]",
  },
];
