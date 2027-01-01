export const note = `
# Storage and compute, apart

**In simple words:** The data sits in one place, and you switch on computing power only when you need it.

## The ChaiKart example

The nightly load and Kabir's morning dashboard read the same sales table, on separate compute.

## 1. The layers

| Layer | Does |
|---|---|
| storage | keeps tables as compressed files |
| compute | clusters that run queries |
| services | catalog, security, optimizer, transactions |

## 2. Why separate them

You can add compute without moving data, give each team its own compute, and pay for storage while compute is off. A traditional server ties the two together.

## 3. Names differ

Snowflake calls a compute cluster a **virtual warehouse**. BigQuery hides clusters and assigns **slots**. Redshift and Fabric have their own forms.

## 4. The price of separation

Compute reads data over a network, so warehouses keep a local cache. The first query after a pause may be slower than the next one.

## 5. What it is not for

A warehouse is built for large reads and batch changes. It is a poor store for an app that updates one order at a time.

## Common mistakes

- Using the warehouse as the application database.
- Sharing one compute cluster between loads and dashboards, then blaming the data.

## Interview tip

Say what separation lets you do that a single server cannot.
`;

export const questions = [
  { id: 'whs-q1', topic: 'whs-l01', q: "What does separating storage and compute allow?", options: ["Scaling compute without moving data", "Running without any storage", "Removing all costs", "Skipping security"], answer: 0, exp: "Correct answer: Scaling compute without moving data." },
  { id: 'whs-q2', topic: 'whs-l01', q: "A Snowflake virtual warehouse is?", options: ["A storage bucket", "A database schema", "A backup", "A compute cluster"], answer: 3, exp: "Correct answer: A compute cluster." },
  { id: 'whs-q3', topic: 'whs-l01', q: "Why might the first query after a pause be slower?", options: ["The data was deleted", "The SQL changes", "The local cache is cold", "Storage is offline"], answer: 2, exp: "Correct answer: The local cache is cold." },
  { id: 'whs-q4', topic: 'whs-l01', q: "A warehouse is a poor choice for?", options: ["Large reports", "Updating single orders from an app", "Monthly aggregation", "Batch loads"], answer: 1, exp: "Correct answer: Updating single orders from an app." },
  { id: 'whs-q5', topic: 'whs-l01', q: "Which layer holds the catalog and optimizer?", options: ["Storage files", "Services", "The network cable", "The dashboard"], answer: 1, exp: "Correct answer: Services." },
];

export const flashcards = [
  { id: 'whs-f1', topic: 'whs-l01', front: "Storage layer?", back: "Compressed table files." },
  { id: 'whs-f2', topic: 'whs-l01', front: "Compute?", back: "Clusters that run queries." },
  { id: 'whs-f3', topic: 'whs-l01', front: "Virtual warehouse?", back: "Snowflake compute." },
  { id: 'whs-f4', topic: 'whs-l01', front: "Cold cache?", back: "Slower first read." },
];
