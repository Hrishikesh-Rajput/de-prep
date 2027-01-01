export const note = `
# User-defined functions

**In simple words:** A function is a **calculator you build yourself**. You give it values, it gives back an answer, and you can use that answer right inside a query. It is not allowed to change your data.

**Technically:** a user-defined function (UDF) is a named routine stored in the database that takes parameters and returns either one value or a table. It is called from inside SQL statements.

All examples use ChaiKart's tables (amount is the order total):

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 | 250 |
| 102 | 2 | 500 |
| 103 | 1 | 20 |
| 104 | 1 | 200 |

| cust_id | name |
|---|---|
| 1 | Asha |
| 2 | Ravi |
| 3 | Meera |

## The ChaiKart example

Every invoice needs the price with 18% tax: Pen 10 becomes 11.80, Bag 500 becomes 590, Book 200 becomes 236. A function writes that rule once.

## 1. The three kinds

**In simple words:** One gives back a single answer. The other two give back a whole table.

| Kind | Returns | Used in | Speed |
|---|---|---|---|
| **Scalar** | one value | SELECT, WHERE, computed columns | can be slow |
| **Inline table-valued (iTVF)** | a table, from one SELECT | FROM, APPLY | usually fast |
| **Multi-statement table-valued (mTVF)** | a table you fill step by step | FROM, APPLY | often slow |

## 2. Scalar functions

**In simple words:** Put one thing in, get one thing out. Like a button on a calculator.

**Technically:** returns a single value of a declared type. Call it with the schema name.

**Example**

~~~sql
CREATE OR ALTER FUNCTION dbo.fn_WithTax (@amount INT)
RETURNS DECIMAL(10,2)
AS
BEGIN
  RETURN @amount * 1.18;
END;
GO

SELECT order_id, amount, dbo.fn_WithTax(amount) AS with_tax
FROM dbo.orders;        -- 101: 236.00, 102: 590.00, 103: 354.00, 104: 118.00
~~~

## 3. The scalar function performance trap

**In simple words:** Imagine phoning an accountant once for **every single row**. A million rows means a million phone calls.

**Technically:** a scalar UDF traditionally runs row by row, hides its cost from the execution plan, and stops the query from running in parallel.

**SQL Server 2019 and later** can **inline** many scalar UDFs (compatibility level 150 or higher). The function body is folded into the query and the row-by-row cost goes away. Not every function qualifies, for example one that contains a WHILE loop.

**Check it**

~~~sql
SELECT name, is_inlineable
FROM sys.sql_modules m
JOIN sys.objects o ON o.object_id = m.object_id
WHERE o.type = 'FN';
~~~

## 4. Inline table-valued functions

**In simple words:** A **view that accepts parameters**.

**Technically:** a single RETURN (SELECT ...). The optimizer expands it into the calling query, so indexes and statistics work as usual. Prefer this kind.

**Example**

~~~sql
CREATE OR ALTER FUNCTION dbo.fn_CustomerOrders (@cust_id INT)
RETURNS TABLE
AS
RETURN (
  SELECT order_id, amount
  FROM dbo.orders
  WHERE cust_id = @cust_id
);
GO

SELECT * FROM dbo.fn_CustomerOrders(1);   -- rows 101, 103, 104
~~~

## 5. Multi-statement table-valued functions

**In simple words:** You get an empty basket, fill it over several steps, then hand the basket back. The database cannot see what will be inside, so it **guesses**.

**Technically:** returns a declared table variable filled by several statements. The optimizer uses a fixed row guess (100 rows since SQL Server 2014, 1 row before). SQL Server 2017 added interleaved execution, which improves this for some read queries.

**Example**

~~~sql
CREATE OR ALTER FUNCTION dbo.fn_CustomerSummary ()
RETURNS @out TABLE (cust_id INT, total INT, band VARCHAR(10))
AS
BEGIN
  INSERT INTO @out (cust_id, total)
  SELECT cust_id, SUM(amount) FROM dbo.orders GROUP BY cust_id;

  UPDATE @out SET band = CASE WHEN total >= 450 THEN 'gold' ELSE 'silver' END;
  RETURN;
END;
~~~

Most of these can be rewritten as a single SELECT, and then as an inline function.

## 6. CROSS APPLY and OUTER APPLY

**In simple words:** "For **each customer**, run the function and stick the results next to them." CROSS APPLY drops customers who get nothing back. OUTER APPLY keeps them with blanks.

**Example**

~~~sql
SELECT c.name, o.order_id, o.amount
FROM dbo.customers c
CROSS APPLY dbo.fn_CustomerOrders(c.cust_id) o;   -- Meera is missing

SELECT c.name, o.order_id, o.amount
FROM dbo.customers c
OUTER APPLY dbo.fn_CustomerOrders(c.cust_id) o;   -- Meera shows with NULLs
~~~

## 7. What a function cannot do

**In simple words:** A calculator must not rearrange your furniture.

| Not allowed | Use instead |
|---|---|
| INSERT, UPDATE or DELETE on real tables | stored procedure |
| TRY/CATCH or THROW | stored procedure |
| Temp tables (#) | table variable, or a procedure |
| Dynamic SQL | stored procedure |
| Calling a stored procedure | call the function from the procedure instead |
| NEWID() or RAND() used directly | pass the value in as a parameter |

## 8. Functions in WHERE (SARGability)

**In simple words:** An index is like a sorted phone book. If you change every name before comparing, the sorting is useless and you must read every page.

**Technically:** wrapping a column in a function stops an index seek. Put the work on the **value**, not on the column.

~~~sql
-- Slow: the function hides the column
SELECT * FROM dbo.orders WHERE YEAR(order_date) = 2026;

-- Fast: the column stays bare
SELECT * FROM dbo.orders
WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01';
~~~

## 9. SCHEMABINDING and determinism

**In simple words:** SCHEMABINDING means "do not let anyone pull the table out from under me". Deterministic means the same input always gives the same answer.

**Technically:** WITH SCHEMABINDING blocks changes to referenced objects and helps the optimizer. A function must be deterministic to be used in an indexed computed column or an indexed view.

~~~sql
CREATE OR ALTER FUNCTION dbo.fn_FullName (@first VARCHAR(50), @last VARCHAR(50))
RETURNS VARCHAR(101)
WITH SCHEMABINDING
AS
BEGIN
  RETURN @first + ' ' + @last;
END;
~~~

## 10. Function, procedure or view?

| Need | Best choice |
|---|---|
| A saved query with no parameters | view |
| A saved query with parameters, used in FROM | inline table-valued function |
| One reusable calculation | scalar function (check inlining) |
| Change data, handle errors, many steps | stored procedure |

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses |
|---|---|---|---|---|
| Table functions | inline and multi-statement | RETURNS TABLE | no | Snowflake and BigQuery: yes |
| May change data | no | yes | yes, with limits | mostly no |
| APPLY | CROSS/OUTER APPLY | LATERAL | LATERAL (8.0.14+) | Snowflake: LATERAL |
| Other languages | CLR (.NET) | Python and others | loadable C functions | Python, JavaScript (varies) |

## 11. Going deeper: Deterministic functions

A function is deterministic when the same input always gives the same output. Only deterministic expressions can be used in places such as persisted computed columns and indexed views. A function that reads the current time is not deterministic.

Before writing a function, check whether a computed column, a CHECK constraint or a plain join says the same thing more visibly.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:udf-explorer}}

## Common mistakes

- Using a scalar function on millions of rows without checking whether it is inlined.
- Choosing a multi-statement function when an inline one would do.
- Wrapping an indexed column in a function inside WHERE.
- Forgetting the schema name: write dbo.fn_WithTax.
- Using CROSS APPLY and losing rows that had no match.
- Hiding a query inside a scalar function that runs once per row.

## Interview tip

"Why are scalar UDFs slow?" Answer: "Traditionally they execute once per row, block parallelism and hide their cost in the plan. SQL Server 2019 can inline many of them. Otherwise I rewrite the logic as an inline table-valued function and use APPLY." Follow-up: "Function vs procedure?" A function returns a value and is used inside a query. A procedure is executed with EXEC and can change data.

## Recap in simple words

1. A **function** takes values and gives back an answer. It does not change data.
2. **Scalar** returns one value. **Table-valued** returns a table.
3. **Inline** table functions are the fast ones: a view with parameters.
4. **Multi-statement** functions make the optimizer guess.
5. **APPLY** runs a function once per row of another table.
6. Keep columns **bare** in WHERE so indexes work.

## Why: where functions are used in production

| Where | How |
|---|---|
| **Shared business rules** | One function for tax, age bands or fiscal month, so every report agrees. |
| **Row-level security** | Security policies use an inline table-valued function to decide which rows a user sees (Lesson 25). |
| **Data cleaning** | Standardise phone numbers or codes during loads. |
| **Parameterised views** | Reports pass a date range to an inline function. |
| **Top-N per group** | APPLY with TOP returns the latest 3 orders per customer. |
| **Cloud warehouses** | Teams write SQL or Python UDFs for parsing and masking. |

**Real scenario:** ChaiKart's nightly report took 40 minutes because a scalar function looked up an exchange rate for each of 20 million order rows. A join to the rate table made it far faster.
`;

export const questions = [
  {
    id: 'sql-q41', topic: 'sql-l09',
    q: 'ChaiKart wants a reusable \'orders of one customer\' query with a parameter. Which kind of function is expanded into the calling query like a view?',
    options: ['Scalar function', 'Inline table-valued function', 'Multi-statement table-valued function', 'Stored procedure'],
    answer: 1,
    exp: 'An inline table-valued function is a single SELECT, so the optimizer folds it into the query and uses indexes and statistics normally.',
  },
  {
    id: 'sql-q42', topic: 'sql-l09',
    q: 'What is a ChaiKart function NOT allowed to do?',
    options: ['Return a table', 'Accept parameters', 'Update rows in a permanent table', 'Be used in a SELECT'],
    answer: 2,
    exp: 'Functions may not change database state. Use a stored procedure for INSERT, UPDATE or DELETE on real tables.',
  },
  {
    id: 'sql-q43', topic: 'sql-l09',
    q: 'ChaiKart\'s Meera has no orders. Which keeps her in the result of customers with their orders?',
    options: ['CROSS APPLY', 'OUTER APPLY', 'INNER JOIN', 'None of them can'],
    answer: 1,
    exp: 'OUTER APPLY works like a left join: rows with nothing returned stay, with NULLs.',
  },
  {
    id: 'sql-q44', topic: 'sql-l09',
    q: 'ChaiKart filters orders by order_date. Which condition can use an index seek?',
    options: ['WHERE YEAR(order_date) = 2026', "WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'", "WHERE CONVERT(VARCHAR(4), order_date, 112) = '2026'", 'WHERE DATEPART(year, order_date) + 0 = 2026'],
    answer: 1,
    exp: 'The column is left bare. Wrapping it in a function or arithmetic generally forces a scan.',
  },
  {
    id: 'sql-q45', topic: 'sql-l09',
    q: 'What does SQL Server 2019 scalar UDF inlining do for ChaiKart\'s tax function?',
    options: ['Turns every function into a view', 'Folds many scalar functions into the query so they no longer run row by row', 'Caches the results forever', 'Lets functions modify data'],
    answer: 1,
    exp: 'Eligible scalar functions are rewritten into the calling query at compatibility level 150 or higher. Not every function qualifies.',
  },
];

export const flashcards = [
  { id: 'sql-f33', topic: 'sql-l09', front: 'The three kinds of UDF?', back: 'Scalar (one value), inline table-valued (one SELECT, fast), multi-statement table-valued (fill a table, optimizer guesses). (ChaiKart: a with_tax function for prices.)' },
  { id: 'sql-f34', topic: 'sql-l09', front: 'Why can a scalar UDF be slow?', back: 'It may run once per row, block parallelism and hide its cost. SQL Server 2019+ can inline many of them. (ChaiKart: a with_tax function for prices.)' },
  { id: 'sql-f35', topic: 'sql-l09', front: 'CROSS APPLY vs OUTER APPLY?', back: 'CROSS drops rows when the function returns nothing. OUTER keeps them with NULLs. (ChaiKart: a with_tax function for prices.)' },
  { id: 'sql-f36', topic: 'sql-l09', front: 'What does SARGable mean?', back: 'The filter can use an index seek. Keep the column bare: no function or maths around it. (ChaiKart: a with_tax function for prices.)' },
];
