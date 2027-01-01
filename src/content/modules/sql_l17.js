export const note = `
# MERGE and incremental loads

**In simple words:** Do not repaint the whole house every night. Paint only what changed.

**Technically:** an incremental load moves only new and changed rows, then **upserts** them: update if present, insert if not.

## The ChaiKart example

Each night only the orders that changed are copied to ChaiKart's warehouse. Ravi paying order 102 changes one row, so MERGE updates that row instead of adding a second one.

## 1. Full vs incremental

| | Full load | Incremental load |
|---|---|---|
| Moves | everything | only changes |
| Simple | yes | needs change detection |
| Fits | small tables | large tables |

## 2. Finding the changes

| Method | Idea | Catches deletes? |
|---|---|---|
| Watermark | modified_at greater than last run | no |
| Change tracking | which keys changed | yes |
| CDC | changes read from the log, with values | yes |
| Compare | diff source and target | yes, but costly |

## 3. The watermark pattern

~~~sql
DECLARE @last DATETIME2 = (SELECT last_value FROM etl.watermark WHERE t = 'orders');
DECLARE @now  DATETIME2 = SYSUTCDATETIME();

SELECT * FROM src.orders
WHERE modified_at > DATEADD(MINUTE, -10, @last)   -- small overlap for late commits
  AND modified_at <= @now;

-- save @now only after the load succeeds
~~~

The overlap reads some rows twice, so the load must be safe to repeat.

## 4. MERGE

~~~sql
MERGE dbo.orders WITH (HOLDLOCK) AS t
USING stg.orders AS s
  ON t.order_id = s.order_id
WHEN MATCHED AND t.amount <> s.amount THEN
  UPDATE SET t.amount = s.amount
WHEN NOT MATCHED BY TARGET THEN
  INSERT (order_id, amount) VALUES (s.order_id, s.amount)
OUTPUT $action, inserted.order_id;
~~~

- MERGE must end with a semicolon.
- **Duplicate keys in the source** cause an error when they match the same target row. Deduplicate first.
- HOLDLOCK protects against two loads inserting the same key.
- WHEN NOT MATCHED BY SOURCE THEN DELETE removes rows missing from the source. With only changed rows in staging, that would delete almost everything.

MERGE has had bugs in some SQL Server scenarios, so many teams use UPDATE then INSERT in one transaction.

~~~sql
BEGIN TRAN;
  UPDATE t SET t.amount = s.amount
  FROM dbo.orders t JOIN stg.orders s ON s.order_id = t.order_id;

  INSERT INTO dbo.orders (order_id, amount)
  SELECT s.order_id, s.amount FROM stg.orders s
  WHERE NOT EXISTS (SELECT 1 FROM dbo.orders t WITH (UPDLOCK, HOLDLOCK) WHERE t.order_id = s.order_id);
COMMIT;
~~~

## 5. Deduplicate the batch

~~~sql
WITH d AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY modified_at DESC) AS rn
  FROM stg.orders_raw
)
SELECT * FROM d WHERE rn = 1;
~~~

## 6. Idempotency

**In simple words:** Pressing the lift button twice does not call two lifts.

A rerun must give the same result: match on a key, never blindly append, and move the watermark only after success.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Snowflake, BigQuery, Delta |
|---|---|---|---|---|
| Upsert | MERGE | INSERT ON CONFLICT, MERGE (15+) | INSERT ON DUPLICATE KEY UPDATE | MERGE INTO |

## 7. Going deeper: Watermarks that do not lose rows

Rows can commit later than their timestamp suggests. Reading strictly after the last maximum can miss them. Re-read a small overlap and let MERGE remove the duplicates.

Save the new watermark only after the load succeeds, ideally in the same transaction. Keep a periodic full comparison as a safety net, because incremental logic drifts silently.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:merge-explorer}}

## Common mistakes

- Appending on every run.
- Updating the watermark before the load commits.
- Expecting a watermark to find deleted rows.
- Duplicate keys in staging.
- Delete-by-source with a partial batch.

## Interview tip

"How do you make a load restartable?" Staging with a batch id, dedupe, upsert in a transaction, and advance the watermark only on success.

## Recap in simple words

1. Load only **changes**.
2. **Watermark** is simple but misses deletes.
3. **MERGE** = update or insert.
4. **Dedupe** the source first.
5. Make reruns **safe**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Nightly and hourly loads** | Move thousands of rows instead of billions. |
| **CDC pipelines** | Apply inserts, updates and deletes to the lake. |
| **SCD Type 2** | Close old versions and insert new ones. |
| **Recovery** | Reruns after failures do not duplicate. |

**Real scenario:** ChaiKart's pipeline retried after a timeout and appended the same day's orders twice. Changing append to MERGE on order_id made retries harmless.
`;

export const questions = [
  { id: 'sql-q81', topic: 'sql-l17', q: 'ChaiKart finds changes with a modified date. Which problem does that method miss?', options: ['CDC', 'Change tracking', 'A full compare', 'A modified_at watermark'], answer: 3, exp: 'A deleted row is gone, so it has no new modified_at to find.' },
  { id: 'sql-q82', topic: 'sql-l17', q: 'ChaiKart upserts orders into the warehouse. What does an upsert do?', options: ['Deletes then stops', 'Updates existing rows and inserts new ones', 'Only appends', 'Only reads'], answer: 1, exp: 'It combines update and insert based on a key.' },
  { id: 'sql-q83', topic: 'sql-l17', q: 'Two source rows for order 102 match one warehouse row in MERGE. What happens?', options: ['Both apply', 'The first wins silently', 'The row is deleted', 'An error is raised'], answer: 3, exp: 'Deduplicate the source before merging.' },
  { id: 'sql-q84', topic: 'sql-l17', q: 'When should ChaiKart\'s load advance its watermark?', options: ['Before reading', 'Once a year', 'After the load commits successfully', 'Never'], answer: 2, exp: 'Otherwise a failed run skips data.' },
  { id: 'sql-q85', topic: 'sql-l17', q: 'ChaiKart reruns last night\'s load. What does an idempotent load mean?', options: ['Rerunning it gives the same result', 'It runs only once ever', 'It is always full', 'It has no errors'], answer: 0, exp: 'Safe reruns are essential for retries.' },
];

export const flashcards = [
  { id: 'sql-f65', topic: 'sql-l17', front: 'Full vs incremental load?', back: 'Full moves everything. Incremental moves only changes. (ChaiKart: Ravi paying order 102.)' },
  { id: 'sql-f66', topic: 'sql-l17', front: 'Watermark pattern?', back: 'Read rows changed since the saved time; save the new time only after success. (ChaiKart: Ravi paying order 102.)' },
  { id: 'sql-f67', topic: 'sql-l17', front: 'Before MERGE, what must you do to the source?', back: 'Deduplicate it on the match key. (ChaiKart: Ravi paying order 102.)' },
  { id: 'sql-f68', topic: 'sql-l17', front: 'What is idempotency?', back: 'Running the same load again does not change the result. (ChaiKart: Ravi paying order 102.)' },
];
