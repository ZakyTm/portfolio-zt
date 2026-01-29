# Understanding Skill Generation

## What Problem Does This Solve?

Creating effective AI skills is harder than it looks. Common problems:

❌ **Vague instructions** → AI interprets inconsistently
❌ **Missing triggers** → Skill never activates when needed
❌ **No education** → User doesn't understand WHY things work
❌ **Monolithic files** → Hard to maintain, update, or extend
❌ **No examples** → Learning curve remains steep

This skill solves all of these by providing a structured approach to skill creation.

---

## Core Concepts

### Concept 1: Skills as Teaching Tools

Skills aren't just instructions—they're **teaching systems**.

**Analogy:** Think of a skill like a cooking class, not a recipe card.
- Recipe card: "Add 2 cups flour" (just steps)
- Cooking class: "We add flour gradually because adding it all at once creates lumps" (steps + understanding)

**Why this matters:**
- Users who understand can adapt and troubleshoot
- Prevents cargo-cult programming ("it works but I don't know why")
- Builds lasting competence, not dependency

### Concept 2: Progressive Disclosure

Don't dump everything upfront. Layer information by need.

```
Layer 1 (SKILL.md): Quick workflow - GET STARTED FAST
Layer 2 (EXAMPLES.md): Detailed walkthroughs - SEE IT IN ACTION  
Layer 3 (LEARNING.md): Deep concepts - UNDERSTAND WHY
Layer 4 (references/): Edge cases - HANDLE COMPLEXITY
```

**Analogy:** Like a cookbook with:
- Quick recipe on one page (core workflow)
- Technique tutorials in the back (learning)
- Substitution guide in appendix (references)

### Concept 3: Trigger Phrases in Descriptions

The skill description isn't just documentation—it's a **matching algorithm**.

```yaml
# ❌ Too vague - won't match reliably
description: Helps with UI development

# ✅ Specific triggers - matches user intent
description: Creates beautiful React/Tailwind UIs. Triggers on "design a component", "build a UI for", "create a dashboard", "style this page".
```

**Why this matters:**
- Claude uses the description to decide when to apply the skill
- More specific = more reliable activation
- Include exact phrases users would naturally say

### Concept 4: The SKILL.md Size Limit (500 Lines)

SKILL.md must stay under 500 lines. Why?

1. **Context window efficiency** → Smaller files = faster processing
2. **Focused scope** → Forces clarity about what's essential
3. **Maintainability** → Easier to update and review
4. **Progressive disclosure** → Details go in references

**Rule of thumb:**
- Core workflow: 100-200 lines
- Quick reference: 100-150 lines
- Templates: 100-150 lines
- Total: ~400-500 lines max

### Concept 5: Educational File Structure

Each file has a distinct purpose:

| File | Role | Analogy |
|------|------|---------|
| SKILL.md | How to do it | Recipe |
| LEARNING.md | Why it works | Cooking science |
| QUIZ.md | Test understanding | Pop quiz |
| EXAMPLES.md | See it in action | Video tutorial |

**Don't duplicate across files.** Each fact lives in ONE place.

---

## When to Use / When NOT to Use

| Use This Skill When | Avoid This Skill When |
|---------------------|----------------------|
| Creating reusable workflows | One-off tasks |
| Standardizing team practices | Personal shortcuts |
| Teaching concepts | Pure automation |
| Complex multi-step procedures | Simple commands |
| Domain-specific knowledge | General programming |

---

## Best Practices

### 1. Ask Before Building
**Why:** Assumptions lead to unusable skills.
- Wrong triggers → skill never activates
- Wrong output → user has to redo work
- Wrong complexity → too simple or overwhelming

### 2. Use Gerund-Form Names
**Why:** Reads naturally in conversation.
- ❌ "ui-builder" → "Using ui-builder..."
- ✅ "building-uis" → "Building UIs..."

### 3. Include Real Examples
**Why:** Abstract instructions confuse; examples clarify.
- Every concept needs at least one concrete example
- Show before/after when possible
- Include "what could go wrong" scenarios

### 4. Write for the Absent Expert
**Why:** Skills should work when you're not there to explain.
- Document decisions, not just actions
- Include troubleshooting for common errors
- Add "why" comments in all scripts

### 5. Test with Fresh Eyes
**Why:** Experts overlook beginner confusion.
- Try the skill from the user's trigger phrase
- Verify all examples actually work
- Confirm quiz answers are unambiguous

---

## Common Mistakes

### Mistake 1: Over-Explaining Basics
❌ **Wrong:**
```markdown
Git is a version control system that tracks changes...
```

✅ **Right:**
```markdown
Run `git stash` before switching branches to preserve uncommitted work.
```

**Rule:** Claude knows common tools. Only explain YOUR domain specifics.

---

### Mistake 2: Duplicating Across Files
❌ **Wrong:**
```markdown
# SKILL.md
Use `npm run build` for production...

# LEARNING.md  
For production, use `npm run build`...

# EXAMPLES.md
The build command is `npm run build`...
```

✅ **Right:**
- SKILL.md: States the command
- LEARNING.md: Explains why production builds differ
- EXAMPLES.md: Shows a complete workflow using the command

---

### Mistake 3: No Trigger Phrases
❌ **Wrong:**
```yaml
description: Helps with database work.
```

✅ **Right:**
```yaml
description: Designs PostgreSQL schemas with proper normalization. Triggers on "design a database for", "create tables for", "help me model", "schema for".
```

---

### Mistake 4: Monolithic SKILL.md
❌ **Wrong:** 800-line SKILL.md with everything

✅ **Right:**
```markdown
## Quick Start
[50 lines of core workflow]

## Detailed Patterns
See [PATTERNS.md](references/PATTERNS.md)
```

---

### Mistake 5: Quiz Without Explanations
❌ **Wrong:**
```markdown
<details>
<summary>Answer</summary>
B
</details>
```

✅ **Right:**
```markdown
<details>
<summary>Answer</summary>

**B) Only when data changes frequently**

**Why?** Caching static data wastes memory. Dynamic data benefits from reduced computation.

**Why not A?** Always caching ignores memory costs.
**Why not C?** Never caching ignores performance benefits.
</details>
```

---

## Further Reading

- **Progressive Disclosure in UX**: [Nielsen Norman Group](https://www.nngroup.com/articles/progressive-disclosure/)
- **Teaching vs. Telling**: Concept from educational psychology
- **Context Window Management**: Anthropic documentation on token limits
