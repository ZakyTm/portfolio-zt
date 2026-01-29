# File Templates Reference

Ready-to-use templates for all skill files. Copy, customize, and use.

---

## SKILL.md Template

```markdown
---
name: [gerund-form-name]
description: >
  [What skill does]. [Output format].
  Triggers on "[phrase 1]", "[phrase 2]", "[pattern]",
  or requests involving [domain keywords].
---

# [Skill Title]

## Quick Workflow

1. **[First step]**: [Brief description]
2. **[Second step]**: [Brief description]
3. **[Third step]**: [Brief description]
4. **[Final step]**: [Brief description]

## Decision Tree

| User Wants | Start With | Key Considerations |
|------------|------------|-------------------|
| [Type A] | [Resource] | [Notes] |
| [Type B] | [Resource] | [Notes] |
| [Type C] | [Resource] | [Notes] |

## Key Patterns

### Pattern 1: [Name]
[Description and usage]

### Pattern 2: [Name]
[Description and usage]

## Quality Checklist

Before delivering, verify:
- [ ] [Check 1]
- [ ] [Check 2]
- [ ] [Check 3]

## Advanced Topics
See [references/ADVANCED.md](references/ADVANCED.md) for:
- [Topic 1]
- [Topic 2]
- [Topic 3]
```

---

## LEARNING.md Template

```markdown
# Understanding [Skill Name]

## What Problem Does This Solve?

[Explain the pain point in 2-3 sentences]

**Without this skill:**
- ❌ [Problem 1]
- ❌ [Problem 2]
- ❌ [Problem 3]

**With this skill:**
- ✅ [Solution 1]
- ✅ [Solution 2]
- ✅ [Solution 3]

---

## Core Concepts

### Concept 1: [Name]

[Plain language explanation]

**Analogy:** [Relatable comparison]

**Example:**
```
[Code or demonstration]
```

**Why this matters:** [Connect to real outcomes]

### Concept 2: [Name]

[Explanation with progressive detail]

---

## When to Use / When NOT to Use

| ✅ Use When | ❌ Avoid When |
|-------------|---------------|
| [Scenario] | [Scenario] |
| [Scenario] | [Scenario] |
| [Scenario] | [Scenario] |

---

## Best Practices

### 1. [Practice Name]
**Why:** [Reasoning]
**How:** [Brief instruction]

### 2. [Practice Name]
**Why:** [Reasoning]
**How:** [Brief instruction]

---

## Common Mistakes

### ❌ Mistake 1: [Name]
```
[Example of wrong approach]
```
**Problem:** [What goes wrong]

### ✅ Solution
```
[Example of correct approach]
```
**Why this works:** [Explanation]

---

## Further Reading

- [Resource 1 with context]
- [Resource 2 with context]
```

---

## QUIZ.md Template

```markdown
# Quiz: [Skill Name]

Test your understanding with these [N] questions.

---

## Question 1: [Category]

[Question text]

A) [Option]
B) [Option]
C) [Option]
D) [Option]

<details>
<summary>Answer</summary>

**[Correct Letter]) [Correct Text]**

**Explanation:** [Why this is correct]

**Why not the others?**
- A: [Reason]
- B: [Reason]
- C: [Reason]

**Example:**
```
[Demonstration if helpful]
```
</details>

---

## Question 2: Scenario

[Situational setup]

What should you do?

A) [Option]
B) [Option]
C) [Option]

<details>
<summary>Answer</summary>

**[Answer]**

**Reasoning:** [Step-by-step logic]

</details>

---

## Question 3: True or False

[Statement]

<details>
<summary>Answer</summary>

**[True/False]**

**Explanation:** [Why, with correct information if false]

</details>

---

## Scoring Guide

| Score | Assessment | Next Steps |
|-------|------------|------------|
| 9-10/10 | Expert | Ready for production use |
| 7-8/10 | Proficient | Review missed concepts |
| 5-6/10 | Developing | Re-read LEARNING.md |
| <5/10 | Beginner | Start with EXAMPLES.md |
```

---

## EXAMPLES.md Template

```markdown
# Examples: [Skill Name]

Detailed walkthroughs from simple to complex.

---

## Example 1: [Simple Use Case]

### Scenario
[Describe the situation and goal]

### Step-by-Step Walkthrough

**Step 1: [Action]**
```
[Code or command]
```
**Why?** [Purpose of this step]

**Step 2: [Action]**
```
[Code or command]
```
**Why?** [Purpose of this step]

**Step 3: [Action]**
```
[Code or command]
```
**Why?** [Purpose of this step]

### Complete Result
```
[Final code/output]
```

### Before vs After

**Before:**
```
[Starting state]
```

**After:**
```
[Ending state]
```

**Key Improvements:**
- [Improvement 1 with explanation]
- [Improvement 2 with explanation]

### What Could Go Wrong?

- **If you skip Step 2:** [Consequence]
- **If you use X instead of Y:** [Consequence]

---

## Example 2: [Complex Use Case]

### Scenario
[More complex situation]

[Similar detailed breakdown...]

---

## Example 3: [Edge Case]

### Scenario
[Unusual situation that tests understanding]

[Walkthrough showing how to handle edge cases...]

---

## Quick Reference

| Scenario | Key Steps | Watch Out For |
|----------|-----------|---------------|
| [Simple] | 1, 2, 3 | [Pitfall] |
| [Medium] | 1, 2, 3, 4 | [Pitfall] |
| [Complex] | All steps | [Pitfall] |
```

---

## Script Template (Python)

```python
#!/usr/bin/env python3
"""
[Script Name] - [One-line description]

Usage: python [script_name].py [arguments]

Arguments:
    [arg1]  - [Description]
    [arg2]  - [Description] (optional)

Example:
    python [script_name].py ./src --output ./docs

Why this script exists:
    [Explain the problem it solves and why it's a script vs inline instructions]

Author: Generated by custom-skill-generator
"""

import argparse
import sys
from pathlib import Path


def main():
    """Main entry point."""
    parser = argparse.ArgumentParser(description='[Description]')
    parser.add_argument('input', help='[Input description]')
    parser.add_argument('--output', '-o', default='.', help='Output directory')
    
    args = parser.parse_args()
    
    # Validate inputs
    input_path = Path(args.input)
    if not input_path.exists():
        print(f"Error: {args.input} not found", file=sys.stderr)
        sys.exit(1)
    
    # Main logic here
    # ...
    
    print(f"✓ Processed {args.input}")


if __name__ == '__main__':
    main()
```

---

## Reference File Template

```markdown
# [Topic] Reference

Detailed documentation for [specific aspect].

---

## Overview

[Brief introduction to what this reference covers]

---

## Section 1: [Topic]

### [Subtopic]
[Detailed explanation]

```
[Examples]
```

### [Subtopic]
[Detailed explanation]

---

## Section 2: [Topic]

[Content...]

---

## Quick Lookup Table

| [Column 1] | [Column 2] | [Column 3] |
|------------|------------|------------|
| [Data] | [Data] | [Data] |

---

## Related
- [Link to related reference]
- [Link to SKILL.md section]
```
