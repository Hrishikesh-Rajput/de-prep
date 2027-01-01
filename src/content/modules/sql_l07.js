export const note = `
# Temp tables and table variables

**In simple words:** Scratch paper. When a problem is big, you solve it in steps and jot down the middle results on scratch paper, then throw the paper away. A temp table or table variable is that scratch paper inside the database.

**Technically:** temporary storage objects, held in the tempdb database, for intermediate results.

All examples use ChaiKart's orders. Here each order also carries its total as amount.

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 (Asha) | 250 |
| 102 | 2 (Ravi) | 500 |
| 103 | 1 (Asha) | 20 |
| 104 | 1 (Asha) | 200 |

## 1. Why temporary storage?

**In simple words:** One giant query is hard to read, hard to debug, and sometimes slow. Splitting it into steps, with each step saved, is easier for you and often easier for the optimizer.

**Example**

~~~sql
-- Step 1: total per customer, saved
SELECT cust_id, SUM(amount) AS total
INTO #totals
FROM orders
GROUP BY cust_id;

-- Step 2: use the saved result as many times as you like
SELECT * FROM #totals WHERE total > 250;
SELECT COUNT(*) FROM #totals;
~~~

## 2. Local temp table (#name)

**In simple words:** Your own private scratch sheet. Nobody else can see it, and it is thrown away when you leave.

**Technically:** a real table created in tempdb. The name starts with #. It is visible to the session that created it, and to code that session calls (inner procedures and dynamic SQL). It is dropped when the session ends, or when the stored procedure that created it finishes.

**Example**

~~~sql
CREATE TABLE #orders_big (
  order_id    INT PRIMARY KEY,
  cust_id INT NOT NULL,
  amount      INT NOT NULL
);

INSERT INTO #orders_big
SELECT order_id, cust_id, amount FROM orders WHERE amount >= 300;

CREATE INDEX IX_big_customer ON #orders_big(cust_id);   -- add indexes later

SELECT * FROM #orders_big;

DROP TABLE IF EXISTS #orders_big;                            -- tidy up (SQL Server 2016+)
~~~

**What a temp table supports:** indexes, constraints, **statistics** (so the optimizer knows how many rows it holds), ALTER TABLE, and SELECT INTO. Its changes are undone by ROLLBACK.

## 3. Global temp table (##name)

**In simple words:** A whiteboard in a shared room. Anyone in the building can read and write it. It is wiped when the person who put it up has left and nobody else is using it.

**Technically:** a temp table whose name starts with ##. It is visible to **all sessions**. It is dropped when the creating session ends and other sessions have finished using it.

**Example**

~~~sql
CREATE TABLE ##shared_ids (id INT PRIMARY KEY);
INSERT INTO ##shared_ids VALUES (1), (2), (3);
-- another session can now run: SELECT * FROM ##shared_ids
~~~

**Use it rarely.** Two jobs that both create ##shared_ids collide. If the creator disconnects, the table vanishes under the others. For sharing data between jobs, use a **permanent staging table** with a batch id.

## 4. Table variable (@name)

**In simple words:** A sticky note you write inside one batch or procedure. When the batch ends, the note is gone.

**Technically:** a variable of type TABLE, declared with DECLARE. Its scope is the batch, procedure or function where it was declared. It lives in tempdb too (it is **not** memory-only).

**Example**

~~~sql
DECLARE @ids TABLE (
  cust_id INT PRIMARY KEY,
  total       INT NOT NULL,
  INDEX IX_total (total)          -- inline index (SQL Server 2014+)
);

INSERT INTO @ids
SELECT cust_id, SUM(amount) FROM orders GROUP BY cust_id;

SELECT * FROM @ids WHERE total > 250;
~~~

**What a table variable lacks**

- No ALTER TABLE after it is declared.
- No column statistics. Before SQL Server 2019 the optimizer guessed **1 row**. With 2019 and later (compatibility level 150) it uses the real row count at first compile, but still no column statistics.
- Its changes are **not undone by ROLLBACK**.

**What only a table variable can do**

- Be returned from a multi-statement table-valued function (functions cannot use #temp tables).
- Be passed to a procedure as a table-valued parameter (READONLY).

## 5. Scope and lifetime

| | #temp | ##temp | @table variable |
|---|---|---|---|
| Visible to | your session and code it calls | all sessions | the current batch or procedure |
| Dies when | the session ends, or the creating procedure ends | creator leaves and others stop using it | the batch or procedure ends |
| Stored in | tempdb | tempdb | tempdb |
| Statistics | yes | yes | no column statistics |
| Indexes | any, even after creation | any | inline, at declaration |
| ALTER after creation | yes | yes | no |
| Undone by ROLLBACK | yes | yes | **no** |
| Use in functions | no | no | yes |
| Pass as parameter | no | no | yes (READONLY) |

## 6. Scope traps

**In simple words:** Where you create something decides who can see it.

**Example: dynamic SQL and procedures**

~~~sql
-- A #temp made OUTSIDE is visible INSIDE dynamic SQL
CREATE TABLE #t (id INT);
EXEC sp_executesql N'INSERT #t VALUES (1)';       -- works

-- A #temp made INSIDE dynamic SQL is gone when that batch ends
EXEC sp_executesql N'CREATE TABLE #t2 (id INT)';
SELECT * FROM #t2;       -- fails: Invalid object name '#t2'

-- A #temp made inside a procedure is dropped when the procedure returns
CREATE PROCEDURE usp_report AS
BEGIN
  CREATE TABLE #inside (id INT);
END;
EXEC usp_report;
SELECT * FROM #inside;   -- fails: Invalid object name '#inside'
~~~

## 7. Transactions: the rollback difference

**Example**

~~~sql
CREATE TABLE #t (id INT);
DECLARE @t TABLE (id INT);

BEGIN TRAN;
  INSERT #t VALUES (1);
  INSERT @t VALUES (1);
ROLLBACK;

SELECT COUNT(*) FROM #t;   -- 0: undone
SELECT COUNT(*) FROM @t;   -- 1: NOT undone
~~~

A table variable is useful when you want to **keep** some rows (for example error details) even after a rollback.

## 8. Temp table vs table variable vs CTE

**In simple words:** A CTE is a sticky label on a query. It gives a long query a short name, but stores nothing.

**Technically:** a CTE is a named query valid for **one statement**. SQL Server does not save its result, so referencing it twice runs it twice.

**Example**

~~~sql
-- CTE: one statement, nothing stored
WITH big AS (
  SELECT cust_id, SUM(amount) AS total FROM orders GROUP BY cust_id
)
SELECT * FROM big WHERE total > 250;

-- #temp: stored, reusable, indexable
SELECT cust_id, SUM(amount) AS total INTO #big FROM orders GROUP BY cust_id;
CREATE CLUSTERED INDEX IX_big ON #big(cust_id);
SELECT * FROM #big WHERE total > 250;
SELECT COUNT(*) FROM #big;

-- Table variable: small sets
DECLARE @big TABLE (cust_id INT PRIMARY KEY, total INT);
INSERT @big SELECT cust_id, SUM(amount) FROM orders GROUP BY cust_id;
~~~

| | CTE | #temp | @table variable |
|---|---|---|---|
| Stores data | no | yes | yes |
| Reuse in later statements | no | yes | yes (same batch) |
| Indexes and statistics | no | yes | limited |
| Recursion | yes | no | no |
| Best for | readability, recursion (Lesson 6 onwards) | big intermediate results used several times | small sets (about 100 rows), functions, parameters |

**Rule of thumb:** CTE for readability and recursion. #temp for larger results, repeated use, or when you need an index. Table variable for small sets, functions and parameters.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Snowflake, BigQuery, Databricks |
|---|---|---|---|---|
| Temp table | #name | CREATE TEMP TABLE | CREATE TEMPORARY TABLE | Snowflake and BigQuery: temporary tables for a session or script. Databricks: temporary views |
| Table variable | @name TABLE | none | none | none |
| Global temp | ##name | none | none | Databricks: global temp views |
| Lifetime | session or procedure | session (or until commit) | session | session or script |

Notes: PostgreSQL offers ON COMMIT DROP and ON COMMIT DELETE ROWS. MySQL cannot read the same TEMPORARY table twice in one query. Oracle uses permanent "global temporary tables" whose rows (not the table) are temporary.

## 9. Going deeper: Choosing by size and reuse

A CTE is only a name for a query part inside one statement; it may be evaluated again each time it is referenced. A temp table stores rows once, can be indexed and has statistics, which helps when a large intermediate result is used several times. A table variable suits small sets.

Temp tables live in tempdb in SQL Server, a shared resource, so very large or very frequent ones affect other users.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:temp-explorer}}

## Common mistakes

- Believing table variables live only in memory. They are in tempdb too.
- Using a table variable for 500,000 rows. The optimizer guesses 1 row (before 2019) and picks a bad plan.
- Expecting a table variable to roll back with the transaction.
- Forgetting an index on a large temp table.
- Naming constraints inside a temp table. Two sessions running the same procedure collide on the constraint name. Leave temp-table constraints unnamed.
- Using ##global tables for parallel jobs. Names collide.
- Treating a CTE as cached. It runs every time it is referenced.
- Creating a temp table inside dynamic SQL and expecting to read it afterwards.

## Interview tip

"Temp table vs table variable?" Answer: "Both live in tempdb. A temp table has statistics, indexes, ALTER and rolls back with the transaction, so it suits larger sets. A table variable has no column statistics, does not roll back, and is scoped to the batch, so it suits small sets, functions and table-valued parameters." Favourite follow-up: "Are table variables stored in memory?" No.

## Recap in simple words

1. **#temp** is private to your session and dies with it (or with its procedure).
2. **##temp** is shared by everyone, and is fragile.
3. **@variable** lives in one batch only.
4. Temp tables get statistics and indexes. Table variables do not roll back.
5. A **CTE** stores nothing and lasts one statement.
6. Big result used many times: #temp. Small set or function: @variable. Readability: CTE.

## Why: where this is used in production

| Where | How |
|---|---|
| **ETL staging** | Load a file into a staging table, validate it, then MERGE into the target (Lesson 17). #temp is used inside a procedure, and a permanent staging table when the job must be restartable. |
| **Stored procedures** (Lesson 8) | A complex report is built in steps with #temp tables, and a temp table can be handed down to child procedures. |
| **Performance tuning** (Lesson 14) | Saving an expensive subquery into an indexed #temp table once often fixes a bad plan (divide and conquer). |
| **Passing lists to procedures** | Table-valued parameters (table variables) pass a list of ids from the application, instead of a comma string that breaks 1NF. |
| **tempdb pressure** | Heavy temp-table use makes tempdb a bottleneck. Teams monitor its size and contention (Lesson 30) and give it several data files. |
| **Restartability** | A temp table vanishes when the session dies, so restartable pipelines use permanent staging tables with a batch id. |
| **Cloud and lakehouse** | Snowflake and BigQuery scripts use temporary tables. Databricks uses temporary views and Delta staging tables. |

**Real scenario:** after a festival sale, ChaiKart's nightly procedure put 2 million order rows into a table variable and joined it to a large table. The optimizer assumed 1 row, picked a nested-loop join, and the job took 40 minutes. Switching to an indexed #temp table gave the optimizer real statistics. It chose a hash join, and the job finished in about 90 seconds.
`;

export const questions = [
  {
    id: 'sql-q31', topic: 'sql-l07',
    q: 'Which statement about SQL Server table variables is true?',
    options: ['They live only in memory', 'They can be changed with ALTER TABLE', 'Their changes are not undone by ROLLBACK', 'They have column statistics'],
    answer: 2,
    exp: 'A table variable ignores the transaction rollback, so its rows stay. It also lives in tempdb, cannot be altered, and has no column statistics.',
  },
  {
    id: 'sql-q32', topic: 'sql-l07',
    q: 'ChaiKart\'s daily report procedure creates a #temp table. When is it dropped?',
    options: ['When the procedure finishes (or earlier with DROP)', 'When the server restarts', 'Never', 'At midnight'],
    answer: 0,
    exp: 'A temp table made inside a procedure belongs to that procedure and is dropped when it returns.',
  },
  {
    id: 'sql-q33', topic: 'sql-l07',
    q: 'Which one can be seen by ALL sessions?',
    options: ['@table variable', '#temp table', 'CTE', '##global temp table'],
    answer: 3,
    exp: 'The double hash makes it global. Any session can read it until the creator leaves and others finish with it.',
  },
  {
    id: 'sql-q34', topic: 'sql-l07',
    q: 'You must hold 500,000 rows, join them several times and add an index. What is the best choice?',
    options: ['Table variable', '#temp table with an index', 'CTE', 'View'],
    answer: 1,
    exp: 'A temp table has statistics and indexes, so the optimizer plans well for large sets. A CTE would be recomputed each time.',
  },
  {
    id: 'sql-q35', topic: 'sql-l07',
    q: 'A CTE is referenced twice in one SQL Server query. What happens?',
    options: ['It is computed once and cached', 'It becomes a temp table', 'It is evaluated each time it is referenced', 'It causes an error'],
    answer: 2,
    exp: 'A CTE is just a named query. SQL Server does not save its result, so two references mean two runs.',
  },
];

export const flashcards = [
  { id: 'sql-f25', topic: 'sql-l07', front: '#, ## and @ in one line?', back: '# is private to your session, ## is shared by all sessions, and @ lives inside one batch only. At ChaiKart: #today, ##shared_ids, @vip.' },
  { id: 'sql-f26', topic: 'sql-l07', front: 'Temp table vs table variable?', back: 'Temp table: statistics, indexes, ALTER, rolls back, good for big sets. Table variable: no column statistics, does not roll back, good for small sets, functions and parameters. At ChaiKart: 400,000 festival orders go in #temp; 3 VIP ids fit in @vip.' },
  { id: 'sql-f27', topic: 'sql-l07', front: 'Are table variables in memory only?', back: 'No. Both temp tables and table variables live in tempdb. Only memory-optimized table variables are in memory. At ChaiKart: @vip sits in tempdb too.' },
  { id: 'sql-f28', topic: 'sql-l07', front: 'CTE vs temp table?', back: 'A CTE is a named query for one statement: nothing is stored, and it may run each time it is referenced. A temp table stores data you can reuse and index. At ChaiKart: a CTE of big orders is rebuilt on each use.' },
];