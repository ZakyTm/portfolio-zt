# Portfolio Launch Plan (Ready for 2026)

This document outlines the final steps required to transform your portfolio from a development preview into a production-ready, professional-grade application.

## 🚨 Phase 1: Critical Functionality (Must Do)

Your contact form currently simulates a submission. We need to connect it to a real email service so you actually receive inquiries.

- [ ] **Implement Email Service**
  - **Option A (Recommended):** Use [Resend](https://resend.com) (Modern, API-first).
  - **Option B:** Use [EmailJS](https://www.emailjs.com) (Client-side only, easier setup).
  - *Action:* Update `components/sections/Contact.tsx` to handle real API calls.
- [ ] **Form Validation**
  - Ensure users can't send empty messages.
  - Add basic email format validation.
  - Add a "honeypot" field to prevent bot spam.

## 🔍 Phase 2: SEO & Discovery (Essential)

To ensure your portfolio looks professional when shared on LinkedIn, Discord, or Twitter, and to help Google find you.

- [ ] **Dynamic Metadata**
  - Update `app/layout.tsx` to use metadata from `content.ts` dynamically.
  - Ensure titles change based on the selected language (e.g., "Zakaria Toumi | Data Scientist" vs. "Zakaria Toumi | Scientist des Données").
- [ ] **Sitemap & Robots**
  - Create `app/sitemap.ts` to list your routes (`/`, `/about`, etc.).
  - Create `app/robots.ts` to guide search engine crawlers.
- [ ] **Social Sharing Cards (Open Graph)**
  - Add `opengraph-image.png` (1200x630px) to the `app/` directory.
  - This ensures a nice preview card appears when you share your link.

## 🎨 Phase 3: Assets & Brand Polish

- [ ] **Favicon**
  - Your `public/` folder is missing a `favicon.ico`. The browser tab currently shows a default globe or nothing.
  - *Action:* Generate a favicon using your "ZT" logo/monogram.
- [ ] **Performance Audit**
  - Run a Lighthouse audit (Chrome DevTools) to check for accessibility contrast issues or slow loading assets.
  - Optimize the `hero-frames` images if they are too heavy (check total size).

## 🚀 Phase 4: Deployment

- [ ] **Vercel Deployment**
  - Connect your GitHub repository to Vercel.
  - Configure Environment Variables (e.g., `RESEND_API_KEY` or `EMAILJS_SERVICE_ID`).
  - **Analytics:** Enable Vercel Analytics (free tier) to track visitor numbers.
  - **Speed Insights:** Enable Vercel Speed Insights to monitor load times.

---

## 📝 Suggested Workflow

1. **Start with Phase 1**: I can help you wire up the contact form immediately using `Resend` (requires a free API key) or `EmailJS`.
2. **Move to Phase 2**: I can generate the simple SEO files (`sitemap.ts`, `robots.ts`) for you right now.
3. **Execute Phase 3**: We can create a simple favicon or I can guide you on where to put it.

**Ready to start with Step 1?**
