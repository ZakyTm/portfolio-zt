---
name: applying-brand-identity
description: Maintains ZT brand consistency across all outputs - design, code, and copy. Use when creating UI components, styling applications, writing copy, generating assets, or asking about brand colors/fonts/tokens. Triggers on "create a component", "build a card", "style this", "what's my brand color", "write copy for", or any UI/design request.
---

# ZT Brand Identity System

This skill ensures all outputs follow ZT brand guidelines. **Read the appropriate resource file before generating any branded content.**

## Quick Reference

| Need | Resource File |
|------|---------------|
| Colors, fonts, spacing | `references/design-tokens.json` |
| Component patterns | `references/tech-stack.md` |
| Writing style | `references/voice-tone.md` |
| Pre-built components | `assets/components/` |

---

## Workflow

### When Creating UI Components

1. **Read design tokens** from `references/design-tokens.json`
2. **Check tech stack rules** in `references/tech-stack.md`
3. **Use existing template** from `assets/components/` if available
4. **Apply Framer Motion** for animations (subtle, purposeful)
5. **Explain choices** - tell user WHY you used specific tokens

### When Writing Copy

1. **Read voice guidelines** from `references/voice-tone.md`
2. **Apply tone** - professional but approachable
3. **Use active voice**, keep it concise
4. **Show before/after** if rewriting existing copy

### When Asked About Brand

1. **Read the source file** (don't guess from memory!)
2. **Provide exact values** with context
3. **Explain usage** - when to use this token

---

## Brand Overview

### Identity
- **Brand Name**: ZT
- **Tagline**: "Crafted with time. Built to last."
- **Personality**: Minimalist, innovative, premium, thoughtful

### Visual Style
- **Theme**: Dark-first, with light mode support
- **Aesthetic**: Clean, spacious, smooth animations
- **Inspiration**: Modern SaaS, developer portfolios

### Logo
- Text-based: "ZT" in Inter font (bold weight)
- Gradient optional: primary → accent
- Minimal padding, clean edges

---

## Design Token Quick Reference

> ⚠️ **For exact values, always read `references/design-tokens.json`**

### Colors (Dark Mode - Primary)
| Token | Purpose |
|-------|---------|
| `background` | Page background (#0A0A0A) |
| `foreground` | Primary text (#FAFAFA) |
| `primary` | CTAs, links, accents (#8B5CF6) |
| `muted` | Secondary text, borders (#27272A) |
| `card` | Card backgrounds (#18181B) |

### Typography
| Element | Font | Weight |
|---------|------|--------|
| Headings | Inter | 600-700 |
| Body | Inter | 400 |
| Code | JetBrains Mono | 400 |

### Spacing & Radius
| Token | Value |
|-------|-------|
| Base unit | 4px |
| Border radius | 0.75rem (12px) |
| Card padding | 1.5rem (24px) |

---

## Tech Stack Rules

> ⚠️ **For complete rules, read `references/tech-stack.md`**

### MUST Use
- React + TypeScript
- Next.js (App Router)
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

### FORBIDDEN
- jQuery
- Bootstrap
- Plain CSS files
- Styled-components
- CSS-in-JS (except Tailwind)

---

## Component Patterns

### Button Variants
| Variant | Usage |
|---------|-------|
| `default` | Primary actions |
| `secondary` | Secondary actions |
| `ghost` | Tertiary, nav items |
| `outline` | Alternative to ghost |
| `destructive` | Delete, cancel |

### Animation Guidelines
- **Duration**: 200-300ms for micro-interactions
- **Easing**: `ease-out` for entrances, `ease-in-out` for continuous
- **Hover**: Subtle scale (1.02-1.05) or glow effect
- **Page transitions**: Fade + slight Y movement

---

## Voice & Tone Quick Reference

> ⚠️ **For complete guidelines, read `references/voice-tone.md`**

### Personality
- Professional but approachable
- Direct and confident
- Tech-savvy but jargon-free
- Thoughtful, not rushed

### Grammar Rules
| Element | Style |
|---------|-------|
| H1, H2 | Title Case |
| H3+ | Sentence case |
| Buttons | Title Case |
| Body | Sentence case |

### Forbidden
- Exclamation points in UI copy
- "Click here" for links
- Passive voice
- Filler words ("very", "really", "just")

---

## Pre-Built Components

Available in `assets/components/`:

| Component | File | Description |
|-----------|------|-------------|
| Button | `Button.tsx` | All variants with animations |
| Card | `Card.tsx` | Project/content cards |
| Badge | `Badge.tsx` | Tags and labels |
| Navigation | `Navbar.tsx` | Responsive nav with mobile |
| Modal | `Modal.tsx` | Dialog with backdrop blur |
| Section | `Section.tsx` | Page section wrapper |

---

## Educational Reminders

When applying brand guidelines, **always explain WHY**:

```tsx
// ✅ Good - Explain the choice
// Using primary color (#8B5CF6) for CTAs because it creates 
// visual hierarchy and draws attention to the main action
<Button variant="default">Get Started</Button>

// ❌ Bad - Just code without context
<Button variant="default">Get Started</Button>
```

When showing alternatives:

```tsx
// ❌ Without brand guidelines (generic):
<button className="bg-blue-500 text-white px-4 py-2">
  Click Here!
</button>

// ✅ With ZT brand applied:
<Button variant="default">
  Get Started
</Button>
// - Uses brand primary color from tokens
// - No exclamation point (voice guidelines)
// - Action-oriented label (not "Click Here")
// - Consistent padding from design system
```

---

## Updating Brand Guidelines

To update brand values:

1. **Colors/spacing**: Edit `references/design-tokens.json`
2. **Tech rules**: Edit `references/tech-stack.md`
3. **Voice/tone**: Edit `references/voice-tone.md`
4. **Components**: Update `assets/components/`

The skill will automatically use updated values on next read.
