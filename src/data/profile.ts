import type { Profile } from "@/types";

/**
 * Everything about you lives here. Replace each [bracketed] placeholder.
 * The headline is example copy: rewrite it in your own voice.
 */
export const profile: Profile = {
  name: "[Your Name]",
  role: "[Software Engineer]",
  siteTitle: "[Your Name] — [Software Engineer]",
  description:
    "[One-sentence summary of who you are and what you build, used for search results and link previews.]",
  siteUrl: "https://your-domain.vercel.app",
  email: "you@example.com",

  headline: {
    lead: "I build software that feels fast, clean &",
    emphasis: "human.",
  },

  // Shown as "● Open to … · …" above the headline. Delete to hide it.
  availability: {
    role: "[Software Engineering roles]",
    start: "[Summer 2027]",
  },

  bio: [
    "[Your role] at [Company]. Based in [City].",
    "[One line about your focus, past roles or what you're looking for.]",
  ],

  about: [
    "[A short paragraph about who you are, what you work on and what you care about as an engineer.]",
    "[A second paragraph about how you like to work, what you're learning, or what you do outside of code.]",
  ],

  contactLine: "[Open to new opportunities — say hello.]",

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/your-username",
      icon: "github",
      ariaLabel: "GitHub profile",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-username",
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
