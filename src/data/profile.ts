import type { Profile } from "@/types";

/**
 * Everything about you lives here. Replace each [bracketed] placeholder.
 * The headline is example copy: rewrite it in your own voice.
 */
export const profile: Profile = {
  name: "Arth Sindekar",
  role: "Software Engineer, Boston, MA",
  siteTitle: "Arth Sindekar — Software Engineer",
  description:
    "Software Engineer based in Boston,MA.",
  siteUrl: "https://arth-sindekar-liard-kappa.vercel.app/",
  email: "arth28sindekar@gmail.com",
  // Shown under your email in the footer. Delete to hide it.
  location: "Boston, MA",

  headline: {
    lead: "I build software that feels fast, clean &",
    emphasis: "human.",
  },

  // Photo to the left of the hero window (wide screens). Delete to hide it.
  portrait: {
    src: "/images/ArthHeadshot.png",
    alt: "Portrait of Arth Sindekar",
  },

  // Shown as "● Open to … · …" above the headline. Delete to hide it.
  availability: {
    role: "Full-Stack & Backend SWE roles",
    start: "Available from Jan 2027",
  },

  bio: [
    "MS in Computer Science at Northeastern University, Boston MA, graduating Dec 2026",
    "Previously 2 years at Capgemini building Spring Boot and Node.js microservices",
    "Open to relocation and remote work",
  ],

  about: [
    "I'm a software engineer finishing my MS in Computer Science at Northeastern, with two years of experience building backend systems at Capgemini. I work mostly in Java, Spring Boot and Node.js, and lately I've been building full-stack and machine learning projects, including a course platform and a live app that predicts congressional votes. What I care about most is building things that keep working when real people depend on them: services that stay up, data that stays correct, and code the next engineer can actually understand. I like owning a problem end to end, and I'm happiest when I can see someone using what I built.",
    "I like to learn new things. Outside of work I enjoy playing table tennis and chess.",
  ],

  contactLine: "You can reach me at",

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/arthsindekar",
      icon: "github",
      ariaLabel: "GitHub profile",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arth-sindekar",
      icon: "linkedin",
      ariaLabel: "LinkedIn profile",
    },
    {
      label: "Résumé",
      href: "/resume.pdf",
      icon: "resume",
      ariaLabel: "Résumé (PDF)",
    },
  ],
};
