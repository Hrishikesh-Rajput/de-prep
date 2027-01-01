export const note = `
# Git

**In simple words:** Keep every version of your code, and change it on a branch before merging.

## The ChaiKart example

Someone changed the tax rule and yesterday's report no longer matches.

## 1. The daily loop

~~~text
git switch -c fix-tax
git add load.py
git commit -m "Fix tax rounding"
git push -u origin fix-tax
~~~

Then open a pull request for review.

## 2. Useful commands

| Command | Does |
|---|---|
| git log | history |
| git diff | what changed |
| git revert | new commit that undoes one |
| git pull | fetch and integrate |

## 3. What not to commit

Passwords, data files, virtual environments. Use .gitignore. A committed secret must be changed, not just deleted.

## 4. Going deeper: Small changes

Small pull requests are reviewed carefully; very large ones are approved without being read. Write commit messages that say why, since the difference already shows what.

A merge conflict means two changes touched the same lines; read both intentions before choosing. Tags mark released versions so production can always be matched to code.

## Common mistakes

- Committing straight to main.
- Rewriting shared history.

## Interview tip

Explain revert versus reset on a shared branch.
`;

export const questions = [
  { id: 'ops-q1', topic: 'ops-l01', q: "Why use a branch?", options: ["Change safely before merging", "Delete history", "Speed up SQL", "Store data"], answer: 0, exp: "Correct answer: Change safely before merging." },
  { id: 'ops-q2', topic: 'ops-l01', q: "Safest undo on a shared branch?", options: ["git reset --hard and force push", "Delete the repo", "Rename files", "git revert"], answer: 3, exp: "Correct answer: git revert." },
  { id: 'ops-q3', topic: 'ops-l01', q: "A secret was committed. Do what?", options: ["Only delete the line", "Ignore it", "Change the secret", "Rename the branch"], answer: 2, exp: "Correct answer: Change the secret." },
  { id: 'ops-q4', topic: 'ops-l01', q: "A pull request is for?", options: ["Downloading data", "Review before merging", "Starting a cluster", "Creating users"], answer: 1, exp: "Correct answer: Review before merging." },
  { id: 'ops-q5', topic: 'ops-l01', q: ".gitignore does?", options: ["Deletes history", "Keeps listed files untracked", "Encrypts code", "Runs tests"], answer: 1, exp: "Correct answer: Keeps listed files untracked." },
];

export const flashcards = [
  { id: 'ops-f1', topic: 'ops-l01', front: "commit?", back: "A saved snapshot." },
  { id: 'ops-f2', topic: 'ops-l01', front: "branch?", back: "A separate line of work." },
  { id: 'ops-f3', topic: 'ops-l01', front: "revert?", back: "Undo with a new commit." },
  { id: 'ops-f4', topic: 'ops-l01', front: "Never commit?", back: "Secrets and data." },
];
