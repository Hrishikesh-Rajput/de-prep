export const note = `
# Many nodes, one query

**In simple words:** Split the table across machines, let each work on its slice, then combine.

## The ChaiKart example

Sales are spread over three nodes by customer.

## 1. Distribution styles

| Style | Rows go | Use for |
|---|---|---|
| by key (hash) | same key to same node | large tables joined on that key |
| even (round robin) | in turn | staging, no clear key |
| copy (replicate, ALL) | full copy on every node | small dimensions |

These names follow Redshift and Synapse. Snowflake and BigQuery manage placement themselves.

## 2. Moving data

If two tables to be joined are not distributed on the join key, rows must be sent across the network, called **shuffle** or data movement. It is often the largest cost.

## 3. Choosing a key

Pick a column with many distinct values, spread evenly and used in joins. A column where one value dominates overloads one node.

## 4. Combining

Each node computes partial totals and one step adds them. Sums and counts combine easily; exact distinct counts need more movement.

## Common mistakes

- Distributing by date, so today's data lands on one node.
- Replicating a large table.

## Interview tip

Explain how a matching distribution key avoids movement.
`;

export const questions = [
  { id: 'whs-q11', topic: 'whs-l03', q: "MPP means?", options: ["Work is split across many nodes", "One very fast processor", "A backup method", "A file format"], answer: 0, exp: "Correct answer: Work is split across many nodes." },
  { id: 'whs-q12', topic: 'whs-l03', q: "Best style for a small dimension?", options: ["Hash on a random column", "Round robin only", "Do not store it", "Copy to every node"], answer: 3, exp: "Correct answer: Copy to every node." },
  { id: 'whs-q13', topic: 'whs-l03', q: "Data movement happens when?", options: ["A column is selected", "A user logs in", "Data is compressed", "Join keys are on different nodes"], answer: 3, exp: "Correct answer: Join keys are on different nodes." },
  { id: 'whs-q14', topic: 'whs-l03', q: "A poor distribution key?", options: ["A unique customer id", "An even spread", "One where a single value dominates", "A common join key"], answer: 2, exp: "Correct answer: One where a single value dominates." },
  { id: 'whs-q15', topic: 'whs-l03', q: "Which combines easily across nodes?", options: ["Exact median", "SUM", "Exact distinct count", "Ranking over everything"], answer: 1, exp: "Correct answer: SUM." },
];

export const flashcards = [
  { id: 'whs-f9', topic: 'whs-l03', front: "Distribution key?", back: "Decides the node." },
  { id: 'whs-f10', topic: 'whs-l03', front: "Shuffle?", back: "Rows moved between nodes." },
  { id: 'whs-f11', topic: 'whs-l03', front: "Replicated table?", back: "Copy on each node." },
  { id: 'whs-f12', topic: 'whs-l03', front: "Skew?", back: "Uneven node load." },
];
