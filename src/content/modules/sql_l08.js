export const note = `
# Stored procedures

**In simple words:** A stored procedure is a **saved recipe with a name**. You write the steps once and store them in the database. Anyone with permission can cook the same dish by calling its name and handing over the ingredients (parameters).

**Technically:** a named batch of T-SQL stored in the database. It runs with EXEC, takes parameters, can return rows, a status code and output values, and can change data. SQL Server compiles it on first use and **caches the plan** for later calls.

All examples use ChaiKart's orders (amount is the order total) and the shop wallets that customers pay from:

| order_id | cust_id | amount |
|---|---|---|
| 101 | 1 | 250 |
| 102 | 2 | 500 |
| 103 | 1 | 20 |
| 104 | 1 | 200 |

(orders also has a status column: open, shipped or cancelled.)

| wallet_id | owner | balance |
|---|---|---|
| 1 | Asha | 1000 |
| 2 | Ravi | 500 |

## The ChaiKart example

Meera buys a bag. ChaiKart must add her order **and** reduce the bag stock, or do neither. A procedure \`place_order\` holds both steps in one transaction. Ask for 20 bags when only 8 are in stock and it rolls back: no order, stock unchanged.

## 1. Why use stored procedures?

**In simple words:** One saved recipe is easier to reuse, secure and fix than the same steps copied into ten applications.

| Reason | What it means |
|---|---|
| **Reuse** | Write the logic once. Every app and job calls it. |
| **Security** | Give users EXECUTE on the procedure and no access to the tables (like views, Lesson 6). |
| **Fewer round trips** | One call runs many statements on the server. |
| **Plan reuse** | The cached plan is reused on every call. |
| **Injection safe** | Values arrive as typed parameters, not pasted text. |
| **Stable contract** | Change the tables inside without breaking the callers. |

## 2. Creating and calling a procedure

**In simple words:** Write the recipe, then call it by name.

**Technically:** CREATE PROCEDURE stores it. EXEC runs it. CREATE OR ALTER (SQL Server 2016 SP1 and later) makes redeploying easy.

**Example**

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_GetOrders
  @cust_id INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT order_id, amount
  FROM dbo.orders
  WHERE cust_id = @cust_id;
END;
GO

EXEC dbo.usp_GetOrders @cust_id = 1;   -- rows 101, 103, 104
~~~

Always pass parameters **by name**. Position-based calls break when someone adds a parameter.

## 3. Parameters: input, default and output

**In simple words:** Input parameters are the ingredients you hand to the recipe. A default is a pre-filled ingredient. An **OUTPUT** parameter is a note the recipe hands back.

**Technically:** declared as @name TYPE [= default] [OUTPUT]. A parameter without a default is required.

**Example**

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_GetOrderTotal
  @cust_id INT,                 -- required
  @min_amount  INT = 0,             -- optional, default 0
  @total       INT OUTPUT           -- sends a value back
AS
BEGIN
  SET NOCOUNT ON;
  SELECT @total = SUM(amount)
  FROM dbo.orders
  WHERE cust_id = @cust_id AND amount >= @min_amount;
END;
GO

DECLARE @t INT;
EXEC dbo.usp_GetOrderTotal @cust_id = 1, @total = @t OUTPUT;
SELECT @t AS total;                 -- 470

EXEC dbo.usp_GetOrderTotal @cust_id = 1, @min_amount = 100, @total = @t OUTPUT;
SELECT @t AS total;                 -- 250
~~~

Leave out the required @cust_id and you get: *Procedure or function 'usp_GetOrderTotal' expects parameter '@cust_id', which was not supplied.*

## 4. Sending things back: result set, OUTPUT, RETURN

**In simple words:** Three different ways to hand something back. Use the right one.

| Way | What it carries | Read it with | Best for |
|---|---|---|---|
| **Result set** | rows | the client, or INSERT ... EXEC | lists and reports |
| **OUTPUT parameter** | single values | DECLARE and OUTPUT | a total, a new id |
| **RETURN** | one integer | EXEC @rc = ... | a status code |

## 5. Return codes

**In simple words:** A status light. 0 means all good. Any other number means something went wrong. It is **not** for data.

**Technically:** RETURN sends back an integer. The default is 0. The convention is 0 for success and negative numbers for failures.

**Example**

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_CancelOrder
  @order_id INT
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @status VARCHAR(20) = (SELECT status FROM dbo.orders WHERE order_id = @order_id);

  IF @status IS NULL         RETURN -1;   -- not found
  IF @status = 'shipped'     RETURN -2;   -- too late
  IF @status = 'cancelled'   RETURN -3;   -- already done

  UPDATE dbo.orders SET status = 'cancelled' WHERE order_id = @order_id;
  RETURN 0;                                -- success
END;
GO

DECLARE @rc INT;
EXEC @rc = dbo.usp_CancelOrder @order_id = 102;
IF @rc <> 0 PRINT 'Could not cancel: code ' + CAST(@rc AS VARCHAR(10));
~~~

## 6. SET NOCOUNT ON

**In simple words:** By default, every statement announces "3 rows affected". NOCOUNT ON tells the procedure to stop announcing. Less chatter means less network traffic, and loops run faster.

**Technically:** it suppresses the row-count messages. Some client libraries also get confused by the extra counts. \`@@ROWCOUNT\` still works with NOCOUNT ON.

**Example:** put it on the first line of every procedure.

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_Touch
AS
BEGIN
  SET NOCOUNT ON;                       -- no "(1 row affected)" messages
  UPDATE dbo.audit_log SET hits = hits + 1;
  PRINT CAST(@@ROWCOUNT AS VARCHAR(10)) + ' row updated';   -- still works
END;
~~~

## 7. TRY/CATCH

**In simple words:** "Try to do the job. If something breaks, jump to the emergency plan instead of crashing." The plan usually **logs** the error and **tells the caller**.

**Technically:** BEGIN TRY ... END TRY, then BEGIN CATCH ... END CATCH. When a runtime error happens inside TRY, the rest of the TRY block is skipped and the CATCH block runs.

| Error function | Returns |
|---|---|
| ERROR_NUMBER() | the error number |
| ERROR_MESSAGE() | the text |
| ERROR_SEVERITY() | severity level |
| ERROR_STATE() | state |
| ERROR_LINE() | line number |
| ERROR_PROCEDURE() | procedure name |

**Example**

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_ImportStep
AS
BEGIN
  SET NOCOUNT ON;
  BEGIN TRY
    INSERT INTO import_log (note) VALUES ('start');          -- step 1
    UPDATE stock SET qty = qty - 5 WHERE item = 'Pen';        -- step 2 (may fail)
    INSERT INTO shipments (item, qty) VALUES ('Pen', 5);      -- step 3
  END TRY
  BEGIN CATCH
    INSERT INTO error_log (proc_name, err_no, err_msg, err_line, logged_at)
    VALUES (ERROR_PROCEDURE(), ERROR_NUMBER(), ERROR_MESSAGE(), ERROR_LINE(), SYSUTCDATETIME());
    THROW;       -- re-raise so the caller knows it failed
  END CATCH
END;
~~~

**THROW vs RAISERROR**

| | THROW (SQL Server 2012+) | RAISERROR |
|---|---|---|
| Re-raise the original error | yes, with no arguments | no |
| Custom error | THROW 50001, 'message', 1; | RAISERROR('message', 16, 1) |
| Message formatting | use FORMATMESSAGE | built-in printf style |
| Recommendation | use this | legacy |

**What TRY/CATCH does not catch:** errors with severity 20 or higher (the connection dies), syntax errors in the same batch, and a client that disconnects.

**The big trap: swallowing the error.** If CATCH logs the error and does not THROW, the caller sees **success**. The orchestrator marks the job green while the data is wrong.

## 8. Transactions in procedures

**In simple words:** All or nothing. Asha sends money from her ChaiKart wallet to Ravi's. Taking it out of one wallet and putting it in the other must both happen, or neither.

**Technically:** BEGIN TRAN ... COMMIT or ROLLBACK. **SET XACT_ABORT ON** makes any runtime error abort the transaction and roll it back, so no half-finished work is left open.

**Example: the standard pattern**

~~~sql
ALTER TABLE dbo.wallets
  ADD CONSTRAINT CK_accounts_balance CHECK (balance >= 0);    -- Lesson 2

CREATE OR ALTER PROCEDURE dbo.usp_Transfer
  @from INT, @to INT, @amount INT
AS
BEGIN
  SET NOCOUNT ON;
  SET XACT_ABORT ON;
  BEGIN TRY
    BEGIN TRAN;
      UPDATE dbo.wallets SET balance = balance - @amount WHERE wallet_id = @from;
      IF @@ROWCOUNT = 0 THROW 50001, 'Source wallet not found', 1;

      UPDATE dbo.wallets SET balance = balance + @amount WHERE wallet_id = @to;
      IF @@ROWCOUNT = 0 THROW 50002, 'Target wallet not found', 1;
    COMMIT;
    RETURN 0;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
  END CATCH
END;
~~~

| Call | Result |
|---|---|
| Transfer 300 from 1 to 2 | Asha 700, Ravi 800. Total still 1500. |
| Transfer 5000 from 1 to 2 | The debit breaks CHECK, so everything is rolled back. Balances unchanged. |
| Error between the debit and the credit | ROLLBACK undoes the debit. Without a transaction, the money would vanish. |

**Good to know**

- **@@TRANCOUNT** counts open transactions. An inner COMMIT only lowers the count. A ROLLBACK undoes **everything**, back to the outermost BEGIN TRAN.
- In CATCH, check @@TRANCOUNT > 0 (or XACT_STATE()) before ROLLBACK, or you may roll back a transaction that does not exist.

## 9. Dynamic SQL with sp_executesql

**In simple words:** Writing the recipe at the moment you cook, because you do not know the ingredients until then. It is powerful and **dangerous** if you paste raw user text into it.

**Technically:** a SQL string built at run time and run with sp_executesql. **Pass values as parameters.** Never glue them into the string.

**Example: safe vs unsafe**

~~~sql
-- UNSAFE: the value is glued into the code
DECLARE @name NVARCHAR(50) = N'x'' OR ''1''=''1';
EXEC (N'SELECT * FROM customers WHERE name = ''' + @name + N'''');
-- runs: ... WHERE name = 'x' OR '1'='1'   (returns EVERY customer)

-- SAFE: the value stays a value
EXEC sp_executesql
  N'SELECT * FROM customers WHERE name = @name',
  N'@name NVARCHAR(50)',
  @name = @name;
~~~

**Parameters can carry values, never table or column names.** For names, use an allowlist and QUOTENAME:

~~~sql
CREATE OR ALTER PROCEDURE dbo.usp_SearchOrders
  @cust_id INT = NULL,
  @sort_col    SYSNAME = 'order_id'
AS
BEGIN
  SET NOCOUNT ON;
  IF @sort_col NOT IN ('order_id', 'amount')
    THROW 50003, 'Invalid sort column', 1;

  DECLARE @sql NVARCHAR(MAX) =
    N'SELECT order_id, cust_id, amount FROM dbo.orders WHERE 1 = 1';

  IF @cust_id IS NOT NULL
    SET @sql += N' AND cust_id = @cid';       -- only add what is needed

  SET @sql += N' ORDER BY ' + QUOTENAME(@sort_col);

  EXEC sp_executesql @sql, N'@cid INT', @cid = @cust_id;
END;
~~~

**Scope rules:** dynamic SQL runs in its own scope. Variables from the outer batch are not visible, so pass them as parameters. Temp tables created **outside** are visible inside (Lesson 7). Temp tables created **inside** are gone when it ends. OUTPUT parameters work with sp_executesql too.

## 10. Parameter sniffing (good to know)

**In simple words:** The database builds its plan using the **first** value it sees, then reuses it. A plan that is perfect for customer 1 (10 orders) can be terrible for customer 2 (900,000 orders).

**Technically:** the plan is compiled with the first parameter values and cached. Later calls with very different data sizes reuse a plan that does not fit.

| Fix | Idea |
|---|---|
| OPTION (RECOMPILE) | Build a fresh plan every call. Costs a little CPU. |
| OPTIMIZE FOR | Build the plan for a typical value. |
| Split the procedure | One path for small customers, one for big ones. |
| Dynamic SQL | Build only the conditions that are needed. |

The full story is in Lesson 22 (plan cache).

## 11. Security and naming

- **GRANT EXECUTE ON dbo.usp_GetOrders TO app_role;** and no rights on the tables. Ownership chaining lets the procedure reach the tables for the user (Lesson 6).
- Name them **usp_** or a verb prefix. Avoid **sp_**: SQL Server looks in the master database first, which is slower and can clash.
- Always use the schema name (dbo.usp_GetOrders).
- Keep procedures small. Version them in source control (Lesson 29).

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses |
|---|---|---|---|---|
| Create | CREATE PROCEDURE | CREATE PROCEDURE (v11+) | CREATE PROCEDURE | Snowflake and BigQuery: CREATE PROCEDURE. Databricks: newer, check your runtime |
| Call | EXEC | CALL | CALL | CALL |
| Errors | TRY/CATCH, THROW | EXCEPTION block | DECLARE HANDLER | Snowflake and BigQuery: exception blocks |
| Transactions inside | BEGIN TRAN | COMMIT and ROLLBACK allowed | START TRANSACTION | Snowflake and BigQuery: yes |
| Language | T-SQL | PL/pgSQL and others | SQL | Snowflake: SQL, JavaScript, Python. BigQuery: SQL scripting |

## 12. Going deeper: Procedures as an interface

A procedure can be the only door to a table: grant execute on the procedure and deny direct writes. Validation, transaction handling and auditing then happen in one place.

The cost is that business logic in the database is harder to version and test than application code. Keep procedures in Git, return clear errors, and avoid one giant procedure with many unrelated modes.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:proc-explorer}}

## Common mistakes

- Swallowing errors in CATCH without THROW, so the job looks green while data is wrong.
- No transaction around multi-step changes, leaving half-done work.
- Forgetting SET XACT_ABORT ON.
- Using RETURN to send data instead of OUTPUT or a result set.
- Gluing user text into dynamic SQL.
- Positional parameters in calls.
- Calling ROLLBACK without checking @@TRANCOUNT.
- Naming procedures sp_something.
- Using a "catch-all" parameter pattern and meeting parameter sniffing.

## Interview tip

"How do you write a safe, restartable procedure?" Answer: "SET NOCOUNT and XACT_ABORT ON, a TRY/CATCH, a transaction around the steps, ROLLBACK in CATCH after checking @@TRANCOUNT, log the error, then THROW so the caller knows. Parameterize everything, and take a batch id so a rerun is safe." Common follow-ups: "RETURN vs OUTPUT vs result set?" and "What is parameter sniffing?"

## Recap in simple words

1. A **stored procedure** is a saved recipe with a name.
2. **Parameters:** input, default, and OUTPUT for a value back.
3. **RETURN** is a status code (0 = success). It is not for data.
4. **SET NOCOUNT ON** stops the "rows affected" chatter.
5. **TRY/CATCH** catches errors. Log them and **THROW** so the caller knows.
6. A **transaction** with SET XACT_ABORT ON makes multi-step work all or nothing.
7. **sp_executesql** with parameters is safe. String concatenation is not.
8. **Parameter sniffing:** the first value shapes the plan for everyone.

## Why: where stored procedures are used in production

| Where | How |
|---|---|
| **Application data access** | Apps call procedures with parameters. It is secure, takes fewer round trips, and the table design can change behind it. |
| **ETL and orchestration** | ADF, Airflow and Databricks workflows call procedures that stage, validate and MERGE data (Lesson 17), and write a run log. |
| **Error logging** | CATCH writes proc name, line and message to an error table, then re-throws, so the orchestrator marks the run failed and alerts. |
| **Security** | Teams grant EXECUTE only. No table permissions. Parameters block SQL injection. |
| **Reports** | SSRS and Power BI call procedures with date-range parameters. |
| **Idempotent loads** | A @batch_id or @load_date parameter makes reruns safe (Lessons 17 and 19). |
| **Deployments** | Procedures are code: source control, CREATE OR ALTER, CI/CD (Lesson 29). |
| **Cloud** | Azure SQL and Synapse run T-SQL procedures. Snowflake and BigQuery use them for ELT tasks. |
| **Performance incidents** | "Fast for most customers, slow for one" is usually parameter sniffing. |

**Real scenario:** ChaiKart's nightly load inserted into staging and then into the target without a transaction. One night it failed halfway, the rerun loaded the same orders again, and revenue looked too high.
`;

export const questions = [
  {
    id: 'sql-q36', topic: 'sql-l08',
    q: 'What is RETURN meant for in ChaiKart\'s place_order procedure?',
    options: ['Sending back a result table', 'An integer status code (0 means success)', 'Sending back text', 'Ending the transaction'],
    answer: 1,
    exp: 'RETURN carries one integer, usually a status code. For data, use OUTPUT parameters or a result set.',
  },
  {
    id: 'sql-q37', topic: 'sql-l08',
    q: 'What does SET NOCOUNT ON do in ChaiKart\'s procedures?',
    options: ['Stops rows from being counted at all', 'Stops the "N rows affected" messages, and @@ROWCOUNT still works', 'Turns off transactions', 'Makes the procedure read-only'],
    answer: 1,
    exp: 'It only silences the row-count messages, which means less network chatter. You can still read @@ROWCOUNT yourself.',
  },
  {
    id: 'sql-q38', topic: 'sql-l08',
    q: 'place_order fails inside TRY. In the CATCH block, which statement re-raises the original error with its number, message and line?',
    options: ['RAISERROR', 'THROW with no arguments', 'PRINT', 'RETURN'],
    answer: 1,
    exp: 'THROW on its own re-raises the caught error exactly as it was. RAISERROR cannot do that.',
  },
  {
    id: 'sql-q39', topic: 'sql-l08',
    q: 'place_order adds an order and updates stock in one transaction. What does SET XACT_ABORT ON do there?',
    options: ['Stops the transaction from starting', 'Makes any runtime error abort and roll back the transaction', 'Commits automatically', 'Disables TRY/CATCH'],
    answer: 1,
    exp: 'With XACT_ABORT ON, a runtime error rolls back the open transaction, so no half-finished work is left behind.',
  },
  {
    id: 'sql-q40', topic: 'sql-l08',
    q: 'ChaiKart\'s order search takes a customer name typed by a user. Why pass it to sp_executesql as a parameter instead of gluing it into the SQL string?',
    options: ['It is the only way to run dynamic SQL', 'It prevents SQL injection and allows plan reuse', 'It makes the procedure return rows', 'It skips permission checks'],
    answer: 1,
    exp: 'A parameter stays a plain value and is never run as code. The query text stays the same, so the plan can be reused.',
  },
];

export const flashcards = [
  { id: 'sql-f29', topic: 'sql-l08', front: 'Result set vs OUTPUT vs RETURN?', back: 'Result set: rows for the client. OUTPUT: single values back through parameters. RETURN: one integer status code (0 = success). (ChaiKart: place_order(cust, prod, qty).)' },
  { id: 'sql-f30', topic: 'sql-l08', front: 'The safe procedure pattern?', back: 'SET NOCOUNT ON; SET XACT_ABORT ON; BEGIN TRY BEGIN TRAN ... COMMIT END TRY BEGIN CATCH IF @@TRANCOUNT > 0 ROLLBACK; log it; THROW; END CATCH. (ChaiKart: place_order(cust, prod, qty).)' },
  { id: 'sql-f31', topic: 'sql-l08', front: 'How do you write safe dynamic SQL?', back: 'sp_executesql with parameters for values. For table or column names, use an allowlist and QUOTENAME. Never glue user text into the string. (ChaiKart: place_order(cust, prod, qty).)' },
  { id: 'sql-f32', topic: 'sql-l08', front: 'Parameter sniffing in one line?', back: 'SQL Server builds the plan from the first parameter values it sees and reuses it. A plan that fits one value can be slow for another. (ChaiKart: place_order(cust, prod, qty).)' },
];