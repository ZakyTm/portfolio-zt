# Quiz: Skill Generation Mastery

Test your understanding of Antigravity skill creation. Each question has detailed explanations.

---

## Question 1: YAML Frontmatter Naming

What's the correct format for a skill name in YAML frontmatter?

A) `name: UIBuilder`
B) `name: ui-builder`
C) `name: building-uis`
D) `name: Build UIs`

<details>
<summary>Answer</summary>

**C) `name: building-uis`**

**Why?** Names should be in gerund form (verb+ing) with hyphens.

**Explanation:**
- Gerund form reads naturally: "I'm building UIs" vs "I'm ui-builder"
- Lowercase with hyphens is standard for identifiers
- Describes the ACTION the skill performs

**Why not the others?**
- A) PascalCase isn't used for skill names
- B) Not gerund form (no action verb)
- D) Spaces aren't allowed in identifiers

</details>

---

## Question 2: Skill Description Purpose

What should a skill description ALWAYS include?

A) The author's name and version number
B) Specific trigger phrases users would say
C) A complete list of all files in the skill
D) Installation instructions

<details>
<summary>Answer</summary>

**B) Specific trigger phrases users would say**

**Why?** The description is used for skill MATCHING, not documentation.

**Explanation:**
Claude uses the description to decide when to activate a skill. If it says "Helps with databases," it might not activate when someone says "design a schema for my app." Including "design a schema," "create tables," and "model my data" ensures proper matching.

**Example of good description:**
```yaml
description: Creates PostgreSQL schemas with proper normalization. Use when someone says "design a database", "create tables for", "model the data for", or asks about database structure.
```

**Why not the others?**
- A) Metadata doesn't help with matching
- C) File lists don't affect activation
- D) Installation is for README.md (which we don't create)

</details>

---

## Question 3: SKILL.md Size Limit

Why must SKILL.md stay under 500 lines?

A) It's a hard-coded system limit
B) Longer files cause formatting errors
C) Context window efficiency and maintainability
D) Claude can't read files over 500 lines

<details>
<summary>Answer</summary>

**C) Context window efficiency and maintainability**

**Why?** Smaller files load faster and force focused content.

**Explanation:**
- **Context efficiency:** Smaller SKILL.md = more tokens for actual work
- **Maintainability:** 500-line files are reviewable at a glance
- **Progressive disclosure:** Details belong in reference files
- **Clarity:** Forces you to decide what's ESSENTIAL vs nice-to-have

**What to do if you exceed 500 lines:**
1. Move detailed patterns to `references/PATTERNS.md`
2. Move troubleshooting to `references/TROUBLESHOOTING.md`
3. Move large templates to `assets/`

</details>

---

## Question 4: Educational Files

Which file explains WHY something works, not just HOW to do it?

A) SKILL.md
B) LEARNING.md
C) EXAMPLES.md
D) QUIZ.md

<details>
<summary>Answer</summary>

**B) LEARNING.md**

**Why?** Each file has a distinct educational purpose.

**File purposes:**
| File | Focus | Analogy |
|------|-------|---------|
| SKILL.md | HOW (steps) | Recipe instructions |
| LEARNING.md | WHY (concepts) | Cooking science |
| EXAMPLES.md | WHAT (demonstrations) | Video tutorial |
| QUIZ.md | CHECK (verification) | Pop quiz |

**Example:**
- SKILL.md: "Run `npm run build` before deploying"
- LEARNING.md: "Production builds differ because they minify code, remove source maps, and optimize for delivery speed rather than development experience"

</details>

---

## Question 5: Progressive Disclosure

A user needs to handle a rare edge case. Where should this information live?

A) SKILL.md - first thing they see
B) LEARNING.md - with conceptual explanation
C) EXAMPLES.md - as a detailed walkthrough
D) references/ - in a dedicated file

<details>
<summary>Answer</summary>

**D) references/ - in a dedicated file**

**Why?** Progressive disclosure layers information by frequency of need.

**The layers:**
```
SKILL.md      → Core workflow (used 90% of the time)
EXAMPLES.md   → Common scenarios (used 50% of the time)
LEARNING.md   → Conceptual understanding (read once)
references/   → Edge cases, deep dives (used 5% of the time)
```

**Putting rare cases in SKILL.md:**
- ❌ Clutters the core workflow
- ❌ Overwhelms new users
- ❌ Makes common tasks harder to find

**Edge cases in references/:**
- ✅ Available when needed
- ✅ Doesn't distract from common path
- ✅ Can be as detailed as needed

</details>

---

## Question 6: Scenario - Script Creation

You're creating a skill for API integration. You've written a Python script that handles authentication, rate limiting, and error retries. Where does the "why" documentation for this script go?

A) Comments in the script itself
B) A separate SCRIPT_DOCS.md file
C) The LEARNING.md concepts section
D) Both A and C

<details>
<summary>Answer</summary>

**D) Both A and C**

**Why?** Different contexts need different explanations.

**In the script (comments):**
```python
def retry_with_backoff(func, max_retries=3):
    """
    Retries failed API calls with exponential backoff.
    
    WHY: APIs rate-limit aggressive clients. Backing off 
    shows good citizenship and usually succeeds on retry.
    """
```
→ Explains WHY this specific code exists

**In LEARNING.md:**
```markdown
### Rate Limiting Strategies
APIs protect themselves by limiting request frequency...
```
→ Explains the CONCEPT behind rate limiting

**Why both?**
- Script comments: Immediate context when reading code
- LEARNING.md: Broader understanding for users who don't read scripts

</details>

---

## Question 7: True or False

A skill should include README.md for users who want to understand it.

<details>
<summary>Answer</summary>

**False**

**Why?** Skills are for AI (Claude), not human users reading documentation.

**Anti-pattern files to NEVER create:**
- README.md
- INSTALLATION_GUIDE.md
- CHANGELOG.md
- QUICK_REFERENCE.md

**These are user-facing docs.** Skills are AI-facing instructions.

**What to create instead:**
- SKILL.md → Instructions for Claude
- LEARNING.md → Understanding for Claude (and curious humans)
- EXAMPLES.md → Demonstrations Claude can reference

</details>

---

## Question 8: Scenario - Too Much Content

Your skill's SKILL.md has grown to 650 lines. What should you do?

A) Keep it as-is; the 500-line limit is just a guideline
B) Remove all examples to get under 500 lines
C) Split detailed content into references/ and link from SKILL.md
D) Create SKILL_PART2.md for the overflow

<details>
<summary>Answer</summary>

**C) Split detailed content into references/ and link from SKILL.md**

**Why?** Maintain progressive disclosure while keeping all content.

**How to refactor:**

Before (650 lines):
```markdown
# SKILL.md
## Quick Start (50 lines)
## Common Patterns (200 lines)
## Advanced Patterns (250 lines)
## Troubleshooting (150 lines)
```

After (250 lines + references):
```markdown
# SKILL.md
## Quick Start (50 lines)
## Common Patterns (100 lines, key ones only)

## Advanced Usage
See [PATTERNS.md](references/PATTERNS.md) for:
- Edge case handling
- Performance optimization
- Custom configurations

## Troubleshooting
See [TROUBLESHOOTING.md](references/TROUBLESHOOTING.md)
```

**Why not the others?**
- A) The limit exists for real reasons (efficiency, maintainability)
- B) Removing examples hurts usability
- D) SKILL_PART2.md breaks conventions

</details>

---

## Question 9: Quiz Answer Format

What should every quiz answer include?

A) Just the correct letter (A, B, C, or D)
B) The correct answer plus a brief explanation
C) The correct answer, explanation, AND why other options are wrong
D) A link to learn more

<details>
<summary>Answer</summary>

**C) The correct answer, explanation, AND why other options are wrong**

**Why?** Learning comes from understanding both right AND wrong.

**Example of good answer:**
```markdown
**B) Only when [condition]**

**Explanation:** [Why this is correct]

**Why not the others?**
- A would cause [problem]
- C works but [tradeoff]  
- D is a common misconception because [reason]
```

**Psychology:**
- Students often have partial understanding
- Explaining wrong answers prevents future mistakes
- "Why not X?" is as valuable as "Why Y?"

</details>

---

## Question 10: Multiple Choice - First Steps

A user asks: "Create a skill for database schema design." What should you do FIRST?

A) Immediately start writing SKILL.md
B) Ask clarifying questions about use cases and triggers
C) Research database best practices
D) Create the folder structure

<details>
<summary>Answer</summary>

**B) Ask clarifying questions about use cases and triggers**

**Why?** Assumptions lead to unusable skills.

**Critical questions to ask:**
1. "Give me 2-3 examples of schemas you'd want to design"
2. "What database system? PostgreSQL, MySQL, MongoDB?"
3. "What triggers would you use? 'Design a schema for...', 'Model my data...'?"
4. "What output format? SQL files, diagrams, both?"

**Why not the others?**
- A) Writing without understanding = wasted effort
- C) Research is secondary to understanding USER needs
- D) Structure depends on what files are needed

**Real risk of skipping this:**
- You build for PostgreSQL; they use MongoDB
- Your triggers don't match how they speak
- Output format isn't what they can use

</details>

---

## Scoring Guide

| Score | Assessment |
|-------|------------|
| 10/10 | Expert - Ready to create production skills |
| 8-9/10 | Proficient - Review missed concepts |
| 6-7/10 | Developing - Re-read LEARNING.md sections |
| <6/10 | Beginner - Start with LEARNING.md and EXAMPLES.md |
