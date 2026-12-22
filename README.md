# Portfolio ZT 🚀

Personal portfolio website of **Zakaria Toumi** — Systems & Network Administrator, Full-Stack Developer, AI/ML Engineer.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

## ✨ Features

- **Bilingual (EN / FR)** — instant language switching, content centralized in `lib/content.ts`
- **Interactive 3D intros** — CORTEX (3D brain teardown) and ATLAS (3D map of Algeria with all 69 wilayas)
- **Typewriter Animation** — Cycling titles in the hero section
- **Zigzag Timeline** — Experience & education alternating left/right
- **Scroll Progress Bar** — Visual indicator on timeline
- **Blog System** — MDX-based articles with reading time and tags
- **Dark Mode** — Full theme support via `next-themes`
- **Responsive** — Mobile-first design
- **GSAP + Lenis** — Smooth entrance effects and smooth scrolling
- **Contact form** — Resend-backed email delivery with a `mailto:` fallback
- **SEO** — sitemap, robots, Open Graph image, per-page metadata

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | GSAP + Framer Motion + Lenis |
| 3D | Three.js (standalone sims embedded via iframe) |
| Blog | MDX + gray-matter + reading-time |
| Icons | Lucide React |
| Email | Resend API (optional) |

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/ZakyTm/portfolio-zt.git
cd portfolio-zt

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

### Lint & type check

```bash
npm run lint
npx tsc --noEmit
```

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local` and fill in what you need:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | No (recommended) | Public site URL used for metadata, sitemap and robots. Defaults to `http://localhost:3000`. |
| `RESEND_API_KEY` | No | Resend API key. Without it, the contact form falls back to a prefilled `mailto:` link. |
| `CONTACT_TO` | No | Inbox for contact messages. Defaults to the site email. |
| `CONTACT_FROM` | No | Verified Resend sender, e.g. `Portfolio <onboarding@resend.dev>`. |

## 📁 Project Structure

```
├── app/                    # Next.js app router
│   ├── api/contact/       # Contact form endpoint (Resend + rate limit + honeypot)
│   ├── blog/              # Blog listing and [slug] pages
│   ├── brain/             # CORTEX — 3D brain teardown
│   ├── algeria/           # ATLAS — Algeria in 3D
│   ├── layout.tsx         # Root layout + global metadata
│   ├── page.tsx           # Home page
│   ├── robots.ts          # /robots.txt
│   └── sitemap.ts         # /sitemap.xml
├── components/
│   ├── atlas/             # Sim iframe frame
│   ├── effects/           # CustomCursor, InteractiveBrain, LoadingScreen, ThreeBackground…
│   ├── layout/            # Navbar, Footer
│   ├── providers/         # ThemeProvider, LanguageProvider, SmoothScroll
│   ├── sections/          # Hero, About, Skills, Process, Experience, Projects, Contact
│   ├── svg/               # BrainSVG, AlgeriaSVG, InteractiveAlgeriaMap
│   └── ui/                # Button, CommandPalette, ProjectCard
├── content/blog/          # MDX blog posts
├── lib/                   # content.ts (site content), blog.ts, animations/, utils.ts
├── public/                # Static assets, CV PDFs, standalone sim pages
├── scripts/               # Helper scripts (sim build, SVG path generation)
└── docs/                  # Changelog and learning notes
```

## ✏️ Editing Content

All text content (English and French) is managed in `lib/content.ts`. Edit this file to update:

- Hero section (name, titles, description)
- Social links
- Experience & education entries
- Projects
- Skills

## 📝 Adding Blog Posts

Create a new `.mdx` file in `content/blog/`:

```mdx
---
title: "Your Post Title"
description: "Brief description"
date: "2026-01-29"
tags: ["tag1", "tag2"]
---

Your content here...
```

## 🚀 Deployment

The site is a standard Next.js app and deploys to any Node.js host (Vercel, Netlify, a VPS with `npm run build && npm start`). Set `NEXT_PUBLIC_SITE_URL` to the production URL and, optionally, the Resend variables for the contact form.

## 📄 License

MIT © Zakaria Toumi
