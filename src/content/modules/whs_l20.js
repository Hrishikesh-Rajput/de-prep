export const note = `
# Watch the warehouse

**In simple words:** The warehouse records every query; read that history.

## The ChaiKart example

Which tables are used, and which jobs are getting slower?

## 1. Sources

System views list queries, their duration, bytes, errors, user and cluster. Names differ: query history in Snowflake, INFORMATION_SCHEMA jobs views in BigQuery, system views in Redshift.

## 2. What to watch

| Signal | Means |
|---|---|
| run time trend | growth or a worse plan |
| queue time | not enough compute |
| spill | memory pressure |
| failures | broken jobs or permissions |
| unused tables | candidates for removal |

## 3. Alerts

Alert on failed or late loads, sudden spend and long-running queries.

## 4. Tag queries

A job name in a tag or label lets you group cost and errors by pipeline.

## 5. Review

A short weekly review of the top costly and slow queries prevents most surprises.

## Common mistakes

- Collecting everything and reading nothing.
- Removing a table that is read only at year end.

## Interview tip

Name three metrics and what you would do for each.
`;

export const questions = [
  { id: 'whs-q96', topic: 'whs-l20', q: "Where is past query information?", options: ["System views or query history", "The CSV header", "The dashboard colour", "Git only"], answer: 0, exp: "Correct answer: System views or query history." },
  { id: 'whs-q97', topic: 'whs-l20', q: "Rising queue time means?", options: ["Not enough compute", "Bad file names", "Too few columns", "A lost backup"], answer: 0, exp: "Correct answer: Not enough compute." },
  { id: 'whs-q98', topic: 'whs-l20', q: "Query tags help to?", options: ["Encrypt data", "Change results", "Remove joins", "Group cost by pipeline"], answer: 3, exp: "Correct answer: Group cost by pipeline." },
  { id: 'whs-q99', topic: 'whs-l20', q: "Before removing an unused table?", options: ["Delete at once", "Rename at random", "Check seasonal use and owners", "Ignore lineage"], answer: 2, exp: "Correct answer: Check seasonal use and owners." },
  { id: 'whs-q100', topic: 'whs-l20', q: "Which deserves an alert?", options: ["A successful query", "A late load", "A new comment", "A viewed chart"], answer: 1, exp: "Correct answer: A late load." },
];

export const flashcards = [
  { id: 'whs-f77', topic: 'whs-l20', front: "History?", back: "System views." },
  { id: 'whs-f78', topic: 'whs-l20', front: "Queue time?", back: "Waiting for compute." },
  { id: 'whs-f79', topic: 'whs-l20', front: "Tag?", back: "Label a query." },
  { id: 'whs-f80', topic: 'whs-l20', front: "Unused?", back: "Check before removing." },
];
