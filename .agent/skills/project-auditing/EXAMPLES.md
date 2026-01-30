# Examples: Project Auditing

## Example 1: Full Project Health Check

### Scenario
You are taking over a React project and need to add a new page.

### Step-by-Step Walkthrough

**Step 1: Map the Structure**
```bash
ls -R # or list_dir
```
*Output: Shows standard Next.js structure but with a `_custom_server.js` file.*
**Insight:** This project uses a custom server. Standard deployments might fail.

**Step 2: Verify State**
```bash
npm install
npm run build
```
*Output: Build Failed. Type error in `User.ts`.*
**Action:** Record this. Do NOT fix it yet. The project is currently broken.

**Step 3: Analyze Components**
*View `components/Button.tsx`*
*Observation: Uses `!important` tags everywhere.*
**finding:** Styling is fragile. New styles might be overridden or cause regressions.

**Step 4: Generate Report**
Creates `AUDIT_REPORT.md` listing the broken build and fragile styles.

### Before vs After
**Before:** Blindly adding the page.
*Result:* Build fails, you spend 4 hours debugging `User.ts` thinking you broke it.

**After:** Auditing first.
*Result:* You know `User.ts` was already broken. You ask the user if you should fix it first.

## Example 2: Plan Safety Check

### Scenario
User wants to "Switch to TailwindCSS".

### Audit Findings
- Project uses 50+ SCSS modules.
- Project uses a custom webpack loader for SCSS variables.

### Risk Assessment
**Risk:** High.
**Why?** Switching to Tailwind requires deleting the Webpack loader, which might break other unidentified assets. Rewriting 50+ modules is a huge scope creep.
**Recommendation:** Propose a hybrid approach or strict incremental migration.
