export const note = `
# Execution plans and query tuning

**In simple words:** An execution plan is the **route your map app chose**. Same destination, many routes. The plan shows which one the database took and where it got stuck.

**Technically:** the tree of operators the optimizer picks to run a query, with row counts and relative costs.

## The ChaiKart example

After a festival sale ChaiKart has 400,000 Pune orders, but the statistics still expect 50. The optimizer picks nested loops, and the report crawls until statistics are updated.

## 1. Estimated and actual plans

| Plan | Runs the query? | Shows |
|---|---|---|
| Estimated | no | what the optimizer expects |
| Actual | yes | real row counts and warnings |

In SSMS: Ctrl+L for estimated, Ctrl+M to include the actual plan. Read plans **right to left**: data flows toward SELECT.

## 2. Measure before you change anything

~~~sql
SET STATISTICS IO ON;
SET STATISTICS TIME ON;

SELECT cust_id, SUM(amount)
FROM dbo.orders
WHERE order_date >= '2026-01-01'
GROUP BY cust_id;
~~~

**Logical reads** (8 KB pages) are the most stable number to compare. Time changes with load and cache.

## 3. Common operators

| Operator | Meaning | Worry when |
|---|---|---|
| Index Seek | jump to rows | it returns almost everything |
| Index or Table Scan | read all | only a few rows are needed |
| Key Lookup | fetch other columns row by row | many rows |
| Sort | order rows | large, or spills to tempdb |

## 4. Three join operators

**In simple words:** Three ways to match two piles of cards.

| Join | How | Good for |
|---|---|---|
| **Nested Loops** | for each row on one side, look up the other | small outer side with an index |
| **Merge** | walk two sorted lists together | both sides already sorted |
| **Hash** | build a lookup table, then probe it | large unsorted sets |

No join is bad by itself. A wrong **row estimate** picks the wrong one.

## 5. Statistics and estimates

**In simple words:** The optimizer guesses how many rows match using a summary of your data. Old summary, bad guess.

Compare **estimated** and **actual** rows. If they differ by 100 times, look there first.

~~~sql
UPDATE STATISTICS dbo.orders;
~~~

## 6. Typical problems and fixes

| Symptom | Likely cause | Fix |
|---|---|---|
| Scan for a few rows | missing index | add or extend an index |
| Scan despite an index | function on the column | rewrite to keep it bare |
| CONVERT_IMPLICIT warning | type mismatch | match the parameter type |
| Many key lookups | index not covering | INCLUDE the columns |
| Fast for one value, slow for another | parameter sniffing | RECOMPILE or a better index |
| Spill warning | memory estimate too low | fix estimates, reduce columns |

~~~sql
-- customer_code is VARCHAR, but the parameter is NVARCHAR: the column gets converted
SELECT * FROM dbo.customers WHERE customer_code = N'C101';

-- matching type: can seek
SELECT * FROM dbo.customers WHERE customer_code = 'C101';
~~~

Whether the mismatch blocks a seek depends on the collation, but matching types is always right.

## 7. A tuning routine

1. Reproduce the slow query with the same parameters.
2. Measure logical reads and time.
3. Open the actual plan.
4. Find the biggest row misestimate or costliest operator.
5. Change **one** thing.
6. Measure again.

**Query Store** (SQL Server 2016+) keeps plan history, so you can see when a query got worse.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud and Spark |
|---|---|---|---|---|
| See the plan | SSMS actual plan | EXPLAIN ANALYZE | EXPLAIN (ANALYZE in 8.0.18+) | Query Profile, Spark UI, EXPLAIN |

## 8. Going deeper: Reading estimates

A plan is chosen from estimated row counts. Compare estimated and actual rows at each operator; a large gap near the start usually explains poor choices later, such as a nested loop run millions of times.

Change one thing at a time and measure logical reads as well as time, because time varies with caching and other users while reads show how much work the query did.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:plan-explorer}}

## Common mistakes

- Tuning without measuring.
- Trusting the percentage cost as real time. It is an estimate.
- Adding every suggested index.
- Using NOLOCK as a speed fix.
- Changing five things at once.

## Interview tip

"A query is slow. What do you do?" Give the routine: measure, actual plan, estimates vs actuals, fix one thing, measure again.

## Recap in simple words

1. The **plan** is the route.
2. Compare **estimated** and **actual** rows.
3. **Logical reads** measure work.
4. Three joins: **loops, merge, hash**.
5. Change **one thing** and measure.

## Why: where this is used in production

| Where | How |
|---|---|
| **Slow reports** | Find the scan or the bad join. |
| **Pipelines** | A load that doubled in time often has a changed plan. |
| **Cost control** | Fewer reads means a smaller cloud bill. |
| **Releases** | Query Store catches regressions after deployment. |

**Real scenario:** ChaiKart's nightly job went from 10 minutes to 3 hours. The plan showed 100 rows estimated and 5 million actual after a festival-sale load. Updating statistics restored the hash join.
`;

export const questions = [
  { id: 'sql-q66', topic: 'sql-l14', q: 'ChaiKart\'s report is slow. Which plan runs the query and shows real row counts?', options: ['Estimated plan', 'Neither', 'Both run it', 'Actual plan'], answer: 3, exp: 'Only the actual plan executes the query.' },
  { id: 'sql-q67', topic: 'sql-l14', q: 'Which join suits looking up a few ChaiKart customers in an indexed orders table?', options: ['Hash join', 'Cross join', 'Nested loops', 'Merge join on unsorted data'], answer: 2, exp: 'Each outer row does one quick index lookup.' },
  { id: 'sql-q68', topic: 'sql-l14', q: 'ChaiKart\'s plan estimated 10 rows and got 1,000,000. What do you suspect first?', options: ['Stale or missing statistics', 'Too little disk space', 'A missing backup', 'The wrong client tool'], answer: 0, exp: 'Large misestimates usually come from statistics, sniffing or hard-to-estimate conditions.' },
  { id: 'sql-q69', topic: 'sql-l14', q: 'You are tuning ChaiKart\'s sales report. Which number is the most stable measure of query work?', options: ['Elapsed time once', 'Number of lines of SQL', 'Plan picture width', 'Logical reads'], answer: 3, exp: 'Logical reads count pages touched and do not depend on server load.' },
  { id: 'sql-q70', topic: 'sql-l14', q: 'ChaiKart\'s query seeks an index on cust_id but also selects amount. What causes the Key Lookup?', options: ['The table has no rows', 'The index lacks columns the query needs', 'A transaction is open', 'The join is a hash join'], answer: 1, exp: 'The engine must return to the base row for the missing columns.' },
];

export const flashcards = [
  { id: 'sql-f53', topic: 'sql-l14', front: 'Estimated vs actual plan?', back: 'Estimated does not run the query. Actual runs it and shows real rows. (ChaiKart: the slow Pune sales report.)' },
  { id: 'sql-f54', topic: 'sql-l14', front: 'Three join operators?', back: 'Nested loops (small + index), merge (sorted inputs), hash (large unsorted). (ChaiKart: the slow Pune sales report.)' },
  { id: 'sql-f55', topic: 'sql-l14', front: 'First thing to compare in a plan?', back: 'Estimated rows against actual rows. (ChaiKart: the slow Pune sales report.)' },
  { id: 'sql-f56', topic: 'sql-l14', front: 'The tuning routine?', back: 'Reproduce, measure, read the actual plan, change one thing, measure again. (ChaiKart: the slow Pune sales report.)' },
];
