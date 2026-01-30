# Implementation Plan - Dynamic Resume Link

## Goal
Update the "Resume" button in the navigation bar to link to the appropriate PDF version (English or French) based on the currently selected language.

## User Review Required
> [!IMPORTANT]
> **File Naming Requirement**:
> You must save your generated PDFs into the `public/cv/` folder with the following names:
> - English: `resume_en.pdf`
> - French: `resume_fr.pdf`
>
> Currently, the code links to `resume.pdf`. I will change this to be dynamic.

## Proposed Changes

### `components/layout/Navbar.tsx`

#### [MODIFY] [Navbar.tsx](file:///c:/Users/HP/Desktop/CV-updated/components/layout/Navbar.tsx)
-   Refactor the hardcoded `href="/cv/resume.pdf"` to a dynamic value.
-   Logic:
    ```typescript
    const resumeUrl = language === 'fr' 
        ? "/cv/resume_fr.pdf" 
        : "/cv/resume_en.pdf";
    ```
-   Apply this change to both the **Desktop** and **Mobile** menu buttons.

## Verification Plan

### Manual Verification
1.  Start the dev server: `npm run dev`.
2.  Open `http://localhost:3000`.
3.  **English Mode**:
    -   Hover over the "Resume" button.
    -   Verify the link points to `/cv/resume_en.pdf`.
4.  **French Mode**:
    -   Switch language to French using the toggle.
    -   Hover over the "CV" button.
    -   Verify the link points to `/cv/resume_fr.pdf`.
