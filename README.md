# Arth Sindekar — Portfolio

Personal portfolio of **Arth Sindekar**, software engineer. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

**Live site:** [your-domain.vercel.app](https://your-domain.vercel.app)

![Portfolio preview](public/images/preview.png)

---

## Highlights

- **Browser-window hero.** The landing section sits inside a Mac-style window with a metallic title bar, traffic-light dots, a soft glow and a headline that pairs a clean sans with one italic serif word.
- **Smart sticky navigation.** The nav condenses into a frosted-glass pill on scroll. Scroll-spy moves the active indicator to whichever section is on screen, and on mobile the nav becomes a slide-out side panel.
- **Recruiter-first layout.** An "open to work" status, a two-line summary, experience with measurable impact, featured projects and education are all reachable in one click. GitHub, LinkedIn and the résumé stay visible on every page.
- **Project case studies.** Each project has its own page at `/projects/[slug]`, structured as Problem → What I built → Result, with live demo and source links and a "next project" link at the bottom.
- **Content separated from code.** All text lives in typed data files, so updating the site never means editing components.
- **Accessible and responsive.** Semantic HTML, keyboard navigation, readable contrast, labelled icon links and animations that respect `prefers-reduced-motion`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Fonts | `next/font` (Google Fonts) |
| Hosting | Vercel |

## Getting started

**Prerequisites:** Node.js 20 or later and npm.

```bash
# Clone the repository
git clone https://github.com/arthsindekar/<repo-name>.git
cd <repo-name>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Project structure

```
├── public/
│   ├── images/            # Project screenshots and Open Graph image
│   └── resume.pdf         # Linked from the nav on every page
├── src/
│   ├── app/
│   │   ├── layout.tsx     # Root layout: nav, footer, fonts, metadata
│   │   ├── page.tsx       # Home: hero, experience, featured projects, education
│   │   ├── projects/
│   │   │   ├── page.tsx   # All projects
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Case study pages
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/            # Small reusable pieces (pills, buttons, tags)
│   │   ├── layout/        # Nav, mobile panel, footer, browser window frame
│   │   └── sections/      # Hero, Experience, FeaturedProjects, Education
│   ├── data/              # All site content (edit these to update the site)
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── education.ts
│   │   └── skills.ts
│   └── types/             # Shared TypeScript types
└── ...config files
```

## Updating content

Everything a visitor reads comes from `src/data/`. You never need to touch a component to change text.

| To change… | Edit |
| --- | --- |
| Name, role, headline, summary, status pill, social links | `src/data/profile.ts` |
| Jobs and impact bullets | `src/data/experience.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Degrees and coursework | `src/data/education.ts` |
| Tech stack pills in the hero | `src/data/skills.ts` |
| Résumé | Replace `public/resume.pdf` (keep the same file name) |

### Adding a project

1. Add a screenshot to `public/images/` (16:10 works best in the window frames).
2. Add an entry to `src/data/projects.ts` with a unique `slug`, title, one-line impact, tags, links and case study sections.
3. Set `featured: true` to show it on the home page. The home page shows up to three featured projects.

The case study page at `/projects/<slug>` is generated automatically.

## Deployment

The site is deployed on [Vercel](https://vercel.com):

1. Push the repository to GitHub.
2. Import it in Vercel. Next.js is detected automatically, so no configuration is needed.
3. Every push to `main` deploys to production, and every pull request gets a preview URL.

To use a custom domain, add it under **Project → Settings → Domains** in Vercel.

## Design credits

The visual direction (dark theme, browser-window hero and glowing serif-accent headline) was inspired by [Perry Wang's portfolio](https://perrywang.com). All code and content in this repository are my own.

## License

The source code is available under the [MIT License](LICENSE). The written content, résumé, project screenshots and personal details are © Arth Sindekar and may not be reused without permission.

---

**Contact:** [arth28sindekar@gmail.com](mailto:arth28sindekar@gmail.com) · [LinkedIn](https://linkedin.com/in/your-handle) · [GitHub](https://github.com/arthsindekar)
