/**
 * Shared content types. Every file in `src/data/` is typed against these,
 * so TypeScript will tell you if a field is missing or misspelled.
 */

export type SocialIcon = "github" | "linkedin" | "resume" | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
  /** Accessible name used when only the icon is shown. */
  ariaLabel: string;
}

export interface Profile {
  name: string;
  role: string;
  /** Used for <title>, meta description and the Open Graph image. */
  siteTitle: string;
  description: string;
  /** Your deployed URL, e.g. https://yourname.vercel.app (used for SEO). */
  siteUrl: string;
  email: string;
  /** Shown as "Location: …" under the email in the footer. */
  location?: string;
  /** The hero headline. `emphasis` is rendered in the italic serif. */
  headline: {
    lead: string;
    emphasis: string;
  };
  /**
   * Small "● Open to [role] · [start]" badge above the headline.
   * Remove it (or set to undefined) to hide the badge.
   */
  availability?: {
    role: string;
    start: string;
  };
  /**
   * Cut-out portrait shown to the left of the hero window
   * (wide screens only). Remove it to hide the photo.
   */
  portrait?: {
    /** Path under /public, e.g. /images/ArthHeadshot.png. */
    src: string;
    alt: string;
  };
  /** Short lines shown as bullets under the headline (2–4 reads best). */
  bio: string[];
  /** Longer paragraphs for the Info page. */
  about: string[];
  /** One line shown in the footer above your email. */
  contactLine: string;
  socials: SocialLink[];
}

export interface Skill {
  name: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  /** One sentence describing the outcome / impact. */
  impact: string;
  image: ProjectImage;
  tags: string[];
  featured: boolean;
  year?: string;
  links: {
    live?: string;
    github?: string;
  };
  caseStudy: {
    problem: string[];
    built: string[];
    result: string[];
  };
}

export interface Role {
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
  bullets?: string[];
}
