---
description : write a commit message after analyzing git diffs
allowed-tools: Bash(git status:*), Bash(git diff --staged), Bash(git commit:*)
---

## Your task :
Analyze above staged git changes and create a commit message. Use present tense and explain "why" something has changed and not just "what" has changed.

## Run these commands : 

```bash
git status 
git diff --staged
```

## Commit types :

- `feature:` - New feature or existing feature
- `fix:` - Bug Fix

## Format
Use the following format for drafting commit message : 
```
<commit type> : <concise description>
<optional body explaining why>
```

DO NOT auto-commit - wait for user approval and only commit if user says so.