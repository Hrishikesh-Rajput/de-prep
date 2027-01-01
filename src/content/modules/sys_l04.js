export const note = `
# Your capstone

**In simple words:** Build one small pipeline completely, then explain every choice.

## The brief

From ChaiKart orders to a daily sales report.

## 1. Build in this order

1. Make sample data: customers, products, orders as CSV.
2. Ingest into a raw folder by date with Python.
3. Clean and deduplicate with PySpark or SQL; send bad rows aside.
4. Model a star schema.
5. Transform with dbt and add tests.
6. Schedule with Airflow.
7. Package with Docker, test in CI.
8. Serve one chart and write a README.

## 2. Done means

- A rerun changes nothing.
- A bad row does not stop the run.
- A backfill of a past date works.
- Someone else can run it from the README.

## 3. Then break it

Delete a file, send duplicates, change a column. Record what happened.

## 4. Going deeper: Presenting the work

Draw one diagram, list the assumptions and show one number you measured, such as run time for a month of data.

Interviewers often ask what you would change at a hundred times the volume. Answer by naming the first part that would fail and why, then the change. That shows more understanding than replacing every tool.

## 5. In more depth: Making it convincing

Keep a short design record: the goal, the choices, what was rejected and why. It shows reasoning that code alone cannot.

Include evidence: test output, a screenshot of a successful and a failed run, and a measured run time with the data size used. State limits honestly, such as "tested with 1 million generated rows on one laptop".

Use generated data, never real personal data, and check that no password or key is in the repository or its history.

Finish a narrow version before widening it. A complete pipeline with one source and one report is worth more than five half-built parts.

Be ready to answer what broke while building it. A specific bug and how you found it is the most convincing part of any project story.

## Common mistakes

- Starting with every tool at once.
- No README.

## Interview tip

Tell it as: problem, design, one failure, what you changed.
`;

export const questions = [
  { id: 'sys-q16', topic: 'sys-l04', q: "First thing to build?", options: ["A small working path from data to result", "All tools at once", "A Kubernetes cluster", "A logo"], answer: 0, exp: "Correct answer: A small working path from data to result." },
  { id: 'sys-q17', topic: 'sys-l04', q: "Running it twice should?", options: ["Give the same result", "Double the sales", "Fail always", "Delete raw data"], answer: 0, exp: "Correct answer: Give the same result." },
  { id: 'sys-q18', topic: 'sys-l04', q: "A bad row should?", options: ["Stop everything silently", "Be loaded as is", "Delete the source", "Be set aside with a reason"], answer: 3, exp: "Correct answer: Be set aside with a reason." },
  { id: 'sys-q19', topic: 'sys-l04', q: "What makes it usable by others?", options: ["A long file name", "Private notes", "A clear README", "Manual steps in your head"], answer: 2, exp: "Correct answer: A clear README." },
  { id: 'sys-q20', topic: 'sys-l04', q: "Why break it on purpose?", options: ["To waste time", "To learn and prove failure handling", "To avoid testing", "To hide bugs"], answer: 1, exp: "Correct answer: To learn and prove failure handling." },
];

export const flashcards = [
  { id: 'sys-f13', topic: 'sys-l04', front: "Done test 1?", back: "Rerun safe." },
  { id: 'sys-f14', topic: 'sys-l04', front: "Done test 2?", back: "Bad rows quarantined." },
  { id: 'sys-f15', topic: 'sys-l04', front: "Done test 3?", back: "Backfill works." },
  { id: 'sys-f16', topic: 'sys-l04', front: "Deliverable?", back: "Code, tests, README." },
];
