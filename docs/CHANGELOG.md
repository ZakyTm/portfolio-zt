# Portfolio Changelog & Improvements

This file tracks what's been done and what's planned for this portfolio website.

---

## ✅ Completed

### Phase 1 — Foundation (Jan 2026)

- [x] Hero section with GSAP animations
- [x] Typewriter effect cycling through roles (loops continuously)
- [x] Profile image with ZT brand badge
- [x] Skills section with animated cards
- [x] Experience & Education timeline (zigzag layout)
- [x] Scroll progress bar on timeline
- [x] Contact section
- [x] Blog system (MDX-based)
- [x] Dark mode support
- [x] Responsive design (mobile-first)
- [x] Content configuration via `lib/content.ts`

### Phase 2 — Enhancements (Jan 2026)

- [x] Fixed "DZ" → "ZT" in location badge
- [x] Typewriter now loops forever
- [x] Zigzag timeline layout (alternating left/right)
- [ ] Visitor analytics (in progress)
- [ ] Public visitor counter
- [ ] Coming Soon projects section
- [ ] Work Log section (planning/future work)

---

## 🚧 In Progress

### Visitor Analytics System

**Decision needed:** 
- Option A: Vercel + external MySQL (cPanel)
- Option B: Vercel + Supabase (PostgreSQL)
- Option C: File-based logging (no database)

### Admin Dashboard

- Private route at `/admin`
- View visitor stats by day/week/month/year
- IP addresses and locations

---

## 📋 Future Ideas

### High Priority

- [ ] Add "Coming Soon" projects section
- [ ] Add this portfolio as a project entry
- [ ] Work Log / Content Pipeline section
- [ ] Public visitor counter (social proof)
- [ ] SEO improvements (meta, OpenGraph)

### Nice to Have

- [ ] Light mode polish
- [ ] Blog search functionality
- [ ] Blog categories/tags filtering
- [ ] Newsletter signup integration
- [ ] Testimonials section
- [ ] Project case studies
- [ ] Animated page transitions
- [ ] Performance optimization

### Content Ideas

- [ ] Write first technical blog post
- [ ] Add project screenshots
- [ ] Create case study for e-commerce project
- [ ] Document n8n workflows I've built

---

## 🏗️ Technical Debt

- [ ] Add proper error boundaries
- [ ] Add loading states
- [ ] Implement proper 404 page
- [ ] Add sitemap.xml generation
- [ ] Add robots.txt
- [ ] Image optimization audit
- [ ] Accessibility audit (a11y)

---

## 📝 Notes

**Started:** October 2025  
**Current Version:** 2.0  
**Stack:** Next.js 16, Tailwind CSS, GSAP, MDX

### Hosting Considerations

For visitor analytics, we have three paths:

1. **Vercel (frontend) + cPanel MySQL (backend)**
   - Pro: Cheap MySQL storage
   - Con: Need to maintain PHP scripts

2. **Vercel + Supabase**
   - Pro: All-in-one, PostgreSQL included
   - Con: May hit free tier limits

3. **Static export + local JSON**
   - Pro: Zero cost, works on GitHub Pages
   - Con: No real visitor tracking (client-side only)

---

*Last updated: January 29, 2026*
