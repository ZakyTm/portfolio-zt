# Skill Generation Checklist

Use this checklist when generating skills to ensure completeness.

---

## Phase 1: Understanding ☑

- [ ] Asked for 2-3 concrete usage examples
- [ ] Asked about trigger phrases
- [ ] Asked about expected output format
- [ ] Asked about complexity level (if unclear)
- [ ] Waited for user responses before planning

## Phase 2: Planning ☑

- [ ] Determined which files are needed:
  - [ ] SKILL.md (required)
  - [ ] LEARNING.md (required)
  - [ ] QUIZ.md (required)
  - [ ] EXAMPLES.md (required)
  - [ ] scripts/ (if code reuse needed)
  - [ ] references/ (if detailed docs needed)
  - [ ] assets/ (if templates help)
- [ ] Verified scope fits in 500-line SKILL.md
- [ ] If too broad, split into multiple focused skills

## Phase 3: Generation ☑

### YAML Frontmatter
- [ ] Name is gerund-form with hyphens
- [ ] Description explains what skill does
- [ ] Description includes specific trigger phrases
- [ ] Description mentions output format

### SKILL.md
- [ ] Under 500 lines
- [ ] Has clear numbered workflow
- [ ] Uses decision trees for common cases
- [ ] Links to references for detailed content
- [ ] Includes quality checklist

### LEARNING.md
- [ ] Explains problem being solved
- [ ] Covers 2-3 core concepts
- [ ] Uses analogies for complex topics
- [ ] Has "When to Use / When NOT to Use"
- [ ] Lists best practices with reasoning
- [ ] Shows common mistakes with solutions

### QUIZ.md
- [ ] Has 5-10 questions
- [ ] Includes multiple choice questions
- [ ] Includes scenario-based questions
- [ ] Includes true/false questions
- [ ] All answers have explanations
- [ ] Wrong answers explained too
- [ ] Scoring guide provided

### EXAMPLES.md
- [ ] Has simple use case walkthrough
- [ ] Has complex use case walkthrough
- [ ] Each step explains WHY
- [ ] Shows before/after comparisons
- [ ] Highlights what could go wrong

### Scripts (if applicable)
- [ ] Has clear docstring
- [ ] Includes usage example
- [ ] Has error handling
- [ ] Can run as black box

### References (if applicable)
- [ ] Doesn't duplicate SKILL.md content
- [ ] Each file focuses on one topic
- [ ] Includes quick lookup tables

### Assets (if applicable)
- [ ] Templates are complete and working
- [ ] Clearly marked customization points

## Phase 4: Delivery ☑

- [ ] Provided complete file structure
- [ ] Included testing instructions
- [ ] Gave example usage prompts
- [ ] Provided learning path:
  - [ ] Beginner path
  - [ ] Advanced path
- [ ] Noted any setup requirements

---

## Anti-Pattern Check ☑

Verify you did NOT create:
- [ ] README.md
- [ ] INSTALLATION_GUIDE.md
- [ ] CHANGELOG.md
- [ ] QUICK_REFERENCE.md

Verify you did NOT:
- [ ] Exceed 500 lines in SKILL.md
- [ ] Duplicate info between files
- [ ] Over-explain basic concepts
- [ ] Create monolithic catch-all skill
