export const note = `
# CI/CD

**In simple words:** Every change is tested automatically, and released by a repeatable process.

## The ChaiKart example

A change to daily sales goes from a branch to production.

## 1. The stages

| Stage | Does |
|---|---|
| CI | on each push: lint, test, build |
| Delivery | deploy to test, ready for release |
| Deployment | release to production automatically |

## 2. A small workflow (GitHub Actions)

~~~text
on: pull_request
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r requirements.txt
      - run: pytest
~~~

## 3. For data

Test against sample data, migrate schemas in versioned scripts, and plan a rollback.

## 4. Going deeper: Promote one artifact

Build once, then deploy the same image or package to test and production with different configuration. Rebuilding for production may produce something never tested.

Code can be rolled back quickly; data often cannot. For changes that rewrite tables, keep the old version or a snapshot until the new output has been checked.

## Common mistakes

- Manual edits in production.
- A pipeline that ignores failing tests.

## Interview tip

Describe the path from commit to production.
`;

export const questions = [
  { id: 'ops-q11', topic: 'ops-l03', q: "CI runs?", options: ["Checks on every change", "Once a year", "Only after production breaks", "Only by hand"], answer: 0, exp: "Correct answer: Checks on every change." },
  { id: 'ops-q12', topic: 'ops-l03', q: "A failing test in CI should?", options: ["Be ignored", "Deploy anyway", "Delete the branch", "Block the merge"], answer: 3, exp: "Correct answer: Block the merge." },
  { id: 'ops-q13', topic: 'ops-l03', q: "Continuous deployment means?", options: ["No tests", "Manual copying", "Only nightly backups", "Passing changes go to production automatically"], answer: 3, exp: "Correct answer: Passing changes go to production automatically." },
  { id: 'ops-q14', topic: 'ops-l03', q: "Schema changes should be?", options: ["Typed live in production", "Emailed", "Versioned scripts", "Undocumented"], answer: 2, exp: "Correct answer: Versioned scripts." },
  { id: 'ops-q15', topic: 'ops-l03', q: "Why have a rollback plan?", options: ["To slow releases", "To recover from a bad release", "To avoid Git", "To remove logs"], answer: 1, exp: "Correct answer: To recover from a bad release." },
];

export const flashcards = [
  { id: 'ops-f9', topic: 'ops-l03', front: "CI?", back: "Automatic build and test." },
  { id: 'ops-f10', topic: 'ops-l03', front: "CD?", back: "Automated release." },
  { id: 'ops-f11', topic: 'ops-l03', front: "Gate?", back: "A check that must pass." },
  { id: 'ops-f12', topic: 'ops-l03', front: "Rollback?", back: "Return to the last good version." },
];
