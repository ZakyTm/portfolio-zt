# YAML Frontmatter Reference

Complete reference for skill YAML frontmatter options and formatting.

---

## Required Fields

### `name`
**Format:** gerund-form with hyphens

```yaml
# ✅ Correct
name: building-uis
name: testing-react-components
name: designing-database-schemas
name: documenting-apis

# ❌ Wrong
name: ui-builder          # Not gerund
name: BuildUIs            # PascalCase
name: build uis           # Spaces
name: building_uis        # Underscores
```

**Why gerund form?** Reads naturally in conversation:
- "I'm *building UIs*" ✓
- "I'm *ui-builder*" ✗

---

### `description`

**Requirements:**
1. Third-person description (what the skill does)
2. Specific trigger phrases
3. Expected output format

```yaml
# ✅ Complete description
description: >
  Creates React components with Tailwind CSS styling. Provides code 
  with explanations of utility choices. Triggers on "design a component", 
  "build a card", "create a UI for [X]", or requests for styled React elements.

# ❌ Too vague
description: Helps with UI development
```

**Trigger phrase patterns to include:**
- Exact phrases: "design a component"
- Template phrases: "create a [X] for"
- Keywords: "styled React elements"

---

## Complete Template

```yaml
---
name: gerund-form-skill-name
description: >
  [What the skill does in one sentence]. 
  [What output it provides].
  Triggers on "[phrase 1]", "[phrase 2]", "[keyword pattern]",
  or requests involving [domain keywords].
---
```

---

## Examples by Domain

### Development Skills
```yaml
name: building-react-components
description: >
  Creates React components with modern patterns (hooks, TypeScript, 
  accessibility). Triggers on "create a component", "build a [widget]", 
  "design a UI for", or React component architecture questions.
```

### Documentation Skills
```yaml
name: documenting-apis
description: >
  Generates OpenAPI 3.0 documentation for REST APIs. Triggers on 
  "document this API", "create endpoint docs", "generate Swagger", 
  or requests for API documentation.
```

### Testing Skills
```yaml
name: testing-react-components
description: >
  Writes unit and integration tests for React components using 
  Jest and Testing Library. Triggers on "test this component", 
  "add tests for", "write unit tests", or testing-related questions.
```

### Design Skills
```yaml
name: designing-database-schemas
description: >
  Designs normalized PostgreSQL schemas with proper relationships 
  and indexes. Triggers on "design a database for", "create tables 
  for", "model the data", or database architecture questions.
```

---

## Common Mistakes

### Mistake 1: Missing Triggers
```yaml
# ❌ No triggers
description: Creates API documentation

# ✅ With triggers
description: >
  Creates API documentation. Triggers on "document this endpoint",
  "generate API docs", "create Swagger spec".
```

### Mistake 2: Too Broad
```yaml
# ❌ Covers everything
description: >
  Helps with all aspects of web development including frontend, 
  backend, databases, and deployment.

# ✅ Focused
description: >
  Creates Express.js REST API endpoints with validation and error 
  handling. Triggers on "create an endpoint for", "build an API".
```

### Mistake 3: Technical Jargon in Triggers
```yaml
# ❌ Users don't say this
description: >
  Triggers on "implement polymorphic component abstraction".

# ✅ Natural language
description: >
  Triggers on "make a reusable component", "build a flexible widget".
```
