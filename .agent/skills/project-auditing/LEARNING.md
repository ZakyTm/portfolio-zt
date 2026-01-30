# Understanding Project Auditing

## What Problem Does This Solve?
Refactoring without auditing is like remodeling a house without checking the blueprints. You risk blindly removing load-bearing walls (critical logic) or cutting wires (hidden dependencies), leading to regression loops where you fix one thing and break two others.

## Core Concepts

### Concept 1: Chesterton's Fence
**The Principle:** Do not remove a fence until you know *why* it was put up.
**In Code:** Do not refactor "ugly" code until you understand *why* it was written that way. It might be handling a specific edge case or legacy constraint.

### Concept 2: Baseline Truth
**The Principle:** The code that runs is the truth. Documentation and comments are just claims.
**In Practice:** Always run the project (`npm run build`, `npm test`) to establish a **working baseline**. If it's already broken, you need to know *before* you touch it.

### Concept 3: Load-Bearing Code
**The Principle:** Some parts of the system support disproportionate weight.
**In Code:** Core utilities, authentication providers, or global styles. changing these affects *everything*. Identify them early.

## When to Use / When NOT to Use
| Use When | Avoid When |
|----------|------------|
| Starting a new task on existing code | Creating a new project from scratch |
| Refactoring legacy features | Making trivial text updates |
| Merging large changes | Debugging a specific, isolated error |

## Best Practices
1.  **Run Before You Read**: Execution reveals issues static analysis misses.
2.  **Breadth Before Depth**: Map the whole structure before diving into one file.
3.  **Document Findings**: Write down what you find. It forces clarity.

## Common Mistakes
❌ **Mistake**: Assuming the code works because it exists.
✅ **Solution**: Verify by running it.

❌ **Mistake**: rewriting "bad" code immediately.
✅ **Solution**: Audit first. That "bad" code might be the only thing keeping the app running.
