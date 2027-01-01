export const note = `
# Triggers

**In simple words:** A trigger is a **motion sensor light**. You do not switch it on. It fires by itself when something happens to a table.

**Technically:** a special stored routine that runs automatically in response to an event: a data change (DML), a schema change (DDL) or a logon.

All examples use ChaiKart's products:

| prod_id | item | price |
|---|---|---|
| 10 | Pen | 10 |
| 11 | Bag | 500 |
| 12 | Book | 200 |

price_audit starts empty: (prod_id, old_price, new_price, changed_by, changed_at).

## The ChaiKart example

Someone keeps changing the pen price. A trigger on ChaiKart's products table writes the old price, the new price and who changed it into \`price_audit\`, without anyone calling it.

## 1. Kinds of triggers

| Kind | Fires on | Typical use |
|---|---|---|
| **AFTER** (also written FOR) | after INSERT, UPDATE or DELETE | audit, cross-table rules |
| **INSTEAD OF** | replaces the INSERT, UPDATE or DELETE | make a view writable, soft delete |
| **DDL** | CREATE, ALTER, DROP | block or record schema changes |
| **Logon** | a session logging in | restrict or record logins |

SQL Server has **no BEFORE trigger**. Use INSTEAD OF, or a constraint.

## 2. The inserted and deleted tables

**In simple words:** Two temporary photos: **deleted** is how the rows looked before, **inserted** is how they look after.

| Statement | inserted holds | deleted holds |
|---|---|---|
| INSERT | the new rows | nothing |
| DELETE | nothing | the removed rows |
| UPDATE | the new versions | the old versions |

## 3. An AFTER trigger for auditing

**Example**

~~~sql
CREATE OR ALTER TRIGGER dbo.trg_products_price_audit
ON dbo.products
AFTER UPDATE
AS
BEGIN
  SET NOCOUNT ON;

  INSERT INTO dbo.price_audit (prod_id, old_price, new_price, changed_by, changed_at)
  SELECT d.prod_id, d.price, i.price, SUSER_SNAME(), SYSUTCDATETIME()
  FROM deleted d
  JOIN inserted i ON i.prod_id = d.prod_id
  WHERE d.price <> i.price;
END;
GO

UPDATE dbo.products SET price = price + 5;   -- 3 audit rows
~~~

## 4. The number one bug: assuming one row

**In simple words:** The sensor switches on **once** when a crowd walks in, not once per person.

**Technically:** a SQL Server trigger fires **once per statement**, even if the statement changes a million rows, and also when it changes zero rows.

~~~sql
-- WRONG: captures only one product, silently
DECLARE @id INT, @price INT;
SELECT @id = prod_id, @price = price FROM inserted;
INSERT INTO dbo.price_audit (prod_id, new_price) VALUES (@id, @price);

-- RIGHT: work on the whole set
INSERT INTO dbo.price_audit (prod_id, new_price)
SELECT prod_id, price FROM inserted;
~~~

## 5. Triggers live inside the transaction

**In simple words:** If the sensor raises an alarm, the whole action is undone.

**Technically:** the trigger runs as part of the statement's transaction. THROW or ROLLBACK inside it undoes the original change. A slow trigger holds locks longer and makes every write slow.

~~~sql
CREATE OR ALTER TRIGGER dbo.trg_products_price_limit
ON dbo.products
AFTER UPDATE
AS
BEGIN
  SET NOCOUNT ON;
  IF EXISTS (
    SELECT 1 FROM inserted i
    JOIN deleted d ON d.prod_id = i.prod_id
    WHERE i.price > d.price * 2
  )
    THROW 50010, 'Price cannot more than double in one change', 1;
END;
~~~

If a simple rule involves one row, use a **CHECK constraint** instead (Lesson 2). It is cheaper and easier to see.

## 6. INSTEAD OF triggers

**In simple words:** "Do not do what was asked. Do this instead."

**Example: soft delete**

~~~sql
CREATE OR ALTER TRIGGER dbo.trg_products_soft_delete
ON dbo.products
INSTEAD OF DELETE
AS
BEGIN
  SET NOCOUNT ON;
  UPDATE p SET p.is_active = 0
  FROM dbo.products p
  JOIN deleted d ON d.prod_id = p.prod_id;
END;
~~~

INSTEAD OF triggers also let a view that joins tables accept inserts and updates (Lesson 6).

## 7. DDL triggers

~~~sql
CREATE OR ALTER TRIGGER trg_block_drop
ON DATABASE
FOR DROP_TABLE
AS
BEGIN
  PRINT 'Dropping tables is blocked in this database.';
  ROLLBACK;
END;
~~~

EVENTDATA() returns XML describing what happened, useful for a schema change log.

## 8. Good to know

- **Nesting:** a trigger can cause another to fire, up to 32 levels.
- **Recursion:** a trigger firing itself directly is off by default (RECURSIVE_TRIGGERS).
- **Order:** sp_settriggerorder can only pick the first and the last AFTER trigger.
- **Skipped:** TRUNCATE TABLE does not fire DELETE triggers. BULK INSERT skips triggers unless FIRE_TRIGGERS is set.
- **Find them:** SELECT * FROM sys.triggers;
- **Switch off:** DISABLE TRIGGER name ON table; remember to ENABLE it again.

## 9. Alternatives

| Need | Often better |
|---|---|
| Keep history of rows | temporal tables |
| Feed changes to a warehouse | Change Data Capture (CDC) or change tracking |
| Simple value rule | CHECK or DEFAULT constraint |
| Parent-child rule | foreign key |
| Business workflow | stored procedure that does every step openly |

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses |
|---|---|---|---|---|
| Timing | AFTER, INSTEAD OF | BEFORE, AFTER, INSTEAD OF | BEFORE, AFTER | Snowflake, BigQuery, Databricks: no triggers |
| Fires | per statement | per row or per statement | per row | use streams and tasks, or Delta change data feed |
| Old and new rows | inserted, deleted | OLD, NEW | OLD, NEW | not applicable |

## 10. Going deeper: Hidden work

A trigger runs inside the statement that fired it, so a simple insert can become slow or fail for reasons the caller cannot see. Keep triggers short and set based, and document them next to the table.

For moving changes into a pipeline, change tracking or change data capture is usually better than a trigger writing to another table, because it adds less work to the user's transaction.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:trigger-explorer}}

## Common mistakes

- Writing the trigger for one row when a statement can change many.
- Doing slow work, such as calling an outside service, inside a trigger.
- Hiding business logic in triggers so nobody knows why data changes.
- Forgetting SET NOCOUNT ON.
- Using a trigger where a constraint would do.
- Disabling a trigger for a load and never enabling it again.

## Interview tip

"What are inserted and deleted?" Answer: "Logical tables holding the new and old versions of the affected rows. A trigger fires once per statement, so I always join them as sets." Follow-up: "Would you use a trigger for auditing?" Say temporal tables or CDC first, and triggers when you need custom columns or rules.

## Recap in simple words

1. A **trigger** fires by itself on an event.
2. **inserted** = after, **deleted** = before.
3. It fires **once per statement**, so always think in sets.
4. It is **inside the transaction**: it can undo the change, and it can slow it down.
5. **INSTEAD OF** replaces the action.
6. Prefer constraints, temporal tables and CDC when they fit.

## Why: where triggers are used in production

| Where | How |
|---|---|
| **Audit trails** | Record who changed a salary or price, and the old value. |
| **Legacy systems** | Keep a second table in step when the application cannot be changed. |
| **Soft delete** | INSTEAD OF DELETE marks rows inactive. |
| **Schema protection** | DDL triggers block accidental DROP TABLE in production. |
| **Data pipelines** | Teams often find old triggers feeding a change table, then replace them with CDC. |
| **Performance incidents** | "Why is a simple update slow?" is often a forgotten trigger. |

**Real scenario:** ChaiKart's audit trigger read one value from inserted into a variable. A yearly price update changed 5,000 products and only 1 was audited. A set-based INSERT ... SELECT fixed it.
`;

export const questions = [
  {
    id: 'sql-q46', topic: 'sql-l10',
    q: 'ChaiKart raises 500 product prices in one UPDATE. How many times does an AFTER UPDATE trigger fire?',
    options: ['500 times', 'Once', 'Twice (before and after)', 'Only if the trigger has a WHILE loop'],
    answer: 1,
    exp: 'SQL Server triggers fire once per statement. inserted and deleted each hold 500 rows.',
  },
  {
    id: 'sql-q47', topic: 'sql-l10',
    q: 'The pen price changes from 10 to 12. During the UPDATE, what does the deleted table contain?',
    options: ['Nothing', 'Rows removed from the database', 'The old versions of the updated rows', 'The new versions of the updated rows'],
    answer: 2,
    exp: 'For an UPDATE, deleted holds the before picture and inserted holds the after picture.',
  },
  {
    id: 'sql-q48', topic: 'sql-l10',
    q: 'ChaiKart\'s price trigger runs THROW after an UPDATE. What happens to the new price?',
    options: ['It stays', 'It is rolled back', 'Only half stays', 'It is queued for later'],
    answer: 1,
    exp: 'The trigger is part of the same transaction, so an error in it undoes the original statement.',
  },
  {
    id: 'sql-q49', topic: 'sql-l10',
    q: 'ChaiKart must not really delete products. Which trigger runs in place of the DELETE statement?',
    options: ['AFTER DELETE', 'INSTEAD OF DELETE', 'BEFORE DELETE', 'FOR DELETE'],
    answer: 1,
    exp: 'INSTEAD OF replaces the action. SQL Server has no BEFORE triggers, and FOR means AFTER.',
  },
  {
    id: 'sql-q50', topic: 'sql-l10',
    q: 'Which statement empties ChaiKart\'s staging table without firing DELETE triggers?',
    options: ['DELETE FROM t', 'TRUNCATE TABLE t', 'DELETE TOP (100) FROM t', 'MERGE with DELETE'],
    answer: 1,
    exp: 'TRUNCATE deallocates pages instead of deleting row by row, so DELETE triggers do not fire.',
  },
];

export const flashcards = [
  { id: 'sql-f37', topic: 'sql-l10', front: 'inserted vs deleted?', back: 'inserted: new rows or new versions. deleted: removed rows or old versions. (ChaiKart: the price_audit table.)' },
  { id: 'sql-f38', topic: 'sql-l10', front: 'How often does a SQL Server trigger fire?', back: 'Once per statement, even for many rows or zero rows. Always write set-based logic. (ChaiKart: the price_audit table.)' },
  { id: 'sql-f39', topic: 'sql-l10', front: 'AFTER vs INSTEAD OF?', back: 'AFTER runs after the change. INSTEAD OF replaces the change. (ChaiKart: the price_audit table.)' },
  { id: 'sql-f40', topic: 'sql-l10', front: 'Alternatives to audit triggers?', back: 'Temporal tables for history, CDC or change tracking for pipelines. (ChaiKart: the price_audit table.)' },
];
