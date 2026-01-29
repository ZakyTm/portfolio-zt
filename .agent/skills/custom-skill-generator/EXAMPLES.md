# Examples: Skill Generation Walkthroughs

Complete walkthroughs showing how to create skills from start to finish.

---

## Example 1: Creating a "UI Component Building" Skill

### Scenario
User says: "I need a skill for creating beautiful React components with Tailwind"

### Step-by-Step Walkthrough

---

**Step 1: Ask Clarifying Questions**

```
ME: "Before I create this skill, I need to understand your needs:
1. Can you give me 2-3 examples of components you'd want to create?
2. What would you typically say to trigger this skill?
3. What should the output include? Just code, or also explanations?"
```

**Why?** Never assume. Different users need different things:
- One person might want full-page layouts
- Another might need micro-components
- Triggers vary: "build a card", "design a modal", "create a form"

---

**Step 2: Process User Answers**

User responds:
> "I'd create buttons, cards, modals, and dashboards. I'd say things like 'design a pricing card' or 'build me a modal for settings'. I want the code plus explanations of Tailwind choices."

**What we learned:**
- Component types: buttons, cards, modals, dashboards
- Triggers: "design a [component]", "build me a [component]"
- Output: Code + Tailwind explanations

---

**Step 3: Plan the Structure**

```
building-react-tailwind-components/
├── SKILL.md           # Workflow for creating components
├── LEARNING.md        # Tailwind philosophy, React patterns
├── QUIZ.md            # Test component design knowledge
├── EXAMPLES.md        # Walkthroughs for each component type
├── assets/
│   ├── button.tsx     # Button template with variants
│   ├── card.tsx       # Card template
│   └── modal.tsx      # Modal template
└── references/
    └── TAILWIND_PATTERNS.md  # Common utility combinations
```

**Why this structure?**
- `assets/`: Ready-to-use templates speed up creation
- `references/`: Keeps SKILL.md lean while providing depth
- All four educational files present

---

**Step 4: Write the YAML Frontmatter**

```yaml
---
name: building-react-tailwind-components
description: Creates beautiful React components using Tailwind CSS. Triggers on "design a component", "build a card/button/modal", "create a UI for", or requests for Tailwind-styled React elements. Provides code with explanations of Tailwind utility choices.
---
```

**Why these choices?**
- `building-`: Active gerund form
- Description includes specific trigger phrases
- Mentions output format (code + explanations)

---

**Step 5: Create SKILL.md Core Workflow**

```markdown
# Building React Tailwind Components

## Quick Workflow

1. **Identify component type**: button, card, modal, form, layout
2. **Choose base template** from `assets/`
3. **Customize** using patterns from `references/TAILWIND_PATTERNS.md`
4. **Explain** Tailwind choices to user

## Component Decision Tree

| User Wants | Start With | Key Patterns |
|------------|------------|--------------|
| Button | `assets/button.tsx` | hover:, focus:, disabled: |
| Card | `assets/card.tsx` | shadow, rounded, p-{n} |
| Modal | `assets/modal.tsx` | fixed, inset-0, z-{n} |
| Form | Build from scratch | space-y, focus-within: |

## Tailwind Utility Explanations

When explaining utilities, follow this format:
"I used `{utility}` because {reason}, which gives you {benefit}."

Example:
"I used `shadow-lg hover:shadow-xl` because shadows create depth, 
which gives you a card that 'lifts' on hover for tactile feedback."
```

**Why?** 
- Clear workflow (numbered steps)
- Decision tree for common cases
- Explicit format for explanations (user requested this)

---

**Step 6: Create Learning Content**

In `LEARNING.md`:
```markdown
## Core Concepts

### Concept 1: Utility-First CSS

Instead of writing:
```css
.card { 
  padding: 1rem; 
  border-radius: 0.5rem; 
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
```

You write:
```jsx
<div className="p-4 rounded-lg shadow-md">
```

**Why this matters:**
- No context switching between files
- Design tokens built-in (consistent spacing)
- Immediately see what an element looks like
```

---

**Step 7: Create Quiz**

In `QUIZ.md`:
```markdown
## Question 1: Responsive Design

What does `className="w-full md:w-1/2 lg:w-1/3"` mean?

A) Width changes from 100% to 50% to 33% as screen shrinks
B) Width is 100% on mobile, 50% on tablet, 33% on desktop
C) Apply three different widths randomly
D) Width is always 33%

<details>
<summary>Answer</summary>

**B) Width is 100% on mobile, 50% on tablet, 33% on desktop**

**Why?** Tailwind is mobile-first. Unprefixed = mobile, `md:` = medium+, `lg:` = large+.
</details>
```

---

### Before vs After

**Before (without skill):**
User asks for a card. Claude creates:
```jsx
<div style={{padding: '20px', border: '1px solid #ccc'}}>
  <h3>{title}</h3>
  <p>{description}</p>
</div>
```
- ❌ Inline styles (not maintainable)
- ❌ No hover states
- ❌ No responsiveness
- ❌ No explanations

**After (with skill):**
```jsx
<div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
  <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
  <p className="mt-2 text-gray-600">{description}</p>
</div>
```
With explanation:
> "I used `rounded-xl` for softer corners (modern aesthetic), `shadow-md hover:shadow-lg` for depth with interactive lift, and `transition-shadow` for smooth animation."

- ✅ Utility-first (consistent design system)
- ✅ Hover state for interactivity
- ✅ Explanation of choices

---

### What Could Go Wrong?

**If you skip Step 1 (clarifying questions):**
- You might create a skill for complex dashboards when they only need buttons
- Triggers might not match how they naturally speak
- Output might not include the explanations they wanted

**If you make SKILL.md too long:**
- User gets overwhelmed
- Common cases buried in edge cases
- Solution: Move edge cases to `references/`

---

## Example 2: Creating an "API Documentation" Skill

### Scenario
User says: "Help me create a skill for generating API documentation"

### Clarifying Questions Asked

```
1. "What format? OpenAPI/Swagger, Markdown, or custom?"
2. "What triggers would you use? 'Document this API', 'Create docs for endpoint'?"
3. "What language/framework? Express, FastAPI, generic REST?"
```

User responds:
> "OpenAPI 3.0, triggers like 'document this endpoint' or 'generate API docs', mainly Express.js but sometimes generic."

### Planned Structure

```
documenting-apis/
├── SKILL.md
├── LEARNING.md
├── QUIZ.md
├── EXAMPLES.md
├── scripts/
│   └── extract_endpoints.py   # Parse Express routes
├── assets/
│   └── openapi_template.yaml  # Base OpenAPI structure
└── references/
    └── OPENAPI_SCHEMA.md      # OpenAPI field reference
```

**Why scripts/ here?**
Parsing Express routes is code-heavy. A script:
- Handles edge cases systematically
- Is testable separately
- Claude runs it as a black box

### SKILL.md Excerpt

```markdown
## Workflow

1. **Identify endpoints** manually or via `scripts/extract_endpoints.py`
2. **Start from template** at `assets/openapi_template.yaml`
3. **For each endpoint**, document:
   - Path and method
   - Request parameters/body
   - Response schemas
   - Error responses
4. **Validate** using online OpenAPI validator

## Script Usage

For Express.js projects:
```bash
python scripts/extract_endpoints.py ./routes/
```

Output: List of endpoints with methods and path parameters.
```

### Before vs After

**Before (without skill):**
- Manual, inconsistent documentation
- Missing error responses
- No standard format

**After (with skill):**
```yaml
openapi: 3.0.0
paths:
  /users/{id}:
    get:
      summary: Get user by ID
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: User found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/User'
        '404':
          description: User not found
```
- ✅ OpenAPI 3.0 compliant
- ✅ Error responses included
- ✅ Schema references for reusability

---

## Example 3: Edge Case - Skill Needs Major Refactoring

### Scenario
User presents a request: "Create a skill for full-stack application development"

### The Problem
This is too broad. A single skill can't effectively cover:
- Frontend (React, Vue, etc.)
- Backend (Express, FastAPI, etc.)
- Database (PostgreSQL, MongoDB, etc.)
- Deployment (Vercel, AWS, etc.)

### How to Handle

**Step 1: Acknowledge the scope**
```
"Full-stack development is very broad. Let me break this down into 
focused skills that work together:

1. building-react-frontends (UI components, state, routing)
2. building-express-apis (endpoints, middleware, validation)
3. designing-postgres-schemas (tables, relationships, queries)
4. deploying-to-vercel (configuration, environment, CI/CD)

Which would you like to start with?"
```

**Step 2: Create focused skills**
Each skill stays under 500 lines because it has focused scope.

**Step 3: Reference other skills**
In `building-react-frontends/SKILL.md`:
```markdown
## Related Skills
- For API integration: See "building-express-apis" skill
- For database design: See "designing-postgres-schemas" skill
```

### Key Lesson
**Don't create monolithic skills.** If a skill can't fit in 500 lines, it's probably multiple skills trying to be one.

---

## Example Template Summary

When working through a new skill request, follow this checklist:

```
□ Ask 3+ clarifying questions
□ Wait for answers before planning
□ Plan file structure based on needs
□ Write YAML frontmatter with triggers
□ Create SKILL.md workflow (≤500 lines)
□ Create LEARNING.md (concepts, best practices, mistakes)
□ Create QUIZ.md (5-10 questions)
□ Create EXAMPLES.md (2+ walkthroughs)
□ Add scripts/ if code reuse needed
□ Add references/ if detailed docs needed
□ Add assets/ if templates help
□ Provide learning path for delivery
```
