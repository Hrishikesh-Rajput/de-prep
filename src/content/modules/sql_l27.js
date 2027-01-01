export const note = `
# Data warehouse architecture

**In simple words:** The shop till records sales quickly. The warehouse is the **back office** where years of sales are studied.

## The ChaiKart example

Raw orders land in **bronze** with duplicates and messy city names, **silver** holds one clean row per order, and **gold** holds sales by city for the owner.

## 1. OLTP and OLAP

| | OLTP | OLAP |
|---|---|---|
| Work | many small reads and writes | few large scans |
| Design | normalized | star schema |
| Storage | rows | columns |

## 2. Layers

{{diagram:dwh-flow}}

## 3. Inmon and Kimball

| | Inmon | Kimball |
|---|---|---|
| Start with | a normalized enterprise warehouse | dimensional marts |
| Glue | central model | conformed dimensions |

Many real platforms mix both.

## 4. ETL and ELT

ETL transforms before loading. **ELT** loads raw data first and transforms inside the warehouse or lakehouse, using its compute.

## 5. Medallion

{{diagram:dwh-medallion}}

## 6. MPP engines

**In simple words:** Many workers each take a slice of the data.

A Synapse dedicated SQL pool spreads each table across 60 distributions.

~~~sql
CREATE TABLE fact_sales (sale_id BIGINT, customer_key INT, amount DECIMAL(12,2))
WITH (DISTRIBUTION = HASH(customer_key), CLUSTERED COLUMNSTORE INDEX);
~~~

{{diagram:dwh-mpp}}

## 7. Storage and compute

Modern cloud warehouses separate them, so compute can be scaled or paused without moving data.

## 8. Going deeper: Rebuildability

Each layer should be rebuildable from the one below with code in Git. Then a wrong rule is fixed by changing the code and running again, not by editing rows.

Agree what each layer promises: raw keeps everything as received, the cleaned layer promises types and unique keys, and the reporting layer promises business meanings. Readers should use the highest layer that answers their question.

## Common mistakes

- Reporting directly on the live database.
- No raw layer to reload from.
- A skewed distribution key.
- Business rules copied into every dashboard.

## Interview tip

Draw the layers left to right and say what each guarantees.

## Recap in simple words

1. **OLTP** records, **OLAP** analyses.
2. **Layers** give each step one job.
3. **ELT** uses warehouse compute.
4. **MPP** spreads data.
5. Define metrics **once**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Company reporting** | One trusted source of numbers. |
| **Audits** | Raw data proves where figures came from. |
| **Cost control** | Pause compute when idle. |

**Real scenario:** Two ChaiKart dashboards showed different revenue. Moving the revenue rule into the core layer gave both the same answer.
`;

export const questions = [
  { id: 'sql-q131', topic: 'sql-l27', q: 'Which ChaiKart workload is OLAP?', options: ['Saving one order', 'Updating one password', 'Deleting one cart item', 'Totals across years of sales'], answer: 3, exp: 'OLAP scans large amounts of data.' },
  { id: 'sql-q132', topic: 'sql-l27', q: 'ChaiKart moves to ELT. What does ELT mean?', options: ['Transform before extracting', 'Load raw first, then transform in the platform', 'Never transform', 'Only export files'], answer: 1, exp: 'The warehouse compute does the transformation.' },
  { id: 'sql-q133', topic: 'sql-l27', q: 'Which medallion layer keeps ChaiKart\'s raw orders?', options: ['Silver', 'Gold', 'Platinum', 'Bronze'], answer: 3, exp: 'Silver is cleaned and gold is business ready.' },
  { id: 'sql-q134', topic: 'sql-l27', q: 'In ChaiKart\'s MPP warehouse, what is a good distribution for the small product dimension?', options: ['Hash on a skewed key', 'Round robin always', 'Replicate', 'Delete it'], answer: 2, exp: 'A copy on each node avoids data movement in joins.' },
  { id: 'sql-q135', topic: 'sql-l27', q: 'What does ChaiKart gain by separating storage and compute?', options: ['Scale or pause compute alone', 'No need for backups', 'No costs', 'No queries'], answer: 0, exp: 'You pay for compute when you use it.' },
];

export const flashcards = [
  { id: 'sql-f105', topic: 'sql-l27', front: 'OLTP vs OLAP?', back: 'Many small transactions vs large analytical scans. (ChaiKart: bronze, silver and gold orders.)' },
  { id: 'sql-f106', topic: 'sql-l27', front: 'Inmon vs Kimball?', back: 'Central normalized warehouse first vs dimensional marts first. (ChaiKart: bronze, silver and gold orders.)' },
  { id: 'sql-f107', topic: 'sql-l27', front: 'Bronze, silver, gold?', back: 'Raw, cleaned, business ready. (ChaiKart: bronze, silver and gold orders.)' },
  { id: 'sql-f108', topic: 'sql-l27', front: 'Hash vs round robin?', back: 'Hash groups by key. Round robin spreads evenly and loads fast. (ChaiKart: bronze, silver and gold orders.)' },
];
