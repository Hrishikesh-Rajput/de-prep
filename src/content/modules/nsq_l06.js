export const note = `
# Start from the access pattern

**In simple words:** Ask how data is written and read, then pick.

## The ChaiKart example

Orders, carts, product pages and recommendations.

## 1. Guide

| Need | Usual fit |
|---|---|
| transactions and joins | relational |
| lookup by key, caching | key-value |
| whole flexible objects | document |
| huge write volume by key | wide-column |
| many hop relationships | graph |
| analytics over history | warehouse or lake |

## 2. Questions

Consistency needed, size and growth, query shapes, latency, team skills and cost.

## 3. Default

A relational database handles much more than people expect. Add another store for a clear reason.

## 4. Several stores

Each extra store needs syncing, backup and monitoring. Keep one system of record.

## In more depth

**Read and write shapes.** A system with many writes and few reads is designed differently from the reverse. Estimate both.

**Transactions.** Ask which changes must succeed together. If money and stock must agree, keep them in one database that can guarantee it.

**Migration cost.** Moving stores later is possible but expensive, so keep data access in one layer of the code rather than scattered.

## Common mistakes

- Choosing by popularity.
- Using a cache as the only copy.

## Interview tip

State the queries before the product.
`;

export const questions = [
  { id: 'nsq-q26', topic: 'nsq-l06', q: "Bank style transactions suit?", options: ["Key-value cache", "Relational", "Graph only", "A CSV"], answer: 1, exp: "Transactions and constraints keep money and stock consistent." },
  { id: 'nsq-q27', topic: 'nsq-l06', q: "Shopping cart lookup suits?", options: ["Key-value", "Warehouse", "Wide report table", "Spreadsheet"], answer: 0, exp: "A cart is fetched and updated by one key." },
  { id: 'nsq-q28', topic: 'nsq-l06', q: "Before choosing, list?", options: ["The logos", "The vendor names", "The fonts", "The queries"], answer: 3, exp: "The store is chosen to serve those queries." },
  { id: 'nsq-q29', topic: 'nsq-l06', q: "Each extra database adds?", options: ["Free speed", "No risk", "Automatic sync", "Operating work"], answer: 3, exp: "It needs syncing, backup and monitoring." },
  { id: 'nsq-q30', topic: 'nsq-l06', q: "System of record means?", options: ["A log of logins", "A dashboard", "The authoritative copy", "A test table"], answer: 2, exp: "When copies disagree, this one is right." },
];

export const flashcards = [
  { id: 'nsq-f21', topic: 'nsq-l06', front: "Polyglot?", back: "Several stores." },
  { id: 'nsq-f22', topic: 'nsq-l06', front: "Default?", back: "Relational." },
  { id: 'nsq-f23', topic: 'nsq-l06', front: "Record?", back: "One source of truth." },
  { id: 'nsq-f24', topic: 'nsq-l06', front: "First?", back: "Access patterns." },
];
