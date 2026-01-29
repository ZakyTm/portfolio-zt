# Git Fundamentals 🌳

> Master Git from zero to hero. This guide uses practical examples and builds up progressively.

---

## 📚 Table of Contents

1. [Core Concepts](#core-concepts)
2. [Basic Commands](#basic-commands)
3. [Branching](#branching)
4. [Forking](#forking)
5. [Merging & Conflicts](#merging--conflicts)
6. [Advanced Topics](#advanced-topics)
7. [Common Workflows](#common-workflows)

---

## Core Concepts

### What is Git?

Git is a **version control system** — it tracks changes to your files over time. Think of it like:
- 📸 **Snapshots**: Every commit is a photo of your project at that moment
- ⏪ **Time machine**: You can go back to any previous snapshot
- 🌳 **Parallel universes**: Branches let you work on different features simultaneously

### Key Terms

| Term | Meaning | Analogy |
|------|---------|---------|
| **Repository (repo)** | A folder tracked by Git | A project folder with superpowers |
| **Commit** | A saved snapshot | A save point in a video game |
| **Branch** | A parallel version | A copy of your project to experiment on |
| **Remote** | A repo on the internet (GitHub) | Cloud backup |
| **Clone** | Download a remote repo | Copy a project to your computer |
| **Push** | Upload your commits | Sync to cloud |
| **Pull** | Download others' commits | Get updates from cloud |

---

## Basic Commands

### 🟢 Level 1: Starting Out

```bash
# Initialize a new Git repo in current folder
git init

# Check status (what's changed?)
git status

# Stage files for commit (add to "shopping cart")
git add filename.txt    # Add one file
git add .               # Add ALL changed files

# Commit (save the snapshot)
git commit -m "Your message describing what changed"

# View commit history
git log --oneline
```

### 🟡 Level 2: Working with Remote (GitHub)

```bash
# Connect your local repo to GitHub
git remote add origin https://github.com/username/repo.git

# Push your commits to GitHub
git push -u origin main

# Download updates from GitHub
git pull

# Clone someone else's repo
git clone https://github.com/username/repo.git
```

### 📝 The Basic Workflow

```
1. Make changes to files
2. git add .              ← Stage changes
3. git commit -m "msg"    ← Save snapshot
4. git push               ← Upload to GitHub
```

---

## Branching

### What is a Branch?

A branch is like a **parallel universe** for your code. You can:
- Experiment without breaking the main code
- Work on features independently
- Merge back when ready

```
main:     A → B → C → D → E
                   ↘
feature:            X → Y → Z
```

### 🌿 Branch Commands

```bash
# See all branches (* = current branch)
git branch

# Create a new branch
git branch feature-name

# Switch to a branch
git checkout feature-name
# OR (newer syntax)
git switch feature-name

# Create AND switch in one command
git checkout -b feature-name
# OR
git switch -c feature-name

# Delete a branch (after merging)
git branch -d feature-name
```

### 🔄 Typical Branch Workflow

```bash
# 1. Create a feature branch
git checkout -b add-login-page

# 2. Work on your feature (edit files, commit)
git add .
git commit -m "Add login form"
git commit -m "Add validation"

# 3. Push branch to GitHub
git push -u origin add-login-page

# 4. Create Pull Request on GitHub (merge request)

# 5. After merge, switch back to main
git checkout main
git pull

# 6. Delete the feature branch
git branch -d add-login-page
```

---

## Forking

### What is Forking?

**Fork** = Copy someone else's repo to YOUR GitHub account.

| Action | What it does |
|--------|--------------|
| **Clone** | Download to your computer |
| **Fork** | Copy to your GitHub account |

### Why Fork?

1. **Contribute to open source**: Fork → Edit → Create Pull Request
2. **Use as starting template**: Fork a project and customize it
3. **Backup**: Keep a copy under your account

### 🍴 Fork Workflow

```
1. On GitHub: Click "Fork" button on a repo
   → Creates: github.com/YOUR-USERNAME/repo

2. Clone YOUR fork to local
   git clone https://github.com/YOUR-USERNAME/repo.git

3. Add original repo as "upstream"
   git remote add upstream https://github.com/ORIGINAL/repo.git

4. Work on your changes, push to YOUR fork
   git push origin main

5. Create Pull Request from YOUR fork → ORIGINAL repo
```

### 🔄 Keeping Fork Updated

```bash
# Get latest from original repo
git fetch upstream

# Merge into your main branch
git checkout main
git merge upstream/main

# Push to your fork
git push origin main
```

---

## Merging & Conflicts

### What is Merging?

Combining changes from one branch into another.

```bash
# Switch to the branch you want to merge INTO
git checkout main

# Merge the feature branch
git merge feature-branch
```

### 😱 Merge Conflicts

Happens when Git can't automatically combine changes (both branches edited the same line).

**What you see:**
```
<<<<<<< HEAD
Your changes
=======
Their changes
>>>>>>> feature-branch
```

**How to fix:**
1. Open the file
2. Decide which version to keep (or combine both)
3. Remove the `<<<<<<<`, `=======`, `>>>>>>>` markers
4. Save, then:
```bash
git add .
git commit -m "Resolve merge conflict"
```

---

## Advanced Topics

### 📦 Stash (Save work temporarily)

```bash
# Save current changes without committing
git stash

# See stashed items
git stash list

# Restore stashed changes
git stash pop
```

### 🍒 Cherry-pick (Copy specific commits)

```bash
# Copy a specific commit to current branch
git cherry-pick <commit-hash>
```

### ♻️ Rebase (Rewrite history)

```bash
# Move your branch to start from latest main
git checkout feature-branch
git rebase main
```

> ⚠️ Never rebase commits already pushed to shared branches!

### ↩️ Undo Mistakes

```bash
# Unstage a file
git reset HEAD filename

# Discard changes in a file
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) ⚠️
git reset --hard HEAD~1
```

---

## Common Workflows

### Solo Developer

```
main → work directly, commit, push
```

### Team (Feature Branch)

```
main (protected)
  ↓
feature branches → Pull Request → Code Review → Merge
```

### Open Source Contribution

```
1. Fork repo
2. Clone your fork
3. Create feature branch
4. Make changes, commit, push
5. Create Pull Request to original
6. Maintainer reviews and merges
```

---

## 🎯 Quick Reference Card

| Command | What it does |
|---------|--------------|
| `git init` | Start tracking a folder |
| `git status` | See what changed |
| `git add .` | Stage all changes |
| `git commit -m "msg"` | Save a snapshot |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git branch name` | Create branch |
| `git checkout name` | Switch branch |
| `git merge name` | Merge branch |
| `git log --oneline` | View history |
| `git stash` | Save work temporarily |

---

**Next:** Take the [Git Quiz](./GIT-QUIZ.md) to test your knowledge!
