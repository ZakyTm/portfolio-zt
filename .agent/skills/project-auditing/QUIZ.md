# Quiz: Project Auditing

## Question 1: multiple Choice
You find a function with variables named `x`, `y`, and `temp`. It looks messy. What is your first move?

A) Rename the variables to be descriptive.
B) Delete it and write a cleaner version.
C) Trace where it's used and determine what it does.
D) Add a comment saying it needs refactoring.

<details>
<summary>Answer</summary>

**C) Trace where it's used and determine what it does.**

**Explanation:** Following Chesterton's Fence, you must understand the *purpose* (and potential edge cases) of the code before changing it. Renaming or rewriting blindly risks breaking hidden logic.
</details>

## Question 2: Scenario
You are asked to add a feature. You run `npm run build` and it fails with 10 errors. What do you do?

<details>
<summary>Answer</summary>

**Document the errors and inform the user that the baseline is broken.**

**Why?** If you start coding now, you won't know if *you* caused those errors or if they were pre-existing. Establishing a baseline is critical.
</details>

## Question 3: True or False
"If the code looks clean and uses modern patterns, you don't need to audit it."

<details>
<summary>Answer</summary>

**False.**

**Explanation:** Clean code can still have architectural flaws, hidden dependencies, or logic bugs. Auditing is about understanding *behavior* and *structure*, not just aesthetics.
</details>
