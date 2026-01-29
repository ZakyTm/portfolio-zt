# Portfolio ZT 🚀

Personal portfolio website built with modern web technologies.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

## ✨ Features

- **Typewriter Animation** — Cycling titles in the hero section
- **Zigzag Timeline** — Experience & education alternating left/right
- **Scroll Progress Bar** — Visual indicator on timeline
- **Blog System** — MDX-based articles
- **Dark Mode** — Full theme support
- **Responsive** — Mobile-first design
- **GSAP Animations** — Smooth entrance effects

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | GSAP + Lenis |
| Blog | MDX + gray-matter |
| Icons | Lucide React |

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

## 📁 Project Structure

```
├── app/                    # Next.js app router pages
│   ├── blog/              # Blog pages
│   └── page.tsx           # Home page
├── components/
│   ├── effects/           # Animations (TypewriterText, etc.)
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Hero, About, Experience, etc.
│   └── ui/                # Reusable UI components
├── content/
│   └── blog/              # MDX blog posts
├── lib/
│   ├── content.ts         # Site content configuration
│   └── blog.ts            # Blog utilities
├── docs/                  # Documentation & learning materials
└── public/                # Static assets
```

## ✏️ Editing Content

All text content is managed in `lib/content.ts`. Edit this file to update:
- Hero section (name, titles, description)
- Social links
- Experience & education entries
- Blog settings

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

## 📄 License

MIT © Zakaria Toumi
