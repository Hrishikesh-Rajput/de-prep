export const note = `
# From SQL text to rows

**In simple words:** The warehouse reads your query, decides a plan, runs it in steps and returns the result.

## The ChaiKart example

"Sales by city last month."

## 1. Stages

| Stage | Happens |
|---|---|
| parse | syntax is checked |
| bind | tables, columns and permissions are checked |
| optimize | a plan is chosen from statistics |
| queue | waits if compute is busy |
| execute | scans, joins, aggregates |
| return | result is sent and may be cached |

## 2. The plan

Filters are pushed to the scan, unused columns dropped and join order chosen. You state **what**; the engine decides **how**.

## 3. Reading a profile

Every warehouse shows a plan or query profile: time per step, rows, bytes, spilling and data movement. Look for the largest step first.

## 4. Logical order of clauses

FROM and JOIN, then WHERE, GROUP BY, HAVING, window functions, SELECT, ORDER BY, LIMIT. That is why a column alias from SELECT often cannot be used in WHERE.

## 5. Queue time is not run time

A query can be slow only because it waited. The cure is more or separate compute, not a rewrite.

## Common mistakes

- Tuning SQL when the query was queued.
- Believing LIMIT always reduces the data scanned.

## Interview tip

Walk one query through the stages.
`;

export const questions = [
  { id: 'whs-q21', topic: 'whs-l05', q: "Which stage checks permissions?", options: ["Returning results", "Binding", "Queueing", "Compression"], answer: 1, exp: "Correct answer: Binding." },
  { id: 'whs-q22', topic: 'whs-l05', q: "Who chooses the join order?", options: ["The optimizer", "The dashboard", "The network", "The user always"], answer: 0, exp: "Correct answer: The optimizer." },
  { id: 'whs-q23', topic: 'whs-l05', q: "Which clause runs first logically?", options: ["SELECT", "ORDER BY", "LIMIT", "FROM"], answer: 3, exp: "Correct answer: FROM." },
  { id: 'whs-q24', topic: 'whs-l05', q: "A query waited 90 seconds and ran 2. Fix?", options: ["Rewrite the SELECT", "Add more columns", "More or separate compute", "Delete history"], answer: 2, exp: "Correct answer: More or separate compute." },
  { id: 'whs-q25', topic: 'whs-l05', q: "Does LIMIT 10 always cut the data scanned?", options: ["Yes", "Only on Mondays", "No", "Only for text"], answer: 2, exp: "Correct answer: No." },
];

export const flashcards = [
  { id: 'whs-f17', topic: 'whs-l05', front: "Parse?", back: "Syntax check." },
  { id: 'whs-f18', topic: 'whs-l05', front: "Optimize?", back: "Choose a plan." },
  { id: 'whs-f19', topic: 'whs-l05', front: "Queue?", back: "Waiting for compute." },
  { id: 'whs-f20', topic: 'whs-l05', front: "Profile?", back: "Where time went." },
];
