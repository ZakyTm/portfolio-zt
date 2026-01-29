# ZT Brand Identity: Practical Examples

Step-by-step walkthroughs showing how to apply ZT brand guidelines to real components.

---

## Example 1: Creating a Hero Section

### User Request
"Create a hero section for my portfolio landing page"

### Step-by-Step Walkthrough

---

**Step 1: Check Design Tokens**

First, I read `references/design-tokens.json` to get exact values:
- Background: `#0A0A0A` (dark mode primary)
- Text: `#FAFAFA` (foreground)
- Accent: `#8B5CF6` (primary purple)
- Font: Inter, bold for heading

---

**Step 2: Review Voice Guidelines**

From `references/voice-tone.md`:
- Professional but approachable
- No exclamation points
- Active voice

---

**Step 3: Build the Component**

```tsx
// components/sections/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background">
      <div className="container mx-auto px-6 text-center">
        {/* Greeting line with animation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-muted-foreground mb-4"
        >
          Hello, I'm
        </motion.p>

        {/* Name with gradient accent */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-foreground">ZT</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {" "}Developer
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-xl mx-auto mb-8"
        >
          Crafted with time. Built to last.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button variant="default" size="lg">
            View My Work
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
```

---

**Step 4: Explain Brand Choices**

| Element | Brand Choice | Reasoning |
|---------|--------------|-----------|
| `bg-background` | Dark (#0A0A0A) | Dark-first design, premium feel |
| `text-foreground` | Light (#FAFAFA) | High contrast on dark |
| `text-muted-foreground` | Muted gray | Secondary info, visual hierarchy |
| `from-primary to-accent` | Purple gradient | Brand colors, eye-catching |
| Staggered animations | 0.1s delays | Creates reading flow |
| No "!" in tagline | Voice guideline | Professional, not desperate |
| "View My Work" | Action-oriented | Not "Click Here" |

---

### Before/After Comparison

❌ **Before (No Brand Guidelines):**
```tsx
<section style={{ background: "#1a1a2e", minHeight: "100vh" }}>
  <h1 style={{ color: "white", fontSize: "48px" }}>
    Welcome to my Portfolio!
  </h1>
  <p style={{ color: "gray" }}>I build cool stuff!</p>
  <button style={{ background: "blue" }}>Click Here!</button>
</section>
```

**Problems:**
- Hardcoded colors (not from tokens)
- Exclamation points everywhere
- "Click Here" is meaningless
- No animations
- Generic "blue" button

✅ **After (With ZT Brand):**
```tsx
<section className="min-h-screen bg-background">
  <h1 className="text-foreground text-5xl font-bold">
    Hello, I'm ZT
  </h1>
  <p className="text-muted-foreground">
    Crafted with time. Built to last.
  </p>
  <Button variant="default">View My Work</Button>
</section>
```

**Improvements:**
- Uses semantic tokens
- Professional tone
- Action-oriented CTA
- Consistent with brand system

---

## Example 2: Building a Project Card

### User Request
"Create a card component for showcasing my projects"

### Step-by-Step Walkthrough

---

**Step 1: Check Existing Templates**

Look in `assets/components/Card.tsx` - if it exists, use it as base.

---

**Step 2: Design Token Check**

From `design-tokens.json`:
- Card background: `#18181B` (card)
- Border radius: `0.75rem` (12px)
- Padding: `1.5rem` (24px)
- Hover: Scale 1.02, subtle glow

---

**Step 3: Build the Component**

```tsx
// components/ui/ProjectCard.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  liveUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative bg-card rounded-xl overflow-hidden border border-border"
    >
      {/* Image */}
      <div className="aspect-video relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-2">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              <span className="sr-only">View live site</span>
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="sr-only">View source code</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
```

---

**Step 4: Explain Brand Choices**

| Element | Token/Value | Reasoning |
|---------|-------------|-----------|
| `bg-card` | #18181B | Elevated surface, contrast with background |
| `rounded-xl` | 12px | Brand border radius |
| `p-6` | 24px | Brand card padding |
| `scale: 1.02` | Subtle hover | Not too aggressive |
| `duration: 0.2` | 200ms | Brand animation timing |
| `text-muted-foreground` | Gray text | Secondary info |
| `hover:text-primary` | Purple on hover | Brand accent interaction |
| Lucide icons | ExternalLink, Github | Required icon library |

---

**Step 5: Usage Example**

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <ProjectCard
    title="Portfolio Website"
    description="A minimalist portfolio showcasing my work and skills"
    image="/projects/portfolio.jpg"
    tags={["Next.js", "Tailwind", "Framer"]}
    liveUrl="https://example.com"
    githubUrl="https://github.com/zt/portfolio"
  />
</div>
```

---

## Example 3: Writing Brand-Compliant Copy

### User Request
"Write copy for my About section"

### Step-by-Step Walkthrough

---

**Step 1: Review Voice Guidelines**

From `references/voice-tone.md`:
- Professional but approachable
- Direct and confident
- Tech-savvy but jargon-free
- Active voice
- No exclamation points

---

**Step 2: Draft and Refine**

❌ **First Draft (Violates Guidelines):**
```
Hi there! 👋 I'm super excited to share my journey with you!

I'm a passionate developer who absolutely LOVES building amazing websites! 
I've been coding for years and I really enjoy what I do!

Let's connect and build something awesome together!
```

**Issues:**
- Exclamation points everywhere (5)
- Emoji (informal)
- "super excited", "absolutely LOVES" (filler + caps)
- "really enjoy" (passive filler)
- Generic phrases

---

✅ **Final Copy (Brand Compliant):**
```
Hello, I'm ZT—a full-stack developer focused on creating thoughtful digital experiences.

I believe great products take time. Every project I build prioritizes clean code, 
intuitive design, and performance that lasts.

When I'm not coding, you'll find me exploring new technologies and refining my craft. 
Quality over quantity, always.

Interested in working together?
```

**Why This Works:**
- Zero exclamation points ✓
- Professional and confident ✓
- Active voice throughout ✓
- Specific, not generic ✓
- Reflects tagline: "Crafted with time. Built to last." ✓

---

**Step 3: Component Implementation**

```tsx
// components/sections/About.tsx
export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-8">
            About Me
          </h2>
          
          <div className="space-y-6 text-muted-foreground">
            <p className="text-lg">
              Hello, I'm <span className="text-foreground font-medium">ZT</span>—a 
              full-stack developer focused on creating thoughtful digital experiences.
            </p>
            
            <p>
              I believe great products take time. Every project I build prioritizes 
              clean code, intuitive design, and performance that lasts.
            </p>
            
            <p>
              When I'm not coding, you'll find me exploring new technologies and 
              refining my craft. Quality over quantity, always.
            </p>
          </div>
          
          <div className="mt-8">
            <Button variant="outline">
              Get in Touch
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

---

## Example 4: Navigation Component

### User Request
"Build a responsive navigation bar"

### Implementation

```tsx
// components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-foreground">
          ZT
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Button variant="default" size="sm">
              Resume
            </Button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background border-b border-border"
          >
            <ul className="container mx-auto px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Button variant="default" className="w-full">
                  Resume
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
```

### Brand Compliance Checklist

| Requirement | Status |
|-------------|--------|
| Uses Tailwind CSS | ✅ |
| Uses Framer Motion | ✅ |
| Uses Lucide icons | ✅ |
| Dark mode compatible | ✅ (semantic tokens) |
| Animation duration 200ms | ✅ |
| Glassmorphism effect | ✅ (`backdrop-blur-md`) |
| No forbidden tech | ✅ |

---

## Quick Reference: Copy Transformations

| ❌ Before | ✅ After |
|-----------|---------|
| Click here! | View Project |
| Check it out! | Learn More |
| Submit Now! | Submit |
| Don't miss out! | Limited Time Offer |
| We're so excited! | Now Available |
| Buy today! | Get Started |
| Welcome to ZT! | Hello from ZT |
