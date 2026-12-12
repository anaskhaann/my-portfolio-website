# Personal Portfolio Website

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Welcome to my personal portfolio — a fast, accessible, content-driven site showcasing my projects, experience, and skills.

**Live:** [anaskhaann.vercel.app](https://anaskhaann.vercel.app/)

---

## ✨ Key Features

- **Multi-page App Router site** — Home, About, Experience & Education, and Projects, each with its own title, description, and Open Graph metadata.
- **Dark & Light Themes** — animated icon toggle with a view-transition reveal.
- **Greeting Loader** — the multilingual "Hello" cycler, gated on real readiness (fonts + hero image).
- **Custom Cursor** — dot, hover-expanding ring, and a short fading trail (fine-pointer devices only, disabled under reduced motion).
- **Command Palette** — `⌘K` / `Ctrl+K` page search.
- **Role Rotator** — typewriter loop through my roles in the hero.
- **Content-Driven** — all copy lives in `src/content/*`; components are pure presenters.

---

## 🛠️ Tech Stack

| Technology                                            | Purpose                                        |
| ----------------------------------------------------- | ---------------------------------------------- |
| **[Next.js](https://nextjs.org/)** (App Router)       | Routing, metadata, sitemap, OG images          |
| **[React](https://react.dev/)** 19                    | Component-based UI                             |
| **[TypeScript](https://www.typescriptlang.org/)**     | Static typing                                  |
| **[Tailwind CSS](https://tailwindcss.com/)** v4       | Utility-first styling via CSS config (`@theme`) |
| **[Motion](https://motion.dev/)**                     | Reveal and page-transition animations          |
| **[Lenis](https://lenis.studio/)**                    | Smooth scrolling (paused while the palette is open) |
| **[Radix UI](https://www.radix-ui.com/)** primitives  | Dialog, sheet, tooltip, dropdown foundations   |
| **[cmdk](https://cmdk.paco.me/)**                     | Command palette                                |
| **[next-themes](https://github.com/pacocoursey/next-themes)** | Theme provider                            |
| **[Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible)** | Self-hosted via `next/font/google` |
| **[Lucide](https://lucide.dev/)**                     | Icons                                          |

---

## 🚀 Getting Started

### Prerequisites

[Bun](https://bun.sh/) (this repo uses `bun.lock`).

### Run locally

```sh
bun install
bun run dev        # http://localhost:3000
```

### Production build

```sh
bun run build      # outputs to .next/
bun run start      # serves the production build
bunx tsc --noEmit  # typecheck
```

Deployed on **Vercel** (Next.js preset, Bun install). No environment variables required.

---

## 📂 Project Structure

```
my-portfolio-website/
├── public/
│   ├── assets/            # profile photo, skill icons
│   └── llms.txt           # curated summary for AI agents/LLMs
├── src/
│   ├── app/               # App Router: /, /about, /experience, /projects
│   │   ├── layout.tsx     # providers, header/footer, OG metadata
│   │   ├── sitemap.ts · robots.ts · opengraph-image.tsx
│   │   └── globals.css    # Tailwind v4 tokens + utilities
│   ├── components/
│   │   ├── layout/        # SiteHeader, SiteFooter
│   │   ├── sections/      # Hero, About, Experience, Projects, Skills
│   │   ├── motion/        # IntroGate, cursor, reveals, role rotator
│   │   ├── command/       # ⌘K palette
│   │   ├── daikanoid/     # 404 mini-game
│   │   └── ui/            # shadcn-based primitives
│   ├── content/           # site, profile, projects, experience, education, skills
│   ├── lib/               # cn(), seo helpers, palette bridge
│   └── types.ts
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

---

## 🙏 Attribution

- **UI primitives:** [Radix UI](https://www.radix-ui.com/) · [shadcn/ui](https://ui.shadcn.com/)
- **Animation:** [Motion](https://motion.dev/)
- **Smooth scroll:** [Lenis](https://lenis.studio/)
- **Icons:** [Lucide](https://lucide.dev/)
- **Reference designs:** [chanhdai.com](https://chanhdai.com), [portfolio-magicui](https://portfolio-magicui.vercel.app), [ramx.in](https://ramx.in)

---

## 📄 License

MIT — see [LICENSE](./LICENSE).

---

**Made with ❤️ by Mohd Anas**
