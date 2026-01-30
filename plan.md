# CV Pack Implementation Plan

## 1. Required Inputs
Most content is available from existing `CV-English-V2.md` and `CV-French-V2.md` files.
**Missing Information (Required):**
- **LinkedIn URL**: Currently `#`.
- **GitHub URL**: Currently `#`.
- **Portfolio URL**: (If different from the GitHub repo).

*Note: An `INPUTS_NEEDED.md` file has been created to collect these details.*

## 2. File Structure
Target Directory: `CV-final/` (New directory to keep things clean)
Files:
- `CV-final/cv_en.md` (English content)
- `CV-final/cv_fr.md` (French content)
- `CV-final/cv_en.pdf` (English PDF)
- `CV-final/cv_fr.pdf` (French PDF)
- `CV-final/style.css` (Stylesheet for PDF generation)

## 3. Outline (EN & FR)

### Header
- Name: Zakaria Toumi
- Title: Data Scientist | Machine Learning Engineer | Software Developer
- Contact: Email, Phone, Location, Links (GitHub/LinkedIn/Portfolio)

### Professional Summary
- 2-3 lines, strict factual summary of role, education, and key domains (Fraud Detection, ML Pipelines).

### Core Skills
- **Machine Learning & AI**: Deep Learning (Autoencoders, VAE, TF, PyTorch), Unsupervised Learning, Model Analysis (SHAP), Voice AI.
- **Software Development**: Python, JS, C/C++, Java, React, FastAPI, Flutter.
- **Databases**: PostgreSQL, Optimization.
- **DevOps/Tools**: Git, Docker, Linux, Workflow Automation.

### Experience
- **Data Scientist Intern @ Djezzy** (Jan 2025 – May 2025)
  - Commercial Fraud Detection System.
  - Metrics: 88.5% AUC-ROC, 26 engineered features, 58 wilayas coverage.
- **Full-Stack Developer @ Freelance** (Nov 2025 – Jan 2026)
  - Industrial Tools E-commerce.
  - Key deliveries: Product management, Nationwide delivery logistics, License key system.

### Education
- **Master's in IT** (2025) - Thesis: Commercial Fraud Detection.
- **Bachelor's in IS** (2023) - Project: DB Query Analysis.

### Research & Publications
- **IEEE Conference Paper** (Dec 2025): Commercial Fraud Detection using Deep Learning.

### Technical Projects
- **AI Voice Agent** (Current): OpenAI, LiveKit, VAD, Cross-platform.
- **Mobile Apps**: Flutter portfolio (Weather, E-commerce, Notes, Habit specific features).

### Languages
- Arabic (Native), English (Professional), French (Intermediate).

### Certifications
- LinkedIn Learning (Data Cleaning, Everyday AI).

## 4. PDF Generation Approach
**Tool**: `md-to-pdf` (via `npx`).
**Alternative**: If `npx` fails, Browser Print-to-PDF from HTML rendering.
**Style**: Minimalist, professional interactions using `cv-style.css` (adapted for print).

## 5. "No Self-Praise" Validation Checklist
**Keywords to Remove/Replace:**
- `passionate`, `expert`, `outstanding`, `excellent`, `world-class`, `state-of-the-art`, `cutting-edge`, `visionary`, `highly skilled`, `driven`, `enthusiastic`.
- `intelligent` (unless referring to "Artificial Intelligence"), `advanced` (check context), `robust` (check context).
- `successfully` (often redundant), `effectively`.

**Phrasing Checks:**
- Ensure "Built X using Y" format.
- Remove "Proven track record".
- Remove "Demonstrated ability to".
- Remove "In-depth knowledge of".

## 6. Execution Steps
1.  **Refine Content**: Rewrite content from V2 files to strictly meet "No Self-Praise" constraints.
2.  **Generate Markdown**: Create `cv_en.md` and `cv_fr.md` in `CV-final/`.
3.  **Validate**: Run regex scan on generated files.
4.  **Generate PDFs**: Run `npx md-to-pdf` commands.
5.  **Review**: Check layout and content match.
