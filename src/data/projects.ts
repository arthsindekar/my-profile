import type { Project } from "@/types";

/**
 * All projects, in the order they appear on /projects.
 * Set `featured: true` on the 2–3 you want on the home page.
 * Put screenshots in public/images/projects/ (1600×1000 works well).
 */
export const projects: Project[] = [
  {
    slug: "project-one",
    name: "[Project One]",
    impact: "[Impact sentence: what it does and the result, with a number if you have one.]",
    image: {
      src: "/images/projects/project-one.svg",
      alt: "[Screenshot of Project One]",
      width: 1600,
      height: 1000,
    },
    tags: ["[Tech]", "[Tech]", "[Tech]"],
    featured: true,
    year: "[YYYY]",
    links: {
      live: "https://example.com",
      github: "https://github.com/your-username/project-one",
    },
    caseStudy: {
      problem: [
        "[What problem existed, who had it, and why it mattered.]",
      ],
      built: [
        "[What you built and the key technical decisions.]",
        "[An interesting challenge and how you solved it.]",
      ],
      result: [
        "[The outcome: users, performance, time saved, or what you learned.]",
      ],
    },
  },
  {
    slug: "project-two",
    name: "[Project Two]",
    impact: "[Impact sentence: what it does and the result, with a number if you have one.]",
    image: {
      src: "/images/projects/project-two.svg",
      alt: "[Screenshot of Project Two]",
      width: 1600,
      height: 1000,
    },
    tags: ["[Tech]", "[Tech]", "[Tech]"],
    featured: true,
    year: "[YYYY]",
    links: {
      live: "https://example.com",
      github: "https://github.com/your-username/project-two",
    },
    caseStudy: {
      problem: [
        "[What problem existed, who had it, and why it mattered.]",
      ],
      built: [
        "[What you built and the key technical decisions.]",
        "[An interesting challenge and how you solved it.]",
      ],
      result: [
        "[The outcome: users, performance, time saved, or what you learned.]",
      ],
    },
  },
  {
    slug: "project-three",
    name: "[Project Three]",
    impact: "[Impact sentence: what it does and the result, with a number if you have one.]",
    image: {
      src: "/images/projects/project-three.svg",
      alt: "[Screenshot of Project Three]",
      width: 1600,
      height: 1000,
    },
    tags: ["[Tech]", "[Tech]", "[Tech]"],
    featured: true,
    year: "[YYYY]",
    links: {
      github: "https://github.com/your-username/project-three",
    },
    caseStudy: {
      problem: [
        "[What problem existed, who had it, and why it mattered.]",
      ],
      built: [
        "[What you built and the key technical decisions.]",
      ],
      result: [
        "[The outcome: users, performance, time saved, or what you learned.]",
      ],
    },
  },
  {
    slug: "project-four",
    name: "[Project Four]",
    impact: "[Impact sentence: what it does and the result, with a number if you have one.]",
    image: {
      src: "/images/projects/project-four.svg",
      alt: "[Screenshot of Project Four]",
      width: 1600,
      height: 1000,
    },
    tags: ["[Tech]", "[Tech]"],
    featured: false,
    year: "[YYYY]",
    links: {
      github: "https://github.com/your-username/project-four",
    },
    caseStudy: {
      problem: [
        "[What problem existed, who had it, and why it mattered.]",
      ],
      built: [
        "[What you built and the key technical decisions.]",
      ],
      result: [
        "[The outcome: users, performance, time saved, or what you learned.]",
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
