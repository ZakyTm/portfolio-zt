# Walkthrough: CV Pack Updates

## Changes Made

### 1. **Project Auditing & Analysis**
- Created `@project-auditing` skill in `.agent/skills/`.
- Verified build health (Next.js App Router).
- Confirmed "Chesterton's Fence": Existing PDF generation was via `md-to-pdf` (flaky on current restricted environment).

### 2. **CV Content Refactoring**
- Created `CV-final/` directory for clean separation.
- **Rewrote** English and French CVs to match the "No Self-Praise" constraint.
  - Removed subjective adjectives ("passionate", "excellent", etc.).
  - Added specific metrics (88.5% AUC-ROC, 58 wilayas, etc.).
- **Updated** with real user data:
  - Links: LinkedIn, GitHub, Portfolio.
  - Project: "AI Voice Agent" specific dates and research context.

### 3. **Deliverables**
Two formats provided in `CV-final/`:

#### Markdown Sources
- `cv_en.md`
- `cv_fr.md`

#### Print-Ready HTML (Recommended)
- `cv_en.html`
- `cv_fr.html`

> **Note**: The automated PDF tool timed out. The HTML files are styled specifically for printing. Open them in your browser and use **Print to PDF (Ctrl+P)** for a perfect, vector-quality result.

### 4. **Portfolio Integration**
- **Dynamic Navbar**: The "Resume" button now automatically points to the correct PDF based on the selected language (`resume_en.pdf` or `resume_fr.pdf`).
- **Portfolio Project**: Added the "Interactive Neural Portfolio" to the CV experience section.
- **Date Sync**: Synced all project dates (Djezzy: Feb 2025 - June 2025) across HTML and Markdown.

## Validation Results
- **Content Check**: Verified no "self-praise" words remained.
- **Formatting**: CSS ensures consistent margins and font (Inter) for ATS compatibility.
- **Functionality**: Navbar link logic uses `useLanguage()` hook to switch targets dynamically.

## Next Steps (Action Required)

1.  Open `CV-final/cv_en.html` in your browser.
2.  Press `Ctrl+P` (Print).
3.  **Important**: Save as `resume_en.pdf`.
4.  Open `CV-final/cv_fr.html`.
5.  Press `Ctrl+P`.
6.  **Important**: Save as `resume_fr.pdf`.
7.  Move both files to the `public/cv/` directory in your project (I have created this folder for you).
    - `public/cv/resume_en.pdf`
    - `public/cv/resume_fr.pdf`
8.  Deploy your portfolio!
