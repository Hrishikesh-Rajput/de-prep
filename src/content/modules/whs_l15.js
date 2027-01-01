export const note = `
# Many users at once

**In simple words:** Decide who gets compute, how much, and who waits.

## The ChaiKart example

Month end: finance, dashboards and a heavy data science query arrive together.

## 1. The problem

Compute has limits. Extra queries queue, and one huge query can starve many small ones.

## 2. Tools

| Tool | Effect |
|---|---|
| separate clusters | workloads do not compete |
| multi-cluster scaling | more clusters when queries queue |
| queues and priorities | important work first |
| timeouts and limits | runaway queries are stopped |

## 3. Scale up or out

A **bigger** cluster helps a single heavy query. **More** clusters help many concurrent queries.

## 4. Separate by purpose

Loading, transformation, dashboards and exploration usually deserve their own settings and cost tracking.

## 5. Consistency while loading

Warehouses give each query a consistent snapshot, so a running load does not show half its rows.

## Common mistakes

- Making one cluster huge to fix queueing.
- No query timeout.

## Interview tip

Separate "one query is slow" from "many are waiting".
`;

export const questions = [
  { id: 'whs-q71', topic: 'whs-l15', q: "Many small queries are queuing. Best?", options: ["Only a bigger single node", "Delete dashboards", "Add columns", "More clusters or separate compute"], answer: 3, exp: "Correct answer: More clusters or separate compute." },
  { id: 'whs-q72', topic: 'whs-l15', q: "One huge query is slow. Best?", options: ["More user accounts", "Shorter names", "A bigger cluster or a better query", "A second dashboard"], answer: 2, exp: "Correct answer: A bigger cluster or a better query." },
  { id: 'whs-q73', topic: 'whs-l15', q: "A query timeout protects against?", options: ["Bad passwords", "Lost files", "Runaway queries", "Schema changes"], answer: 2, exp: "Correct answer: Runaway queries." },
  { id: 'whs-q74', topic: 'whs-l15', q: "Why separate loading from BI compute?", options: ["It removes storage", "They do not compete", "It stops billing", "It encrypts data"], answer: 1, exp: "Correct answer: They do not compete." },
  { id: 'whs-q75', topic: 'whs-l15', q: "During a load a reader sees?", options: ["A consistent snapshot", "Half-written rows always", "Nothing ever", "Random data"], answer: 0, exp: "Correct answer: A consistent snapshot." },
];

export const flashcards = [
  { id: 'whs-f57', topic: 'whs-l15', front: "Scale up?", back: "Bigger, for heavy queries." },
  { id: 'whs-f58', topic: 'whs-l15', front: "Scale out?", back: "More, for concurrency." },
  { id: 'whs-f59', topic: 'whs-l15', front: "Queue?", back: "Waiting queries." },
  { id: 'whs-f60', topic: 'whs-l15', front: "Isolation?", back: "Separate compute per workload." },
];
