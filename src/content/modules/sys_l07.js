export const note = `
# Where data rests

**In simple words:** Pick storage by how it is read.

## The ChaiKart example

Live orders, five years of history and fast carts.

## 1. Options

| Store | Reads it serves |
|---|---|
| relational database | single records with transactions |
| object storage with tables | large, cheap history |
| warehouse | analytics with SQL |
| key-value | very fast lookups |
| search index | text and similarity |

## 2. Tiers

Hot data in fast stores, cold data in cheap ones, moved by rules.

## 3. One truth

Each fact has one owning store; others are copies that can be rebuilt.

## 4. Format

Columnar files with a table format for analytics.

## 5. Decide with numbers

Size, growth, query rate, latency needed and cost.

## In more depth

**Access decides layout.** If most queries filter by date, partition by date. If they look up one customer, a database with an index serves better than a lake scan.

**Lifecycle rules** move old files to cooler tiers and delete what law or policy says to delete. Cold tiers are cheap to keep and costly or slow to read.

**Backups** are separate from copies used for serving.

## Common mistakes

- Keeping all history in the transaction database.
- Copies with no way to rebuild.

## Interview tip

Name the reader for each store.
`;

export const questions = [
  { id: 'sys-q31', topic: 'sys-l07', q: "Cheap large history suits?", options: ["A cache", "Object storage", "A transaction log only", "Memory"], answer: 1, exp: "It is cheap per terabyte and holds any format." },
  { id: 'sys-q32', topic: 'sys-l07', q: "Analytical SQL suits?", options: ["A warehouse or lakehouse", "A cart cache", "A DNS server", "A queue"], answer: 0, exp: "Both are built to scan and aggregate large tables." },
  { id: 'sys-q33', topic: 'sys-l07', q: "Copies should be?", options: ["Rebuildable from the owner", "Edited separately", "Permanent truths", "Untracked"], answer: 0, exp: "If a copy is wrong or lost, reload it from the owner." },
  { id: 'sys-q34', topic: 'sys-l07', q: "Keeping all history in the app database?", options: ["Speeds it", "Is free", "Is required", "Slows the application"], answer: 3, exp: "Large scans and growth compete with live transactions." },
  { id: 'sys-q35', topic: 'sys-l07', q: "Hot data means?", options: ["Overheated disks", "Encrypted", "Used often and recently", "Deleted"], answer: 2, exp: "Hot data is read often, so it sits in faster storage." },
];

export const flashcards = [
  { id: 'sys-f25', topic: 'sys-l07', front: "Hot?", back: "Frequent." },
  { id: 'sys-f26', topic: 'sys-l07', front: "Cold?", back: "Rare." },
  { id: 'sys-f27', topic: 'sys-l07', front: "Owner?", back: "System of record." },
  { id: 'sys-f28', topic: 'sys-l07', front: "Columnar?", back: "Analytics files." },
];
