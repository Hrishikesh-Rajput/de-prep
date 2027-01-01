export const note = `
# Views and materialized (indexed) views

**In simple words:** A **view** is a saved question with a name. You ask the question once, give it a name, and from then on you query the name like a table. A **materialized view** goes further: it also saves the *answer*.

**Technically:** a view is a stored SELECT. A standard view stores no data. Materialized and indexed views store the result physically.

All examples use ChaiKart's customers and orders. Here each order also carries its total as amount.

| cust_id | name | city | email |
|---|---|---|---|
| 1 | Asha | Pune | asha@chai.in |
| 2 | Ravi | Mumbai | ravi@chai.in |
| 3 | Meera | Delhi | meera@chai.in |

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 (Asha) | 250 |
| 102 | 2 (Ravi) | 500 |
| 103 | 1 (Asha) | 20 |
| 104 | 1 (Asha) | 200 |

## 1. What is a view?

**In simple words:** A window onto your tables. You look through the window, and you always see the current data, because nothing is copied. It is like a saved search in your email.

**Technically:** a named, stored SELECT, also called a virtual table. When you query it, the database expands it into your query and runs it on the base tables.

**Example**

~~~sql
CREATE VIEW vw_pune_customers AS
SELECT cust_id, name, city
FROM customers
WHERE city = 'Pune';

SELECT * FROM vw_pune_customers WHERE name = 'Asha';
~~~

**A view does not make queries faster.** The database just pastes the view's SELECT into yours. Speed comes from indexes (Lesson 13), not from views.

## 2. Why use a view?

**In simple words:** Four reasons.

| Reason | What it means |
|---|---|
| **Simplify** | Hide a 5-table join behind one name. |
| **Security** | Show only chosen columns and rows. |
| **One definition** | "Active customer" is defined once, and every report reuses it. |
| **Stable contract** | Rename or reshape tables without breaking the people who read the view. |

**Example: security**

~~~sql
CREATE VIEW vw_customer_public AS
SELECT cust_id, name, city FROM customers;   -- no email

REVOKE SELECT ON customers FROM analyst;
GRANT  SELECT ON vw_customer_public TO analyst;
~~~

The analyst can read names and cities, and cannot open the customers table at all. In SQL Server this works because of **ownership chaining**: when the view and the table have the same owner, only the view's permission is checked.

## 3. View rules and gotchas

**In simple words:** Three traps catch almost everyone.

| Trap | What happens | Do this instead |
|---|---|---|
| ORDER BY in a view | SQL Server rejects it (unless TOP or OFFSET is used). Even then it does not guarantee the order. | Put ORDER BY in the query that reads the view. |
| SELECT * in a view | The column list is frozen when the view is created. New table columns do not appear. | List the columns, or run sp_refreshview. |
| Views stacked on views | Plans get slow and debugging gets painful. | Keep it to one or two levels. |

## 4. Updatable views

**In simple words:** Sometimes you can write through the window, and the change lands in the table behind it.

**Technically:** a simple view on **one table** (no GROUP BY, DISTINCT, UNION or aggregates) accepts INSERT, UPDATE and DELETE. A view over a join can change **one** base table per statement. **WITH CHECK OPTION** stops any change that would push a row outside the view's filter.

**Example**

~~~sql
CREATE VIEW vw_pune_customers AS
SELECT cust_id, name, city FROM customers WHERE city = 'Pune'
WITH CHECK OPTION;

UPDATE vw_pune_customers SET name = 'Aisha' WHERE cust_id = 1;  -- ok
UPDATE vw_pune_customers SET city = 'Delhi' WHERE cust_id = 1;  -- Asha moves
-- fails: the row would leave the view (WITH CHECK OPTION)
~~~

Without WITH CHECK OPTION the second update succeeds, and Asha silently disappears from the view. Complex views can be made updatable with INSTEAD OF triggers (Lesson 10).

## 5. Indexed views (SQL Server)

**In simple words:** A view that is saved as **real data on disk**, and that the database keeps up to date for you. It is like a printed summary page that is re-printed automatically every time the source changes.

**Technically:** create the view WITH SCHEMABINDING, then create a **UNIQUE CLUSTERED INDEX** on it. The result is stored and maintained on every insert, update and delete of the base tables.

**Example**

~~~sql
CREATE VIEW dbo.vw_sales_by_city
WITH SCHEMABINDING AS
SELECT c.city,
       COUNT_BIG(*)  AS orders_cnt,
       SUM(o.amount) AS revenue          -- amount is NOT NULL
FROM dbo.orders o
JOIN dbo.customers c ON c.cust_id = o.cust_id
GROUP BY c.city;
GO
CREATE UNIQUE CLUSTERED INDEX UCX_sales_by_city
  ON dbo.vw_sales_by_city (city);
~~~

**Rules**

| Rule | Why |
|---|---|
| WITH SCHEMABINDING | Base columns cannot be dropped or changed under the view. |
| Two-part names (dbo.orders) | Required with schema binding. |
| COUNT_BIG(*) with GROUP BY | SQL Server needs it to maintain the totals. |
| No outer joins, subqueries, DISTINCT, MIN, MAX, HAVING, UNION | Not maintainable incrementally. |
| SUM over a NOT NULL column | Keeps the maths exact. |

**Using it:** in Enterprise edition (and Azure SQL) the optimizer can use the indexed view automatically, even when you query the base tables. In other editions, read it with WITH (NOEXPAND).

**The cost:** every insert, update or delete on the base tables also updates the view. Writes get slower, and the stored rows can become a locking hot spot. Use it for read-heavy aggregates, not for hot write tables.

## 6. Materialized views (other databases)

**In simple words:** A saved copy of the answer, like a report you printed this morning. It is fast to read, but it can be out of date until you refresh it.

**Technically:** a view whose result is stored. It is refreshed on demand, on a schedule, or incrementally, depending on the product.

**Example**

~~~sql
-- PostgreSQL
CREATE MATERIALIZED VIEW mv_sales_by_city AS
SELECT c.city, COUNT(*) AS orders_cnt, SUM(o.amount) AS revenue
FROM orders o JOIN customers c ON c.cust_id = o.cust_id
GROUP BY c.city;

CREATE UNIQUE INDEX ON mv_sales_by_city (city);
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_sales_by_city;   -- needs the unique index

-- Databricks SQL (Unity Catalog)
CREATE MATERIALIZED VIEW mv_sales_by_city AS
SELECT c.city, COUNT(*) AS orders_cnt, SUM(o.amount) AS revenue
FROM orders o JOIN customers c ON c.cust_id = o.cust_id
GROUP BY c.city;

REFRESH MATERIALIZED VIEW mv_sales_by_city;                -- or add a schedule
~~~

**Freshness is the trade-off.** After the base table changes, the materialized view shows old numbers until its next refresh. Always show the "last refreshed" time next to dashboards that read one.

## 7. View vs indexed view vs materialized view

| | Standard view | Indexed view (SQL Server) | Materialized view (others) |
|---|---|---|---|
| Stores data? | No | Yes | Yes |
| Freshness | Always current | Always current (automatic) | Stale until refreshed |
| Cost on writes | None | Slows every write | None (refresh job pays) |
| Best for | Simplifying, security, contracts | Read-heavy aggregates | Heavy joins for dashboards |

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Snowflake, BigQuery, Databricks |
|---|---|---|---|---|
| Standard view | yes | yes | yes | yes, read-only |
| Updatable view | yes | yes (simple views) | yes | no |
| WITH CHECK OPTION | yes | yes | yes | no |
| Stored result | indexed view | MATERIALIZED VIEW, manual refresh | none: use a summary table | Snowflake MV (Enterprise, single table), BigQuery MV (auto refresh, limited SQL), Databricks MV |

## 8. Going deeper: What a view does not do

An ordinary view stores no data; its query is merged into yours when you run it. So a slow query does not become fast by wrapping it in a view, and views built on views can hide very large joins.

A view is a contract for its readers. Name the columns explicitly rather than using SELECT *, so that a change to the base table does not silently change what they receive.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:view-explorer}}

## Common mistakes

- Believing a view makes queries faster.
- ORDER BY inside a view, and trusting it for ordering.
- SELECT * in a view, so new columns never show up.
- Stacking views on views several levels deep.
- Forgetting WITH CHECK OPTION on a filtered view that people edit.
- Putting an indexed view on a table that takes thousands of writes per second.
- Assuming a materialized view is always current.
- Granting access on the tables when a view would expose only what is needed.

## Interview tip

"What is the difference between a view and a materialized view?" Answer: "A view is a stored query and holds no data, so it is always current but does the work on every read. A materialized view stores the result, so reads are fast but it can be stale until refreshed." Follow-ups: "Can you update through a view?" (yes, if it is simple and on one table, and WITH CHECK OPTION keeps rows inside the filter) and "How is an indexed view different?" (SQL Server keeps it current automatically, and you pay on every write).

## Recap in simple words

1. A **view** is a saved SELECT. It stores no data.
2. Views simplify, secure, give one definition, and keep a stable contract.
3. A view is **not** a speed feature.
4. A simple one-table view can be **updated**. WITH CHECK OPTION keeps rows inside the filter.
5. An **indexed view** is stored and always current, and it slows writes.
6. A **materialized view** is stored and may be stale until refreshed.

## Why: where this is used in production

| Where | How |
|---|---|
| **BI and semantic layer** | Gold-layer views define business metrics (revenue, active customer) once, so every dashboard agrees. |
| **Security** | Views hide columns and rows. Snowflake has secure views, BigQuery has authorized views, SQL Server uses ownership chaining. Row-level security (Lesson 25) is the modern alternative. |
| **Stable contracts** | Tables get renamed and reshaped, and a view keeps the old shape for consumers. Versioned views (vw_sales_v2) allow safe change. |
| **Migrations** | During an expand and contract change (Lesson 29), the old table name lives on as a view over the new table. |
| **Lakehouse** | Views carry logic, and materialized views hold heavy aggregates. Databricks refreshes them incrementally where it can. |
| **dbt** | Each model is materialized as a view, a table, an incremental table or a materialized view, chosen per layer. |
| **Performance** | Indexed and materialized views make dashboard aggregates fast, and you watch their refresh cost and staleness. |

**Real scenario:** ChaiKart's sales dashboard joined 6 tables and took 40 seconds. The team built a materialized view refreshed every 15 minutes, and the page dropped to 2 seconds. Weeks later the refresh job failed quietly, and the finance lead saw yesterday's revenue. The fix was a freshness alert and a "last refreshed" label on the dashboard (Lessons 19 and 30).
`;

export const questions = [
  {
    id: 'sql-q26', topic: 'sql-l06',
    q: 'What does a standard (non-materialized) view store?',
    options: ['A copy of the query result', 'Only the SELECT definition. The data is read from the tables each time', 'An index on the tables', 'A temporary table'],
    answer: 1,
    exp: 'A standard view is just a saved question. It holds no data of its own, so it is always current.',
  },
  {
    id: 'sql-q27', topic: 'sql-l06',
    q: 'What does SQL Server require to turn a view into an indexed view?',
    options: ['SCHEMABINDING and a unique clustered index', 'A trigger and a foreign key', 'A CHECK constraint and a default', 'TOP and ORDER BY'],
    answer: 0,
    exp: 'The view must be schema-bound, and a unique clustered index stores its result on disk. After that SQL Server maintains it automatically.',
  },
  {
    id: 'sql-q28', topic: 'sql-l06',
    q: 'A PostgreSQL materialized view still shows old numbers after the base table changed. Why?',
    options: ['It is broken', 'It is a stored snapshot that must be refreshed', 'Views never update', 'The index is missing'],
    answer: 1,
    exp: 'A materialized view keeps a saved copy of the answer. It stays as it was until you run REFRESH MATERIALIZED VIEW (or a schedule does).',
  },
  {
    id: 'sql-q29', topic: 'sql-l06',
    q: 'ChaiKart view vw_pune_customers filters city = Pune and has WITH CHECK OPTION. What does the option do?',
    options: ['Makes the view faster', 'Stops inserts or updates that would put a row outside the filter', 'Allows updating several tables at once', 'Hides columns'],
    answer: 1,
    exp: 'Without it, you could change a customer to Delhi through the view and the row would vanish. WITH CHECK OPTION rejects that edit.',
  },
  {
    id: 'sql-q30', topic: 'sql-l06',
    q: 'When is an indexed view a poor choice?',
    options: ['A read-heavy report over a mostly static table', 'A table that is written thousands of times per second', 'A dashboard aggregate', 'A summary by city'],
    answer: 1,
    exp: 'Every write must also update the stored view, which slows writes and can cause locking. Use it where reads dominate.',
  },
];

export const flashcards = [
  { id: 'sql-f21', topic: 'sql-l06', front: 'View in one line?', back: 'A saved SELECT with a name. It stores no data and runs against the tables each time. At ChaiKart: v_marketing shows customers without phone numbers.' },
  { id: 'sql-f22', topic: 'sql-l06', front: 'Indexed view vs materialized view?', back: 'Indexed view (SQL Server): stored and kept current automatically, at a cost on every write. Materialized view (PostgreSQL, Snowflake, BigQuery, Databricks): stored and refreshed on demand or on a schedule, so it can be stale. At ChaiKart: sales by city, stored.' },
  { id: 'sql-f23', topic: 'sql-l06', front: 'When can you update through a view?', back: 'When it is simple and on one table (no GROUP BY, DISTINCT, UNION). Add WITH CHECK OPTION so edits cannot push rows outside the filter. At ChaiKart: a Pune view with WITH CHECK OPTION.' },
  { id: 'sql-f24', topic: 'sql-l06', front: 'Does a view make queries faster?', back: 'No. The database pastes it into your query. Speed comes from indexes, indexed views or materialized views. At ChaiKart: v_pune is no faster than filtering customers yourself.' },
];