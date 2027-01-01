export const note = `
# Four common platforms

**In simple words:** They all run SQL on large data; they differ in how compute is managed and billed.

## The ChaiKart example

ChaiKart must pick one.

## 1. Overview

| Platform | Compute | Layout controls |
|---|---|---|
| Snowflake | virtual warehouses you size | clustering keys |
| BigQuery | serverless slots | partition and cluster |
| Redshift | provisioned nodes or serverless | distribution and sort keys |
| Microsoft Fabric Warehouse | capacity shared across Fabric | largely automatic, Delta files in OneLake |

## 2. Billing

Commonly by compute time or capacity; BigQuery also offers per byte scanned. Prices and features change, so check current documentation.

## 3. How to choose

- Your cloud and existing tools.
- Team skills.
- Workload shape: steady or bursty.
- Governance and sharing needs.

## 4. Try with your data

Load a sample, run your real queries, compare time and cost.

## 5. Lock-in

SQL dialects, procedures and security differ, so moving later takes work.

## Common mistakes

- Choosing from a benchmark unlike your workload.
- Quoting old prices.

## Interview tip

Compare two you know on compute and billing.
`;

export const questions = [
  { id: 'whs-q106', topic: 'whs-l22', q: "Which is serverless by default?", options: ["A laptop database", "BigQuery", "A spreadsheet", "Redshift provisioned"], answer: 1, exp: "Correct answer: BigQuery." },
  { id: 'whs-q107', topic: 'whs-l22', q: "Which uses distribution and sort keys?", options: ["Redshift", "BigQuery", "A CSV", "Git"], answer: 0, exp: "Correct answer: Redshift." },
  { id: 'whs-q108', topic: 'whs-l22', q: "Snowflake compute is called?", options: ["Slot pool", "Node key", "Lakehouse file", "Virtual warehouse"], answer: 3, exp: "Correct answer: Virtual warehouse." },
  { id: 'whs-q109', topic: 'whs-l22', q: "Best way to choose?", options: ["Pick the newest logo", "Ask one vendor only", "Choose by name", "Test your own queries"], answer: 3, exp: "Correct answer: Test your own queries." },
  { id: 'whs-q110', topic: 'whs-l22', q: "Fabric Warehouse stores data as?", options: ["Excel sheets", "JSON in email", "Delta files in OneLake", "Only in memory"], answer: 2, exp: "Correct answer: Delta files in OneLake." },
];

export const flashcards = [
  { id: 'whs-f85', topic: 'whs-l22', front: "Snowflake?", back: "Virtual warehouses." },
  { id: 'whs-f86', topic: 'whs-l22', front: "BigQuery?", back: "Serverless slots." },
  { id: 'whs-f87', topic: 'whs-l22', front: "Redshift?", back: "Distribution and sort keys." },
  { id: 'whs-f88', topic: 'whs-l22', front: "Fabric?", back: "Shared capacity on OneLake." },
];
