---
name: generating-skills
description: Guides the creation of well-structured Antigravity skills with proper YAML frontmatter, progressive disclosure, educational materials (LEARNING.md, QUIZ.md, EXAMPLES.md), scripts, references, and assets. Use when the user says things like "I need a skill for...", "Create a skill for...", "Make me a skill for...", or requests help building reusable AI-assisted workflows.
---

# Generating Custom Skills

This skill guides you through creating production-ready Antigravity skills that TEACH, not just execute.

## Workflow Overview

```
1. UNDERSTAND → Ask clarifying questions
2. PLAN → Determine skill structure
3. GENERATE → Create all files
4. DELIVER → Provide learning path
```

---

## Phase 1: Understand User Needs

Ask these clarifying questions before planning:

### Required Questions
1. **Examples**: "Can you give me 2-3 concrete examples of how you'd use this skill?"
2. **Trigger phrases**: "What would you typically say to activate this skill?"
3. **Expected output**: "What should the final output look like?"

### Optional Questions (as needed)
- "What level of complexity? Simple tasks or complex workflows?"
- "Any specific technologies or constraints?"
- "Who is the target audience? Beginners or advanced users?"

**Wait for answers before proceeding.**

---

## Phase 2: Plan Skill Structure

Based on user answers, determine what files are needed:

### Required Files (always create)
| File | Purpose |
|------|---------|
| `SKILL.md` | Core instructions with YAML frontmatter |
| `LEARNING.md` | Explains WHY, not just HOW |
| `QUIZ.md` | 5-10 questions testing understanding |
| `EXAMPLES.md` | Step-by-step walkthroughs |

### Optional Files (create when beneficial)
| Directory | When Needed |
|-----------|-------------|
| `scripts/` | Reusable code helpers (Python/Bash) |
| `references/` | Detailed docs, schemas, patterns |
| `assets/` | Templates, boilerplate code |

### Structure Template
```
skill-name/
├── SKILL.md          # Core workflow (≤500 lines)
├── LEARNING.md       # Conceptual education
├── QUIZ.md           # Knowledge checks
├── EXAMPLES.md       # Detailed walkthroughs
├── scripts/          # (if needed)
├── references/       # (if needed)
└── assets/           # (if needed)
```

---

## Phase 3: Generate Files

### 3.1 SKILL.md Template

```yaml
---
name: gerund-form-name
description: Third-person description including what it does AND specific trigger phrases/keywords.
---
```

**Body Requirements:**
- Keep under 500 lines total
- Use imperative form ("Create...", "Run...", "Check...")
- Include clear workflow steps
- Link to reference files for detailed content

**Freedom Levels:**
| Freedom | Format | Use When |
|---------|--------|----------|
| High | Bullet points | Flexible approaches |
| Medium | Code templates with params | Standard patterns |
| Low | Exact commands | Fragile operations |

### 3.2 LEARNING.md Template

```markdown
# Understanding [Skill Name]

## What Problem Does This Solve?
[Explain the pain point this addresses]

## Core Concepts

### Concept 1: [Name]
[Plain language explanation with examples]

### Concept 2: [Name]
[Use analogies for complex topics]

## When to Use / When NOT to Use
| Use When | Avoid When |
|----------|------------|
| [scenario] | [scenario] |

## Best Practices
1. **[Practice]**: Why this matters...
2. **[Practice]**: Why this matters...

## Common Mistakes
❌ **Mistake**: [What people do wrong]
✅ **Solution**: [How to do it right]
```

### 3.3 QUIZ.md Template

```markdown
# Quiz: [Skill Name]

## Question 1: Multiple Choice
[Question text]

A) [Option]
B) [Option]
C) [Option]
D) [Option]

<details>
<summary>Answer</summary>

**[Correct Answer]**

**Explanation:** [Why correct, why others wrong]

**Example:** [Concrete demonstration]
</details>

## Question 2: Scenario
You're building [X] and encounter [Y]. What should you do?

<details>
<summary>Answer</summary>

**[Answer]**

**Why not the others?**
- Option A would cause [problem]
- Option B would work but [tradeoff]
</details>

## Question 3: True or False
[Statement]

<details>
<summary>Answer</summary>

**[True/False]**

**Explanation:** [Why and what's correct]
</details>
```

### 3.4 EXAMPLES.md Template

```markdown
# Examples: [Skill Name]

## Example 1: [Simple Use Case]

### Scenario
[Describe the situation]

### Step-by-Step Walkthrough

**Step 1: [Action]**
```
[Code or command]
```
**Why?** [Explanation of this step's purpose]

**Step 2: [Action]**
```
[Code or command]
```
**Why?** [Explanation]

### Before vs After
**Before:**
```
[Code/output before]
```

**After:**
```
[Code/output after]
```

**Key Improvements:**
- [Improvement with explanation]

### What Could Go Wrong?
- **If you skip Step 2:** [Consequence]
- **If you use X instead of Y:** [Consequence]

## Example 2: [Complex Use Case]
[Similar detailed breakdown]
```

---

## Phase 4: Deliver Package

### Provide the Complete Package
1. All file contents in proper structure
2. Testing instructions
3. Example usage prompts
4. Learning path recommendations

### Learning Path Template

**For Beginners:**
1. Read LEARNING.md (15 min)
2. Try Example 1 from EXAMPLES.md (10 min)
3. Take Quiz questions 1-3 (5 min)
4. Use the skill on a simple task (20 min)

**For Advanced Users:**
1. Skim LEARNING.md for new concepts (5 min)
2. Try complex example from EXAMPLES.md (15 min)
3. Use on production work
4. Review QUIZ.md to solidify understanding

---

## Quality Checklist

Before delivering, verify:

### Structure
- [ ] YAML frontmatter has gerund-form name
- [ ] Description includes trigger phrases
- [ ] SKILL.md under 500 lines
- [ ] All educational files present

### Educational Quality
- [ ] LEARNING.md explains concepts beginners understand
- [ ] QUIZ.md has 5-10 questions with explanations
- [ ] EXAMPLES.md has step-by-step breakdowns
- [ ] Common mistakes highlighted
- [ ] WHY explained, not just HOW

### Completeness
- [ ] Scripts are executable with clear docstrings
- [ ] References don't duplicate SKILL.md content
- [ ] Assets are complete and customizable
- [ ] Testing instructions provided
- [ ] Learning path included

---

## Anti-Patterns to Avoid

❌ **DON'T create these files:**
- README.md (user-facing, not for AI)
- INSTALLATION_GUIDE.md
- CHANGELOG.md
- QUICK_REFERENCE.md

❌ **DON'T make SKILL.md too long**
- If approaching 500 lines → split into references

❌ **DON'T duplicate information**
- Info lives in SKILL.md OR references, not both

❌ **DON'T over-explain basics**
- Claude knows Git, PDFs, common tools
- Only explain domain-specific procedures

---

## Script Best Practices

When creating `scripts/`:
- Make executable and tested
- Include clear docstrings
- Use proper error handling
- Design as black boxes (Claude just runs them)

Example:
```python
#!/usr/bin/env python3
"""
Component Generator - Creates React component boilerplate.

Usage: python generate_component.py ComponentName [--style tailwind]

Why this script exists:
- Ensures consistent component structure
- Includes accessibility defaults
- Adds proper TypeScript types
"""
```

---

## Reference File Guidelines

When creating `references/`:
- Split large docs into logical files
- Include search patterns for large files
- Keep each file focused on ONE topic

Example structure:
```
references/
├── PATTERNS.md      # Common implementation patterns
├── TROUBLESHOOTING.md # Error solutions
└── SCHEMAS.md       # Data structure documentation
```

---

## Progressive Disclosure Pattern

Keep SKILL.md lean:

```markdown
# API Integration

## Quick Start
[Basic workflow - 50 lines max]

## Advanced Patterns
See [PATTERNS.md](references/PATTERNS.md) for:
- Authentication flows
- Rate limiting
- Error handling
```
