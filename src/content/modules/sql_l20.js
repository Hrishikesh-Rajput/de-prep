export const note = `
# Advanced SQL: windows, recursive CTEs, APPLY, PIVOT, JSON

**In simple words:** These are the **power tools**. Each one replaces many lines of clumsy SQL.

Example: ChaiKart counter sales(sale_id, seller, day, amount), and the staff table.

## The ChaiKart example

ChaiKart's app sends orders as JSON, with a new entry for every status change. Shred the JSON, number the versions of each order newest first, and keep row 1.

## 1. Window functions

**In simple words:** Look at neighbouring rows **without collapsing** them, the way GROUP BY would.

~~~sql
SELECT seller, day, amount,
       ROW_NUMBER() OVER (PARTITION BY seller ORDER BY amount DESC) AS rn,
       LAG(amount)  OVER (PARTITION BY seller ORDER BY day)         AS previous,
       SUM(amount)  OVER (PARTITION BY seller ORDER BY day
                          ROWS UNBOUNDED PRECEDING)              AS running
FROM dbo.sales;
~~~

| Function | Ties on 500, 500, 300 |
|---|---|
| ROW_NUMBER | 1, 2, 3 |
| RANK | 1, 1, 3 |
| DENSE_RANK | 1, 1, 2 |

**Trap:** with ORDER BY and no frame, the default is RANGE, so tied rows share one running total. Write ROWS when you mean row by row.

## 2. Recursive CTEs

**In simple words:** Start at the boss, find the people below, then the people below them, until nobody is left.

~~~sql
WITH org AS (
  SELECT staff_id, name, manager_id, 0 AS depth
  FROM dbo.staff WHERE manager_id IS NULL      -- anchor
  UNION ALL
  SELECT e.staff_id, e.name, e.manager_id, o.depth + 1
  FROM dbo.staff e
  JOIN org o ON e.manager_id = o.staff_id            -- recursive part
)
SELECT * FROM org OPTION (MAXRECURSION 100);
~~~

SQL Server stops with an error after 100 levels unless you change MAXRECURSION.

## 3. APPLY

Run a subquery once per outer row (Lesson 9).

~~~sql
SELECT c.name, o.order_id
FROM dbo.customers c
OUTER APPLY (SELECT TOP (3) * FROM dbo.orders o
             WHERE o.cust_id = c.cust_id
             ORDER BY o.order_date DESC) o;
~~~

## 4. PIVOT

**In simple words:** Turn rows into columns, like a spreadsheet cross-tab. CASE with an aggregate does it and is easy to read.

~~~sql
SELECT seller,
       SUM(CASE WHEN MONTH(day) = 1 THEN amount ELSE 0 END) AS jan,
       SUM(CASE WHEN MONTH(day) = 2 THEN amount ELSE 0 END) AS feb
FROM dbo.sales
GROUP BY seller;
~~~

SQL Server also has PIVOT and UNPIVOT operators. The column list is fixed unless you build dynamic SQL.

## 5. JSON

~~~sql
DECLARE @j NVARCHAR(MAX) = N'{"id":101,"items":[{"p":"Pen","q":2},{"p":"Book","q":1}]}';

SELECT JSON_VALUE(@j, '$.id');                 -- 101 (one value)
SELECT JSON_QUERY(@j, '$.items');              -- the array

SELECT * FROM OPENJSON(@j, '$.items')
WITH (p VARCHAR(20), q INT);                   -- 2 rows
~~~

FOR JSON PATH turns rows back into JSON. OPENJSON needs compatibility level 130 or higher.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Snowflake and Spark |
|---|---|---|---|---|
| Recursive CTE | WITH | WITH RECURSIVE | WITH RECURSIVE (8+) | check your engine and version |
| Per-row subquery | APPLY | LATERAL | LATERAL | LATERAL |
| Keep top window row | CTE filter | CTE filter | CTE filter | QUALIFY in Snowflake and Databricks |

## 6. Going deeper: Window frames

A window has an order and a **frame**, the rows included relative to the current one. With ORDER BY and no frame stated, many databases use a RANGE frame, which gives tied rows the same running total. State ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW when you mean row by row.

Add a unique column to the ordering so the result is repeatable.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:advsql-explorer}}

## Common mistakes

- Confusing RANK and DENSE_RANK.
- Relying on the default window frame.
- A recursive CTE over data with a loop.
- Filtering a window result in WHERE (use a CTE).
- Parsing JSON with string functions.

## Interview tip

"Second highest salary per department?" Use DENSE_RANK in a CTE and keep rank 2. Say why not ROW_NUMBER: ties.

## Recap in simple words

1. **Windows** keep every row.
2. **Recursive CTE** walks trees.
3. **APPLY** works per row.
4. **PIVOT** turns rows to columns.
5. **OPENJSON** turns JSON into rows.

## Why: where this is used in production

| Where | How |
|---|---|
| **Deduplication** | ROW_NUMBER keeps the latest version. |
| **Reports** | Running totals, month over month with LAG. |
| **Hierarchies** | Org charts, bill of materials. |
| **Ingestion** | API payloads arrive as JSON. |

**Real scenario:** ChaiKart's report ran one subquery per order to find each customer's previous order. LAG did it in a single pass and cut 12 minutes to 20 seconds.
`;

export const questions = [
  { id: 'sql-q96', topic: 'sql-l20', q: 'ChaiKart order amounts 500, 500 and 300 are ordered descending. What does DENSE_RANK give?', options: ['1, 1, 3', '1, 2, 3', '1, 1, 2', '2, 2, 3'], answer: 2, exp: 'Ties share a rank and no number is skipped.' },
  { id: 'sql-q97', topic: 'sql-l20', q: 'ChaiKart walks its product category tree. What are the two parts of a recursive CTE?', options: ['Anchor and recursive member', 'Header and trigger', 'Cursor and loop', 'Index and heap'], answer: 0, exp: 'The anchor starts, and the recursive member repeats until no rows are returned.' },
  { id: 'sql-q98', topic: 'sql-l20', q: 'Which function returns the amount of Asha\'s previous order?', options: ['LEAD', 'RANK', 'NTILE', 'LAG'], answer: 3, exp: 'LAG looks back; LEAD looks ahead.' },
  { id: 'sql-q99', topic: 'sql-l20', q: 'ChaiKart receives a JSON array of orders. Which turns it into rows?', options: ['JSON_VALUE', 'OPENJSON', 'STRING_AGG', 'CAST'], answer: 1, exp: 'OPENJSON returns a table; JSON_VALUE returns one scalar.' },
  { id: 'sql-q100', topic: 'sql-l20', q: 'What is the default MAXRECURSION in SQL Server?', options: ['10', '32', 'Unlimited', '100'], answer: 3, exp: 'The query errors beyond 100 levels unless you change it.' },
];

export const flashcards = [
  { id: 'sql-f77', topic: 'sql-l20', front: 'ROW_NUMBER, RANK, DENSE_RANK?', back: 'Unique numbers; ties share and skip; ties share without skipping. (ChaiKart: the JSON order feed.)' },
  { id: 'sql-f78', topic: 'sql-l20', front: 'Default window frame trap?', back: 'With ORDER BY it is RANGE, so ties are totalled together. Use ROWS. (ChaiKart: the JSON order feed.)' },
  { id: 'sql-f79', topic: 'sql-l20', front: 'JSON_VALUE vs JSON_QUERY?', back: 'VALUE returns a scalar. QUERY returns an object or array. (ChaiKart: the JSON order feed.)' },
  { id: 'sql-f80', topic: 'sql-l20', front: 'How to pivot without PIVOT?', back: 'SUM(CASE WHEN ... THEN amount END) grouped by the row key. (ChaiKart: the JSON order feed.)' },
];
