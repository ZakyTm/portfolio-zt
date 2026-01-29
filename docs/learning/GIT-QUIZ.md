# Git Quiz 🎯

> Test your Git knowledge! Answers are at the bottom. Try to answer without looking first.

---

## 🟢 Level 1: Basics

### Q1. What does `git init` do?
- A) Downloads a repository from GitHub
- B) Initializes a new Git repository in the current folder
- C) Creates a new branch
- D) Commits all changes

---

### Q2. What is the correct sequence to save your changes?
- A) `git commit` → `git add` → `git push`
- B) `git push` → `git add` → `git commit`
- C) `git add` → `git commit` → `git push`
- D) `git add` → `git push` → `git commit`

---

### Q3. What does `git status` show you?
- A) Your commit history
- B) Changed files and staging status
- C) All remote repositories
- D) The current branch only

---

### Q4. What does `git clone` do?
- A) Creates a new branch
- B) Copies a remote repository to your local machine
- C) Merges two branches
- D) Uploads your code to GitHub

---

## 🟡 Level 2: Branching & Remote

### Q5. What is a "branch" in Git?
- A) A backup of your repository
- B) An independent line of development
- C) A connection to GitHub
- D) A type of commit

---

### Q6. Which command creates AND switches to a new branch?
- A) `git branch new-feature`
- B) `git checkout new-feature`
- C) `git checkout -b new-feature`
- D) `git switch new-feature`

---

### Q7. What is the difference between `fork` and `clone`?
- A) Fork copies to your GitHub account; Clone downloads to your computer
- B) Clone copies to your GitHub account; Fork downloads to your computer
- C) They are the same thing
- D) Fork is for branches; Clone is for repositories

---

### Q8. What does `git pull` do?
- A) Uploads your commits to GitHub
- B) Creates a pull request
- C) Downloads and merges remote changes
- D) Removes a remote branch

---

## 🔴 Level 3: Merging & Advanced

### Q9. When does a merge conflict occur?
- A) When you forget to add files
- B) When two branches modify the same lines differently
- C) When you delete a branch
- D) When you push to a protected branch

---

### Q10. What does `git stash` do?
- A) Deletes uncommitted changes permanently
- B) Saves uncommitted changes temporarily so you can switch branches
- C) Creates a new commit
- D) Merges the stash branch

---

### Q11. What command copies a specific commit to your current branch?
- A) `git merge commit-hash`
- B) `git cherry-pick commit-hash`
- C) `git rebase commit-hash`
- D) `git copy commit-hash`

---

### Q12. What does `git reset --hard HEAD~1` do?
- A) Creates a new commit
- B) Undoes the last commit and DISCARDS changes
- C) Undoes the last commit but KEEPS changes
- D) Shows the last commit

---

## 🎓 Scenario Questions

### Q13. You're working on a feature and need to quickly fix a bug on main. What do you do?
- A) Commit everything, switch to main, fix bug
- B) Stash your changes, switch to main, fix bug, switch back, stash pop
- C) Delete your changes and start over
- D) Create a new repository

---

### Q14. You want to contribute to an open source project. What's the correct workflow?
- A) Clone → Edit → Push to main
- B) Fork → Clone → Branch → Edit → Push → Pull Request
- C) Download ZIP → Edit → Email changes
- D) Fork → Push directly to original

---

### Q15. Your teammate pushed changes to main. How do you get them?
- A) `git push`
- B) `git pull`
- C) `git fetch` only
- D) Delete and re-clone the repo

---

---

## ✅ Answers

| Q | Answer | Explanation |
|---|--------|-------------|
| 1 | **B** | `git init` initializes Git tracking in current folder |
| 2 | **C** | Add → Commit → Push is the correct order |
| 3 | **B** | Status shows what's changed/staged |
| 4 | **B** | Clone downloads a remote repo |
| 5 | **B** | A branch is an independent line of development |
| 6 | **C** | `-b` flag creates AND switches |
| 7 | **A** | Fork = to your account, Clone = to computer |
| 8 | **C** | Pull downloads AND merges remote changes |
| 9 | **B** | Conflicts occur when same lines are changed differently |
| 10 | **B** | Stash saves work temporarily |
| 11 | **B** | Cherry-pick copies specific commits |
| 12 | **B** | `--hard` discards changes permanently |
| 13 | **B** | Stash → Switch → Fix → Switch back → Pop |
| 14 | **B** | Fork → Clone → Branch → PR is the standard workflow |
| 15 | **B** | `git pull` gets and merges remote changes |

---

## 📊 Score Yourself

| Score | Level |
|-------|-------|
| 13-15 | 🏆 Git Master |
| 10-12 | 🥈 Intermediate |
| 7-9 | 🥉 Getting There |
| < 7 | 📚 Review the fundamentals |

---

## 🔄 Spaced Repetition Schedule

Review this quiz:
- [ ] Day 1 (today)
- [ ] Day 3
- [ ] Day 7
- [ ] Day 14
- [ ] Day 30

**Tip:** Focus extra attention on questions you got wrong!
