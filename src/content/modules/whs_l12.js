export const note = `
# Do the work once

**In simple words:** Save an answer that many people ask for.

## The ChaiKart example

Fifty people open "sales by day" each morning.

## 1. Three tools

| Tool | What is saved | Kept fresh by |
|---|---|---|
| result cache | the exact query's result | invalidated when data changes |
| materialized view | a precomputed query | the warehouse |
| summary table | a table you build | your pipeline |

## 2. Result cache

The same query text on unchanged data can be answered without running. Functions such as the current time usually prevent it.

## 3. Materialized view

~~~sql
CREATE MATERIALIZED VIEW daily_sales AS
SELECT day, SUM(amount) AS total FROM sales GROUP BY day;
~~~

Platforms limit what such a view may contain, and refreshing costs compute.

## 4. Summary table

Full control over logic and timing, and you own the freshness.

## 5. Decide

Use them when a costly result is read far more often than its data changes.

## Common mistakes

- A materialized view on a table that changes constantly and is rarely read.
- Forgetting that a summary table is stale.

## Interview tip

Compare who keeps each one up to date.
`;

export const questions = [
  { id: 'whs-q56', topic: 'whs-l12', q: "A result cache is used when?", options: ["Data changes every second", "The query is new", "The same query runs on unchanged data", "A user is added"], answer: 2, exp: "Correct answer: The same query runs on unchanged data." },
  { id: 'whs-q57', topic: 'whs-l12', q: "Who refreshes a materialized view?", options: ["The analyst by hand always", "The network", "The warehouse", "Nobody ever"], answer: 2, exp: "Correct answer: The warehouse." },
  { id: 'whs-q58', topic: 'whs-l12', q: "Who keeps a summary table fresh?", options: ["The browser", "Your pipeline", "The result cache", "The file system"], answer: 1, exp: "Correct answer: Your pipeline." },
  { id: 'whs-q59', topic: 'whs-l12', q: "Worth precomputing when?", options: ["Read often and changed rarely", "Read once a year and changed constantly", "Never queried", "Empty"], answer: 0, exp: "Correct answer: Read often and changed rarely." },
  { id: 'whs-q60', topic: 'whs-l12', q: "Which often stops result caching?", options: ["Selecting a column", "A date column", "A join", "Using the current time in the query"], answer: 3, exp: "Correct answer: Using the current time in the query." },
];

export const flashcards = [
  { id: 'whs-f45', topic: 'whs-l12', front: "Result cache?", back: "Reuse the same answer." },
  { id: 'whs-f46', topic: 'whs-l12', front: "Materialized view?", back: "Stored query kept by the system." },
  { id: 'whs-f47', topic: 'whs-l12', front: "Summary table?", back: "Stored by your pipeline." },
  { id: 'whs-f48', topic: 'whs-l12', front: "Trade-off?", back: "Refresh cost against read saving." },
];
