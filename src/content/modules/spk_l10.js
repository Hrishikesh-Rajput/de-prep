export const note = `
# Windows in Spark

**In simple words:** Calculate over a group of rows while keeping every row.

## The ChaiKart example

Show each of Asha's orders with a running total.

## 1. Code

~~~python
from pyspark.sql import Window, functions as F

w = Window.partitionBy("cust_id").orderBy("order_id")
df.withColumn("running", F.sum("amount").over(w))
~~~

## 2. Useful functions

| Function | Gives |
|---|---|
| row_number | 1, 2, 3 with no ties |
| rank, dense_rank | ranking with ties |
| lag, lead | previous or next value |
| sum over | running total |

To keep the latest row per key, number rows newest first and keep number 1.

## 3. Cost

partitionBy causes a shuffle. A window without partitionBy moves everything to one task.

## 4. Going deeper: Memory within a window

All rows of one window partition go to one task. A window partitioned by a column where one value covers most rows behaves like a skewed join.

When only a total per group is needed, groupBy is cheaper because it can combine values before the shuffle. Use a window when the detail rows must survive.

## Common mistakes

- Leaving out partitionBy on large data.
- Confusing groupBy, which collapses rows, with a window.

## Interview tip

Deduplicate with row_number from memory.
`;

export const questions = [
  { id: 'spk-q46', topic: 'spk-l10', q: "A window function keeps?", options: ["Only one row per group", "No rows", "Every input row", "Only NULLs"], answer: 2, exp: "Correct answer: Every input row." },
  { id: 'spk-q47', topic: 'spk-l10', q: "Latest row per key uses?", options: ["collect", "row_number ordered newest first", "dropna", "union"], answer: 1, exp: "Correct answer: row_number ordered newest first." },
  { id: 'spk-q48', topic: 'spk-l10', q: "lag gives?", options: ["A previous row's value", "The largest value", "A new partition", "The schema"], answer: 0, exp: "Correct answer: A previous row's value." },
  { id: 'spk-q49', topic: 'spk-l10', q: "Window without partitionBy?", options: ["All rows go to one task", "Runs in parallel perfectly", "Fails to compile always", "Skips sorting"], answer: 0, exp: "Correct answer: All rows go to one task." },
  { id: 'spk-q50', topic: 'spk-l10', q: "rank and dense_rank differ in?", options: ["Column names", "Data types", "Partition count", "Gaps after ties"], answer: 3, exp: "Correct answer: Gaps after ties." },
];

export const flashcards = [
  { id: 'spk-f37', topic: 'spk-l10', front: "partitionBy?", back: "Groups for the window." },
  { id: 'spk-f38', topic: 'spk-l10', front: "orderBy?", back: "Order inside the group." },
  { id: 'spk-f39', topic: 'spk-l10', front: "Dedup?", back: "row_number = 1." },
  { id: 'spk-f40', topic: 'spk-l10', front: "lag?", back: "Previous value." },
];
