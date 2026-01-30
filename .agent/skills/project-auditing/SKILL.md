---
name: project-auditing
description: Comprehensive project analysis to identify strengths, weaknesses, and risks before refactoring. Triggers on "audit project", "analyze codebase", "check safety", "review project state".
---

# Project Auditing Workflow

This skill guides you through a safe, comprehensive audit of an existing codebase to prevent regression during updates.

## Workflow

### 1. **Map the Territory**
   - **List Files**: Use `list_dir` to see the root structure.
   - **Find Key Configs**: Locate `package.json`, `tsconfig.json`, `.env.example`, etc.
   - **Identify Tech Stack**: Read `package.json` dependencies.

### 2. **Verify Operational State**
   - **Install/Update**: Run `npm install` (if safe) to ensure dependencies are present.
   - **Build Check**: Run `npm run build` to check for compilation errors.
   - **Dev Check**: Run `npm run dev` (briefly) or check `start` scripts to ensure they don't crash immediately.
   - **Note**: If commands fail, **record the error**—this is a baseline finding.

### 3. **Analyze Implementation**
   - **Strengths**: What follows best practices? (e.g., clear folder structure, strong typing).
   - **Weaknesses**: What is fragile? (e.g., hardcoded secrets, `any` types, huge files).
   - **Fragile Components**: Identify "load-bearing" hacks or legacy code.

### 4. **Safety Assessment for Proposed Changes**
   - Compare the **Users's Plan** against the **Current State**.
   - **Risk Analysis**: Will the plan break existing features?
   - **Conflict Detection**: Are we overwriting custom logic with generic boilerplate?

### 5. **Generate Audit Report**
   - Create `AUDIT_REPORT.md` with:
     - **Project Status**: Working / Broken.
     - **Structure Map**.
     - **Strengths & Weaknesses**.
     - **Risk Assessment**.
     - **Actionable Recommendations**.

## Rules
- **READ ONLY first**: Do not edit files until the audit is complete.
- **Chesterton's Fence**: If you see code you don't understand, assume it has a purpose until proven otherwise.
- **Run the Code**: Static analysis is not enough; execution proves reality.
