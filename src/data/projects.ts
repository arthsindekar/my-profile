import type { Project } from "@/types";

/**
 * All projects, in the order they appear on /projects.
 * Set `featured: true` on the 2–3 you want on the home page.
 * Put screenshots in public/images/projects/ (1600×1000 works well).
 *
 * Links: add `live` and `github` URLs where you have them; buttons only
 * show for links that are set.
 */
export const projects: Project[] = [
  {
    slug: "kambaz",
    name: "Kambaz",
    impact:
      "Full-stack course management platform with role-based access, course dashboards and a Piazza-style Q&A forum, deployed on Vercel, Render and MongoDB Atlas.",
    image: {
      src: "/images/projects/kambaz.png",
      alt: "Kambaz course management platform",
      width: 2940,
      height: 1414,
    },
    tags: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    featured: true,
    year: "Sep 2025",
    links: {
       live: "https://kambaz-next-js-tawny.vercel.app/",
       github: "https://github.com/arthsindekar/kambaz-next-js",
    },
    caseStudy: {
      problem: [
        "A learning management system for students and faculty: each role needs its own access, course dashboards, and a Piazza-style Q&A forum where discussions can branch into follow-ups and nested replies.",
      ],
      built: [
        "Built and deployed a full-stack LMS on Vercel (frontend), Render (backend) and MongoDB Atlas, with student/faculty role-based access, course dashboards, and a Q&A forum integrated via REST APIs as a Git submodule.",
        "Engineered multi-level reply chaining (follow-ups, replies to follow-ups, and nested replies), using AI-assisted refactoring to break complex thread state into modular child components and validating state updates at every nesting depth.",
        "Used Next.js server-side rendering, dynamic routing, Redux and React Context to centralize global state.",
        "Implemented HTTP-only cookie-based session authentication and protected REST API routes, and optimized MongoDB queries for nested threads and user records.",
      ],
      result: [
        "A deployed, working LMS with faster initial page loads across course views from server-side rendering, and hands-on experience debugging distributed API and deployment issues across three hosting platforms.",
      ],
    },
  },
  {
    slug: "congressional-voting-prediction",
    name: "Congressional Voting Prediction",
    impact:
      "ML pipeline over ~26.4M roll-call votes reaching 86.56% House and 85.11% Senate accuracy on the 119th Congress.",
    image: {
      src: "/images/projects/us-congress-predictor.png",
      alt: "U.S. Congressional voting prediction",
      width: 1302,
      height: 1234,
    },
    tags: ["Python", "Scikit-learn", "Neural Networks", "Boosted Trees"],
    featured: true,
    year: "Dec 2026",
    links: {
      live: "https://predicting-us-congressional-voting.streamlit.app/",
       github: "https://github.com/arthsindekar/predicting-us-congressional-voting",
    },
    caseStudy: {
      problem: [
        "How much does a legislator's own voting history predict their next vote, beyond party lines and bill context?",
      ],
      built: [
        "Built a leakage-free Python ML pipeline joining ~26.4M UCLA Voteview roll-call votes across 3 tables (votes, roll calls, members), filtering non-Yea/Nay records and separating prediction inputs from evaluation targets.",
        "Benchmarked Neural Networks and Boosted Trees against a recent-party baseline across rolling Congress splits (103rd–119th).",
        "Evaluated party-line defections separately (11,177 House and 3,282 Senate votes).",
      ],
      result: [
        "Reached 86.56% House accuracy (+1.29 pp with voting history) and 85.11% Senate accuracy on the 119th Congress, outperforming Boosted Trees (80.76%) and the party baseline (80.67%), following +2.01 pp and +2.00 pp Senate gains in the 117th and 118th.",
        "Lifted 119th House defection accuracy from 29.31% to 33.83%, and diagnosed the remaining limits around bill text and NOMINATE ideology.",
      ],
    },
  },
  {
    slug: "truthlens",
    name: "TruthLens",
    impact:
      "NLP pipeline classifying political bias across ~34K news articles, reaching 78.7% validation accuracy with a fine-tuned BERT model.",
    image: {
      src: "/images/projects/mediabias.png",
      alt: "TruthLens news bias detector",
      width: 1056,
      height: 1312,
    },
    tags: ["Python", "PyTorch", "Transformers", "Scikit-learn", "Pandas"],
    featured: true,
    year: "Dec 2025",
    links: {
      live: "https://truth-lens-media-bias.streamlit.app/", 
      github: "https://github.com/arthsindekar/truth-lens-media-bias",
    },
    caseStudy: {
      problem: [
        "Detect the political bias (Left / Right / Center) of a news article, and understand when and why a model's predictions fail.",
      ],
      built: [
        "Engineered an end-to-end Python NLP pipeline classifying political bias across ~34K news articles, using lexical TF-IDF baselines and a fine-tuned BERT transformer.",
        "Ran interpretability analysis by extracting politically indicative keywords from tree-based models, and compared semantic (BERT) versus lexical (TF-IDF) error patterns.",
      ],
      result: [
        "Achieved 78.7% validation accuracy with 10% stratified splits, and systematically diagnosed generalization drops on unseen publishers caused by out-of-domain shift.",
      ],
    },
  },
  {
    slug: "calenflow",
    name: "CalenFlow",
    impact:
      "Modular Java desktop calendar with multi-calendar scheduling and conflict resolution, verified by test suites reaching 100% mutation coverage.",
    image: {
      src: "/images/projects/calenflow.svg",
      alt: "CalenFlow smart calendar application",
      width: 1600,
      height: 1000,
    },
    tags: ["Java", "Maven", "Swing", "MVVM", "SOLID"],
    featured: false,
    year: "Apr 2025",
    links: {
       github: "https://github.com/arthsindekar/Calendar",
    },
    caseStudy: {
      problem: [
        "A smart calendar that handles multiple calendars, scheduling conflicts and data import/export, built to be modular and reliably tested.",
      ],
      built: [
        "Architected a modular Java desktop application with Maven, applying OOP, MVVM/MVC, SOLID principles and Agile SDLC workflows.",
        "Implemented multi-calendar scheduling, conflict resolution, and CSV import/export through a responsive Java Swing interface.",
      ],
      result: [
        "Authored white-box, black-box and mock unit test suites covering edge cases, achieving 100% mutation coverage.",
      ],
    },
  },
  {
    slug: "event-connect",
    name: "Event Connect",
    impact:
      "Event management system on a normalized MySQL schema of 15+ entities, with triggers, stored procedures and ACID transactions keeping ticket availability accurate.",
    image: {
      src: "/images/projects/event-connect.svg",
      alt: "Event Connect event management system",
      width: 1600,
      height: 1000,
    },
    tags: ["Java", "MySQL", "JDBC", "Swing"],
    featured: false,
    year: "Apr 2025",
    links: {
       github: "https://github.com/arthsindekar/Event-Management-System",
    },
    caseStudy: {
      problem: [
        "Managing events end to end (seating, ticketing, performers, vendors and reviews) while keeping data consistent and ticket availability accurate.",
      ],
      built: [
        "Designed normalized conceptual and logical MySQL schemas (15+ entities) modeling seating, ticketing, performers, vendors and event reviews.",
        "Built SQL triggers, stored procedures and ACID transactions via JDBC to automate backend workflows.",
        "Developed a role-based Java Swing GUI supporting secure user sign-ups, role-scoped logins and organizer administration workflows.",
      ],
      result: [
        "Backend workflows run automatically in the database, which maintains data integrity and enforces accurate ticket availability.",
      ],
    },
  },
];

// Each slug becomes the URL /projects/<slug>, so it must be unique and
// URL-safe. Fail loudly on a typo instead of shipping broken links.
const seen = new Set<string>();
for (const p of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) {
    throw new Error(
      `projects.ts: "${p.name}" needs a slug like "my-project" (lowercase, numbers, dashes). Got "${p.slug}".`,
    );
  }
  if (seen.has(p.slug)) throw new Error(`projects.ts: slug "${p.slug}" is used twice.`);
  seen.add(p.slug);
}

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
