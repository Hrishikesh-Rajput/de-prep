export const note = `
# Partitioning and Delta/Databricks mapping

**In simple words:** Put each month's bills in a separate folder. To find March, open one folder. To throw away 2020, drop the folder.

**Technically:** one logical table split into parts by a **partition key**, usually a date.

## The ChaiKart example

ChaiKart splits the sales table by day. A query for Tuesday reads only Tuesday's partition, and an old day can be switched out to an archive in one step.

## 1. SQL Server partitioning

~~~sql
CREATE PARTITION FUNCTION pf_month (DATE)
AS RANGE RIGHT FOR VALUES ('2026-01-01', '2026-02-01', '2026-03-01');

CREATE PARTITION SCHEME ps_month
AS PARTITION pf_month ALL TO ([PRIMARY]);

CREATE TABLE dbo.sales (
  sale_date DATE NOT NULL,
  amount    DECIMAL(12,2) NOT NULL
) ON ps_month (sale_date);
~~~

Three boundaries make **four** partitions. With RANGE RIGHT, each boundary value starts the partition on its right.

## 2. Partition elimination

The query must filter on the partition key.

~~~sql
SELECT SUM(amount) FROM dbo.sales
WHERE sale_date >= '2026-02-01' AND sale_date < '2026-03-01';   -- reads 1 partition
~~~

## 3. Fast maintenance

**In simple words:** Move the whole folder instead of each paper.

- TRUNCATE TABLE dbo.sales WITH (PARTITIONS (1)); (SQL Server 2016+)
- ALTER TABLE ... SWITCH moves a partition between tables almost instantly. Structures and indexes must match.

Partitioning is mainly for **managing** large tables. It does not make every query faster; indexes still matter.

## 4. Delta Lake in Databricks

**Technically:** Parquet data files plus a **transaction log**, which gives ACID transactions on a data lake.

~~~sql
CREATE TABLE sales (sale_date DATE, amount DECIMAL(12,2))
USING DELTA
PARTITIONED BY (sale_date);
~~~

| Feature | What it does |
|---|---|
| MERGE INTO | upserts (Lesson 17) |
| Time travel | SELECT * FROM sales VERSION AS OF 3 |
| OPTIMIZE | compacts small files |
| ZORDER BY | co-locates related values |
| Liquid clustering (CLUSTER BY) | flexible layout without fixed partitions |
| VACUUM | removes old unused files (7 days kept by default) |

After VACUUM, time travel cannot reach versions whose files were removed.

## 5. Choosing a partition key

| Good | Bad |
|---|---|
| a date you filter on | a customer id (too many tiny partitions) |
| a few large partitions | thousands of small files |

Databricks advises against partitioning tables under about 1 TB and suggests liquid clustering for new tables.

## 6. SQL Server to Databricks map

| SQL Server idea | Databricks idea |
|---|---|
| Table partitioning | partitioning or liquid clustering |
| Clustered index order | ZORDER or CLUSTER BY |
| Transaction log | Delta log |
| Temporal table | time travel (limited by retention) |
| Index rebuild | OPTIMIZE |
| Staging, clean, mart | bronze, silver, gold |

## 7. Going deeper: When partitioning hurts

Partitioning helps when queries filter on the partition column and when old data is removed in whole partitions. It does not replace indexing, and a query without that filter may be slower because it visits every partition.

Many tiny partitions create management overhead and small files. For small tables, do not partition at all.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:partition-explorer}}

## Common mistakes

- Partitioning a small table.
- Partitioning by a high-cardinality column.
- Queries that do not filter on the key.
- VACUUM with a very short retention.
- Never compacting small files.

## Interview tip

"Does partitioning improve performance?" Only when queries filter on the key. Its bigger win is fast load and purge.

## Recap in simple words

1. **Partitions** are folders of one table.
2. Filter on the key to **skip** the rest.
3. Switch or truncate for fast maintenance.
4. **Delta** = files + log.
5. Avoid tiny partitions and small files.

## Why: where this is used in production

| Where | How |
|---|---|
| **Fact tables** | Monthly partitions for years of sales. |
| **Retention** | Remove the oldest month in seconds. |
| **Loads** | Prepare data aside, then switch it in. |
| **Lakehouse** | Delta tables for bronze, silver and gold. |

**Real scenario:** ChaiKart partitioned its Delta sales table by cust_id and got millions of tiny files. Reads crawled until it repartitioned by date and ran OPTIMIZE.
`;

export const questions = [
  { id: 'sql-q86', topic: 'sql-l18', q: 'ChaiKart partitions sales by date. When does partition elimination happen?', options: ['On every query', 'When the query filters on the partition key', 'Only during backups', 'Never in SQL Server'], answer: 1, exp: 'Without a filter on the key, all partitions may be read.' },
  { id: 'sql-q87', topic: 'sql-l18', q: 'Which is usually the worst partition key for ChaiKart\'s sales?', options: ['order month', 'order date', 'year', 'a unique customer id among millions'], answer: 3, exp: 'It creates a huge number of tiny partitions.' },
  { id: 'sql-q88', topic: 'sql-l18', q: 'What gives ChaiKart\'s Delta sales table ACID transactions?', options: ['A cursor', 'A trigger', 'A transaction log', 'CSV files'], answer: 2, exp: 'The Delta log records each committed change.' },
  { id: 'sql-q89', topic: 'sql-l18', q: 'What does OPTIMIZE do to ChaiKart\'s Delta table?', options: ['Compacts small files', 'Deletes the table', 'Adds constraints', 'Turns off the log'], answer: 0, exp: 'Fewer, larger files read faster.' },
  { id: 'sql-q90', topic: 'sql-l18', q: 'What is the risk of running VACUUM on ChaiKart\'s Delta table with very short retention?', options: ['Duplicate rows', 'Slower inserts forever', 'No risk', 'Losing older versions needed for time travel'], answer: 3, exp: 'Removed files cannot be read again.' },
];

export const flashcards = [
  { id: 'sql-f69', topic: 'sql-l18', front: 'What is partition elimination?', back: 'Reading only the partitions that can match a filter on the key. (ChaiKart: sales split by day.)' },
  { id: 'sql-f70', topic: 'sql-l18', front: 'Why SWITCH a partition?', back: 'It moves large amounts of data almost instantly. (ChaiKart: sales split by day.)' },
  { id: 'sql-f71', topic: 'sql-l18', front: 'What is Delta Lake?', back: 'Parquet files plus a transaction log, giving ACID and time travel. (ChaiKart: sales split by day.)' },
  { id: 'sql-f72', topic: 'sql-l18', front: 'OPTIMIZE vs VACUUM?', back: 'OPTIMIZE compacts files. VACUUM deletes old unused files. (ChaiKart: sales split by day.)' },
];
