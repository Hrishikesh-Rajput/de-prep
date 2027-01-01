export const note = `
# Cursors and set-based alternatives

**In simple words:** A set-based query **washes the whole load in the washing machine**. A cursor washes **one sock at a time** by hand.

**Technically:** a cursor is a database object that walks through a result set one row at a time. SQL is built to work on whole sets, so cursors are usually the slow choice.

All examples use ChaiKart's tables (amount is the order total):

| order_id | cust_id | amount | status |
|---|---|---|---|
| 101 | 1 | 250 | open |
| 102 | 2 | 500 | open |
| 103 | 1 | 20 | open |
| 104 | 1 | 200 | open |

## The ChaiKart example

ChaiKart wants to mark every open order as packed. A cursor fetches and updates order 101, then 102, then 103, then 104. One UPDATE does all four together.

## 1. Anatomy of a cursor

**In simple words:** Open the list, take the next item, work on it, repeat, then put the list away.

**Technically:** DECLARE, OPEN, FETCH, loop while @@FETCH_STATUS = 0, CLOSE, DEALLOCATE.

~~~sql
DECLARE @id INT, @amount INT;

DECLARE c CURSOR LOCAL FAST_FORWARD FOR
  SELECT order_id, amount FROM dbo.orders WHERE status = 'open';

OPEN c;
FETCH NEXT FROM c INTO @id, @amount;

WHILE @@FETCH_STATUS = 0
BEGIN
  PRINT CONCAT('Order ', @id, ' amount ', @amount);
  FETCH NEXT FROM c INTO @id, @amount;     -- forget this and it loops forever
END;

CLOSE c;
DEALLOCATE c;
~~~

## 2. Cursor options

| Option | Meaning |
|---|---|
| LOCAL | visible only in this batch or procedure |
| FAST_FORWARD | forward only and read only: the cheapest |
| STATIC | works on a copy in tempdb |
| KEYSET | the row keys are fixed when opened |
| DYNAMIC | sees changes made while you loop |

Without options, a cursor is usually updatable and global, which costs more. Write **LOCAL FAST_FORWARD** unless you need something else.

## 3. Why cursors are slow

- One statement per row, each with its own overhead and log flushes.
- Locks and tempdb space can be held longer.
- The optimizer cannot plan the whole job at once.

## 4. Replacing a cursor: conditional update

~~~sql
-- Cursor style: one UPDATE per row inside a loop
-- Set style: one UPDATE for all rows
UPDATE dbo.orders
SET status = CASE WHEN amount >= 300 THEN 'priority' ELSE 'normal' END
WHERE status = 'open';
~~~

## 5. Replacing a cursor: running totals

**In simple words:** A window function looks back at earlier rows without looping.

~~~sql
SELECT order_id, cust_id, amount,
       SUM(amount) OVER (
         PARTITION BY cust_id
         ORDER BY order_id
         ROWS UNBOUNDED PRECEDING
       ) AS running_total
FROM dbo.orders;
~~~

| order_id | cust_id | amount | running_total |
|---|---|---|---|
| 101 | 1 | 250 | 250 |
| 103 | 1 | 20 | 270 |
| 104 | 1 | 200 | 470 |
| 102 | 2 | 500 | 500 |

## 6. Other set-based tools

| Loop job | Set-based tool |
|---|---|
| Join text values into one list | STRING_AGG (2017+) |
| Latest row per group | ROW_NUMBER() |
| Compare with the previous row | LAG and LEAD |
| Walk a hierarchy | recursive CTE |
| Run a table function per row | CROSS APPLY |
| Insert or update from another table | MERGE, or UPDATE plus INSERT |
| Generate a series of numbers or dates | a numbers or calendar table |

## 7. Batching: a loop that is good

**In simple words:** Deleting 50 million rows in one go is like carrying the whole house at once. Carry it in boxes.

**Technically:** loop over **chunks**, not rows. Each chunk is a short transaction, so locks and the transaction log stay manageable.

~~~sql
DECLARE @rows INT = 1;
WHILE @rows > 0
BEGIN
  DELETE TOP (5000) FROM dbo.app_log
  WHERE logged_at < '2026-01-01';

  SET @rows = @@ROWCOUNT;
END;
~~~

## 8. When a cursor is fine

- Running a maintenance command for each table or database.
- Calling a stored procedure once per row when it cannot be rewritten.
- Sending one message or file per row.
- A small list, run rarely, where clarity matters more than speed.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses |
|---|---|---|---|---|
| Cursors | T-SQL cursors | PL/pgSQL, plus FOR loops | inside procedures only | Snowflake and BigQuery scripting have loops; avoid them for data work |
| Batched delete | DELETE TOP (n) | delete by a list of keys | DELETE ... LIMIT n | usually drop a partition |

## 9. Going deeper: Thinking in sets

A loop says how to visit rows one by one. A set statement says which rows should change and lets the engine choose the method, often using parallel work and one pass.

To convert a cursor, first write down what decides each row's result. Values from the same row become an expression; values from earlier rows become a window function; values from another table become a join.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:cursor-explorer}}

## Common mistakes

- Using a cursor for something one UPDATE can do.
- Forgetting the second FETCH, causing an endless loop.
- Forgetting CLOSE and DEALLOCATE.
- Leaving out LOCAL FAST_FORWARD.
- Replacing a cursor with a WHILE loop and calling it set-based. It is still row by row.
- Deleting millions of rows in one transaction.

## Interview tip

"How would you remove a cursor?" Answer: "Find what it does per row, then express it for the whole set: CASE in an UPDATE, window functions for running values, APPLY for per-row functions. If the volume is huge, I process in batches." Follow-up: "When is a cursor acceptable?" Administration tasks and calling a procedure per item.

## Recap in simple words

1. A **cursor** works one row at a time.
2. SQL is fastest on **whole sets**.
3. Steps: DECLARE, OPEN, FETCH, CLOSE, DEALLOCATE.
4. Use **window functions** for running totals and previous rows.
5. **Batching** by chunks is a healthy loop.
6. Cursors are fine for administration tasks.

## Why: where this matters in production

| Where | How |
|---|---|
| **Nightly jobs** | Rewriting a cursor as one statement often turns hours into minutes. |
| **Data purges** | Batched deletes keep the log small and other users unblocked. |
| **Database administration** | A cursor over sys.tables rebuilds indexes or refreshes statistics. |
| **Analytics** | Window functions give running totals and rankings. |
| **Spark and warehouses** | The same idea: transform whole columns, never loop over rows in the driver. |

**Real scenario:** ChaiKart's month-end job looped over 2 million orders and updated them one by one, taking 5 hours. A single UPDATE joined to a rates table finished in 4 minutes.
`;

export const questions = [
  {
    id: 'sql-q51', topic: 'sql-l11',
    q: 'Marking all ChaiKart orders as packed: why is one UPDATE usually faster than a cursor?',
    options: ['It skips the transaction log', 'It handles all rows in one planned statement instead of one statement per row', 'It does not take locks', 'It only runs in memory'],
    answer: 1,
    exp: 'One statement is optimised and executed once. A cursor pays the overhead again for every row.',
  },
  {
    id: 'sql-q52', topic: 'sql-l11',
    q: 'Which cursor is the cheapest for reading ChaiKart\'s orders once, in order?',
    options: ['GLOBAL DYNAMIC', 'LOCAL FAST_FORWARD', 'KEYSET', 'SCROLL'],
    answer: 1,
    exp: 'FAST_FORWARD is forward only and read only, and LOCAL limits its scope.',
  },
  {
    id: 'sql-q53', topic: 'sql-l11',
    q: 'A cursor walks ChaiKart\'s orders. What does @@FETCH_STATUS = 0 mean?',
    options: ['The cursor is closed', 'The last FETCH returned a row', 'There are no rows', 'The fetch failed'],
    answer: 1,
    exp: '0 means success, so the loop continues. It becomes non-zero when no row is returned.',
  },
  {
    id: 'sql-q54', topic: 'sql-l11',
    q: 'Which is the best way to calculate each ChaiKart customer\'s running total?',
    options: ['A cursor with a variable', 'SUM() OVER (PARTITION BY cust_id ORDER BY order_id ROWS UNBOUNDED PRECEDING)', 'GROUP BY cust_id', 'A scalar function per row'],
    answer: 1,
    exp: 'A window function keeps every row and adds the total so far. GROUP BY would collapse the rows.',
  },
  {
    id: 'sql-q55', topic: 'sql-l11',
    q: 'ChaiKart must delete 50 million old orders while checkout is running. What is a sensible approach?',
    options: ['One cursor, deleting one row at a time', 'Delete in batches, for example DELETE TOP (5000) in a loop', 'One giant DELETE in business hours', 'Update them to NULL first'],
    answer: 1,
    exp: 'Batches keep each transaction short, so locks and log growth stay under control.',
  },
];

export const flashcards = [
  { id: 'sql-f41', topic: 'sql-l11', front: 'The five cursor steps?', back: 'DECLARE, OPEN, FETCH in a loop, CLOSE, DEALLOCATE. (ChaiKart: marking orders as packed.)' },
  { id: 'sql-f42', topic: 'sql-l11', front: 'How do you replace a running-total cursor?', back: 'SUM() OVER (PARTITION BY ... ORDER BY ... ROWS UNBOUNDED PRECEDING). (ChaiKart: marking orders as packed.)' },
  { id: 'sql-f43', topic: 'sql-l11', front: 'Batching vs cursor?', back: 'Batching loops over chunks of rows with short transactions. A cursor loops over single rows. (ChaiKart: marking orders as packed.)' },
  { id: 'sql-f44', topic: 'sql-l11', front: 'When is a cursor acceptable?', back: 'Admin tasks per object, calling a procedure per item, or small rare lists. (ChaiKart: marking orders as packed.)' },
];
