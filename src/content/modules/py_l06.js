export const note = `
# Environments and packages

**In simple words:** Give each project its own libraries and write down the exact versions.

## The ChaiKart example

The load works on your laptop and fails on the server because the server has an older library.

## 1. Virtual environment

~~~text
python -m venv .venv
.venv/Scripts/activate      (Windows)
source .venv/bin/activate   (Linux, macOS)
pip install requests
~~~

## 2. Record versions

**pyproject.toml** describes the project and its dependencies. A lock file or a pinned requirements file records exact versions.

## 3. Project layout

~~~text
chaikart/
  pyproject.toml
  src/chaikart/load.py
  tests/test_load.py
~~~

A package can be built into a **wheel** and installed on a server or cluster.

## 4. Why versions matter

Libraries change. Version numbers often follow major.minor.patch; a new major version may break your code.

## 5. Direct and indirect dependencies

Your project needs a few libraries, and those need others. A lock file records all of them, so a rebuild next month is the same.

## 6. Modern tools

pip with venv is built in. Tools such as uv and Poetry manage environments and lock files together. Whatever you pick, the whole team should use it.

## 7. Going deeper: Reproducible is more than packages

The Python version and system libraries matter too. State the required version in pyproject.toml and use the same one on laptops, CI and servers.

Update dependencies on purpose, a few at a time, with tests running. Old pinned versions keep builds stable but can keep known security flaws, so review them regularly.

## Common mistakes

- Installing everything globally.
- Committing the virtual environment to Git.

## Interview tip

"How do you make a job reproducible?" Environment, pinned versions, build once.
`;

export const questions = [
  { id: 'py-q26', topic: 'py-l06', q: "A virtual environment provides?", options: ["A new operating system", "Isolated libraries for one project", "More memory", "A database"], answer: 1, exp: "Correct answer: Isolated libraries for one project." },
  { id: 'py-q27', topic: 'py-l06', q: "Why pin versions?", options: ["So every machine runs the same code", "To make files smaller", "To avoid tests", "To hide secrets"], answer: 0, exp: "Correct answer: So every machine runs the same code." },
  { id: 'py-q28', topic: 'py-l06', q: "Which file describes a Python project?", options: ["README.png", "index.html", "data.csv", "pyproject.toml"], answer: 3, exp: "Correct answer: pyproject.toml." },
  { id: 'py-q29', topic: 'py-l06', q: "A wheel is?", options: ["A scheduler", "A log level", "A join type", "A built package ready to install"], answer: 3, exp: "Correct answer: A built package ready to install." },
  { id: 'py-q30', topic: 'py-l06', q: "Should .venv be committed to Git?", options: ["Yes, always", "Only on Fridays", "No, record dependencies instead", "Only on Linux"], answer: 2, exp: "Correct answer: No, record dependencies instead." },
];

export const flashcards = [
  { id: 'py-f21', topic: 'py-l06', front: "venv?", back: "Per-project library folder." },
  { id: 'py-f22', topic: 'py-l06', front: "pyproject.toml?", back: "Project metadata and dependencies." },
  { id: 'py-f23', topic: 'py-l06', front: "Lock file?", back: "Exact versions." },
  { id: 'py-f24', topic: 'py-l06', front: "Wheel?", back: "Installable build." },
];
