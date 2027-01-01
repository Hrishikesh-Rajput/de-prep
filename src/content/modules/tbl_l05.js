export const note = `
# Clustering the data

**In simple words:** Keep similar values in the same files so queries can skip the rest.

## The ChaiKart example

Reports often ask for one city.

## 1. Data skipping

The table records minimum and maximum values per file. If Pune is outside a file's range, the file is not read. This works only when similar values sit together.

## 2. Options in Delta

| Option | Use |
|---|---|
| partitioning | low-cardinality columns such as date |
| ZORDER BY | sorts related values during OPTIMIZE |
| liquid clustering (CLUSTER BY) | newer; keys can be changed later |

Liquid clustering replaces partitioning and ZORDER on a table that uses it.

## 3. Choosing keys

Pick the columns most used in filters and joins, and only a few.

## 4. Going deeper: Measuring the benefit

Compare files read and bytes scanned before and after, using real queries. Clustering that is never measured may cost more in rewriting than it saves in reading.

Statistics are collected for a limited set of columns by default in Delta, so a filter column placed far to the right in a wide table may need configuration to allow skipping.

## 5. In more depth: What clustering can and cannot do

Skipping works best for selective filters on clustered columns. A query that needs every city reads everything however the data is arranged.

Clustering on two columns is a compromise: the first benefits most. Adding a fourth or fifth key spreads the benefit so thinly that none works well.

High-cardinality columns, such as customer id, suit clustering but not partitioning, because partitioning would create a folder for every value.

New data arrives unsorted, so the layout decays. Incremental clustering rewrites mainly the new files rather than the whole table, which keeps the upkeep cost in line with how much data changed.

For ChaiKart, date as the partition and city as the cluster key matches "sales in Pune last week", the question asked most often.

## In more depth

**Why not just list the folder.** A script that lists every file and compares names gets slower as files pile up, and you must store what was done and handle crashes yourself. Auto Loader keeps that state for you.

**One checkpoint per stream.** Sharing a checkpoint between two streams corrupts progress. Keep it in durable storage and treat it as part of the table it feeds.

**Bad files.** A half written or broken file can stop a stream or leave nulls. Have producers write elsewhere and move the finished file, and watch the rescued column so surprises are noticed.

## Common mistakes

- Partitioning by a high-cardinality column such as order_id.
- Clustering on columns nobody filters.

## Interview tip

Explain data skipping with minimum and maximum values.
`;

export const questions = [
  { id: 'tbl-q21', topic: 'tbl-l05', q: "Data skipping uses?", options: ["Random sampling", "Per-file minimum and maximum values", "User names", "File colours"], answer: 1, exp: "Correct answer: Per-file minimum and maximum values." },
  { id: 'tbl-q22', topic: 'tbl-l05', q: "Good partition column?", options: ["Date", "Order id", "Phone number", "A unique hash"], answer: 0, exp: "Correct answer: Date." },
  { id: 'tbl-q23', topic: 'tbl-l05', q: "ZORDER BY runs as part of?", options: ["DROP", "RESTORE", "DESCRIBE", "OPTIMIZE"], answer: 3, exp: "Correct answer: OPTIMIZE." },
  { id: 'tbl-q24', topic: 'tbl-l05', q: "One advantage of liquid clustering?", options: ["It needs no storage", "It removes the log", "Keys can be changed later", "It forbids updates"], answer: 2, exp: "Correct answer: Keys can be changed later." },
  { id: 'tbl-q25', topic: 'tbl-l05', q: "Which columns should be clustering keys?", options: ["Those never read", "All columns", "Those often filtered", "Only descriptions"], answer: 2, exp: "Correct answer: Those often filtered." },
];

export const flashcards = [
  { id: 'tbl-f17', topic: 'tbl-l05', front: "Data skipping?", back: "Avoid files by statistics." },
  { id: 'tbl-f18', topic: 'tbl-l05', front: "Partitioning fit?", back: "Low cardinality." },
  { id: 'tbl-f19', topic: 'tbl-l05', front: "ZORDER?", back: "Co-locate values." },
  { id: 'tbl-f20', topic: 'tbl-l05', front: "CLUSTER BY?", back: "Liquid clustering." },
];
