export const note = `
# Statistics, optimizer and plan cache

**In simple words:** The optimizer is a **travel planner**. Statistics are its map. The plan cache is the list of routes it saved.

## The ChaiKart example

Meera has 3 orders and a wholesaler, BulkCo, has 90,000. The same procedure serves both, so a plan built for Meera can be badly wrong for BulkCo.

## 1. Statistics

**Technically:** a summary of how values are spread: a **histogram** (up to 200 steps) on the first column, and **density** information.

~~~sql
DBCC SHOW_STATISTICS ('dbo.orders', 'IX_orders_customer');
UPDATE STATISTICS dbo.orders WITH FULLSCAN;
~~~

SQL Server creates and updates them automatically. On large tables the automatic update may come later than you need, so load jobs often update them.

## 2. Cardinality estimation

The optimizer estimates **how many rows** each step returns. That number decides seek or scan, the join type and the memory grant.

Estimates go wrong with stale statistics, skewed data, correlated columns, table variables and functions on columns.

## 3. Cost-based optimization

It compares candidate plans by estimated cost and picks a good one quickly. It does not try every possibility.

## 4. The plan cache

**In simple words:** Reusing a saved route saves thinking time.

- A parameterized query reuses one plan.
- Building SQL text with values creates **many single-use plans**.

~~~sql
-- one reusable plan
EXEC sp_executesql
  N'SELECT * FROM dbo.orders WHERE cust_id = @c',
  N'@c INT', @c = 7;
~~~

The setting "optimize for ad hoc workloads" reduces memory wasted on one-time plans.

## 5. Parameter sniffing

The plan is built for the **first** parameter values seen. Fine for even data, bad for skewed data.

| Fix | Trade-off |
|---|---|
| OPTION (RECOMPILE) | CPU on every run |
| OPTIMIZE FOR | tuned for one chosen value |
| Separate procedures | more code |
| Query Store forced plan | must be reviewed |

SQL Server 2022 adds Parameter Sensitive Plan optimization (compatibility level 160), which can keep more than one plan for some queries.

## 6. Recompilation

A plan can be rebuilt after statistics or schema changes, or when you ask for it.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Spark and warehouses |
|---|---|---|---|---|
| Refresh statistics | UPDATE STATISTICS | ANALYZE | ANALYZE TABLE | ANALYZE TABLE, often automatic |

## 7. Going deeper: When estimates drift

Statistics are samples taken at a point in time. After a large load, new dates may lie beyond the recorded range and be estimated as almost no rows. Updating statistics after big changes often fixes a plan that suddenly became bad.

Parameterized queries reuse plans and save compilation, but one plan may not suit both a customer with 2 orders and one with 2 million.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:stats-explorer}}

## Common mistakes

- Never updating statistics after big loads.
- Concatenating values into SQL.
- Clearing the whole plan cache in production.
- Forcing hints before finding the cause.

## Interview tip

"The same query is fast sometimes and slow sometimes." Think parameter sniffing: compare the plan and the compiled parameter values.

## Recap in simple words

1. **Statistics** describe the data.
2. **Estimates** drive the plan.
3. The **cache** saves compile time.
4. **Parameterize** for reuse.
5. **Sniffing** hurts skewed data.

## Why: where this is used in production

| Where | How |
|---|---|
| **After loads** | Update statistics before reports run. |
| **Applications** | Parameterized calls keep CPU low. |
| **Incidents** | Query Store restores a good plan. |
| **Lakehouse** | ANALYZE helps Spark choose joins. |

**Real scenario:** ChaiKart's app built a new SQL string for every customer and CPU hit 100%. Parameterizing the query cut compilations and CPU dropped sharply.
`;

export const questions = [
  { id: 'sql-q106', topic: 'sql-l22', q: 'What do statistics on ChaiKart\'s orders help the optimizer estimate?', options: ['Disk price', 'User permissions', 'Backup size', 'Row counts'], answer: 3, exp: 'Cardinality estimates drive plan choice.' },
  { id: 'sql-q107', topic: 'sql-l22', q: 'Why parameterize ChaiKart\'s order queries?', options: ['To disable statistics', 'To reuse plans', 'To force table scans', 'To remove the log'], answer: 1, exp: 'One cached plan serves many values, and it also blocks injection.' },
  { id: 'sql-q108', topic: 'sql-l22', q: 'ChaiKart\'s get_orders procedure suffers parameter sniffing. The plan was built using what?', options: ['Random values', 'The largest table only', 'No values', 'The first parameter values seen'], answer: 3, exp: 'Later values with different row counts may suffer.' },
  { id: 'sql-q109', topic: 'sql-l22', q: 'ChaiKart adds OPTION (RECOMPILE) to the report. What does it cost?', options: ['Extra disk files', 'Lost data', 'CPU to build a plan each time', 'A table lock forever'], answer: 2, exp: 'You trade compile CPU for a plan that fits.' },
  { id: 'sql-q110', topic: 'sql-l22', q: 'What should follow a very large load into ChaiKart\'s warehouse?', options: ['Updating statistics', 'Dropping all indexes permanently', 'Clearing backups', 'Disabling constraints'], answer: 0, exp: 'Fresh statistics reflect the new data.' },
];

export const flashcards = [
  { id: 'sql-f85', topic: 'sql-l22', front: 'What is in statistics?', back: 'A histogram on the first column and density information. (ChaiKart: get_orders for Meera and BulkCo.)' },
  { id: 'sql-f86', topic: 'sql-l22', front: 'What is the plan cache?', back: 'Memory holding compiled plans for reuse. (ChaiKart: get_orders for Meera and BulkCo.)' },
  { id: 'sql-f87', topic: 'sql-l22', front: 'Fixes for parameter sniffing?', back: 'RECOMPILE, OPTIMIZE FOR, separate procedures, Query Store. (ChaiKart: get_orders for Meera and BulkCo.)' },
  { id: 'sql-f88', topic: 'sql-l22', front: 'Why are estimates wrong?', back: 'Stale statistics, skew, correlated columns, functions, table variables. (ChaiKart: get_orders for Meera and BulkCo.)' },
];
