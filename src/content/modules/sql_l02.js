export const note = `
# Constraints

ChaiKart's customers table, with a few more columns, and the orders that point to it:

| cust_id | email | name | age | status |
|---|---|---|---|---|
| 1 | asha@chai.in | Asha | 29 | active |
| 2 | ravi@chai.in | Ravi | 34 | active |
| 3 | meera@chai.in | Meera | 41 | active |

Orders: 101 and 103 belong to Asha, 102 to Ravi.

## 1. What is a constraint?

**In simple words:** Rules at the door of the table. The database itself refuses bad data, no matter who or what is trying to save it.

**Technically:** a declared rule that the engine checks on every INSERT, UPDATE and DELETE.

**Example:** age = -5 is rejected by the table, with no app code involved.

## 2. NOT NULL

**In simple words:** A mandatory box on a form. You cannot leave it blank.

**Technically:** the column cannot hold NULL. NULL means "unknown or missing". It is not zero and not empty text.

**Example**

~~~sql
name VARCHAR(100) NOT NULL

INSERT INTO customers (cust_id, email) VALUES (4, 'kiran@chai.in');
-- fails: Cannot insert the value NULL into column 'name'

INSERT INTO customers (cust_id, email, name) VALUES (4, 'kiran@chai.in', '');
-- works in SQL Server: '' is empty text, not NULL
~~~

Oracle treats an empty string as NULL. Other databases do not.

## 3. UNIQUE

**In simple words:** A nickname that only one person may use. No two rows can share it.

**Technically:** no duplicate values in the column or column set. It enforces an alternate key and creates an index.

**Example**

~~~sql
ALTER TABLE customers ADD CONSTRAINT UQ_customers_email UNIQUE (email);

INSERT ... VALUES (5, 'asha@chai.in', ...);   -- Asha's email
-- fails: Violation of UNIQUE KEY constraint 'UQ_customers_email'
~~~

**NULL trap:** SQL Server allows only **one** NULL in a UNIQUE column. PostgreSQL and MySQL allow many. In SQL Server, to allow many NULLs use a filtered index:

~~~sql
CREATE UNIQUE INDEX UX_customers_email ON customers(email) WHERE email IS NOT NULL;
~~~

## 4. CHECK

**In simple words:** A bouncer with a rule: "ChaiKart members must be 16 to 100". If the row breaks the rule, it cannot enter.

**Technically:** a true/false condition each row must satisfy. A row passes when the result is TRUE **or UNKNOWN (NULL)**.

**Example**

~~~sql
ALTER TABLE customers ADD CONSTRAINT CK_customers_age CHECK (age BETWEEN 16 AND 100);
ALTER TABLE customers ADD CONSTRAINT CK_customers_status
  CHECK (status IN ('active', 'inactive', 'blocked'));

INSERT ... age = -5;    -- fails: conflicted with the CHECK constraint
INSERT ... age = 25;    -- ok
INSERT ... age = NULL;  -- ok! UNKNOWN passes a CHECK
~~~

Close the gap with age INT NOT NULL.

## 5. DEFAULT

**In simple words:** A pre-filled answer on a form. If you leave the box empty, "active" is filled in for you.

**Technically:** the value used when an INSERT leaves the column out.

**Example**

~~~sql
status     VARCHAR(10) NOT NULL CONSTRAINT DF_customers_status DEFAULT 'active',
created_at DATETIME2   NOT NULL CONSTRAINT DF_customers_created DEFAULT SYSUTCDATETIME()

INSERT INTO customers (cust_id, email, name) VALUES (6, 'farah@chai.in', 'Farah');
-- status = 'active', created_at = now

INSERT ... (status) VALUES (NULL);
-- fails: an explicit NULL does NOT fall back to the default
~~~

## 6. Foreign key actions: what happens to the children?

**In simple words:** Asha closes her account. What should happen to her orders? Four choices:

- **NO ACTION:** "Refused. This customer still has orders." The safe default.
- **CASCADE:** "Delete the customer and her orders too." Like deleting a folder with its files.
- **SET NULL:** "Keep the orders, blank the customer." They look like counter sales.
- **SET DEFAULT:** "Move the orders to a default customer" (for example 0 = Deleted account).

**Technically:** ON DELETE and ON UPDATE actions on the foreign key.

**Example**

~~~sql
ALTER TABLE orders
  ADD CONSTRAINT FK_orders_customer FOREIGN KEY (cust_id)
  REFERENCES customers(cust_id)
  ON DELETE SET NULL
  ON UPDATE CASCADE;
~~~

Result of deleting Asha (orders 101 and 103 are hers):

| Action | Result |
|---|---|
| NO ACTION | Error. Nothing deleted. |
| CASCADE | Asha **and orders 101 and 103** are deleted. |
| SET NULL | Asha deleted. Orders 101 and 103 now have cust_id = NULL. |
| SET DEFAULT | Asha deleted. Orders 101 and 103 now have cust_id = 0. |

SET NULL needs a nullable column. SET DEFAULT needs a DEFAULT, and that value must exist in the parent table. For a real shop, orders are money records, so NO ACTION is the right choice here. CASCADE suits order to order_items.

## 7. Name your constraints

**In simple words:** An unnamed rule gets a random name like FK__orders__cust_i__3B75D760. A good name tells you which rule broke.

**Example:** PK_customers, UQ_customers_email, CK_customers_age, DF_customers_status, FK_orders_customer.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses and lakehouse |
|---|---|---|---|---|
| UNIQUE and NULL | one NULL | many NULLs | many NULLs | informational only |
| CHECK | yes | yes | 8.0.16 and later | Delta: yes. Snowflake and BigQuery: not supported |
| FK actions | NO ACTION, CASCADE, SET NULL, SET DEFAULT | adds RESTRICT | adds RESTRICT, no SET DEFAULT | not enforced |
| Cascade loops | Refused (multiple cascade paths) | Allowed | Allowed | n/a |

## 8. Going deeper: Constraints are the last line of defence

Application checks can be bypassed by a bulk load, a script or a second application. A constraint in the database applies to all of them.

Constraints also inform the optimizer: when a foreign key is trusted, some joins can be simplified. Loading with checks disabled can leave a constraint untrusted in SQL Server until it is re-enabled with validation. Analytics engines often accept a key declaration without enforcing it, so test for duplicates there yourself.

## See every constraint in one picture

Tap a constraint, or use Prev and Next.

{{diagram:constraint-explorer}}

## Common mistakes

- Forgetting that CHECK lets NULL through. Add NOT NULL.
- Using CASCADE on the wrong relationship and wiping history by accident.
- Leaving constraints unnamed, so error messages and migrations are unreadable.
- Validating only in the app. Scripts, imports and other apps bypass it.
- Adding NOT NULL to a populated column without a backfill or default, so the change fails.
- Putting a rule in CHECK that depends on another table (use a foreign key).

## Interview tip

"When do you use CASCADE, SET NULL and NO ACTION?" Answer: CASCADE for true ownership (order and its order lines). NO ACTION for reference data (customer and orders), so history is never lost. SET NULL for optional links (order and the coupon used).

## Recap in simple words

1. A **constraint** is a rule the database enforces itself.
2. **NOT NULL** = mandatory. **UNIQUE** = no duplicates. **CHECK** = must pass a rule. **DEFAULT** = pre-filled when left out.
3. CHECK lets NULL through, and UNIQUE treats NULL differently per database.
4. **FK actions** decide what happens to children: block, follow (CASCADE), blank (SET NULL), or reset (SET DEFAULT).
5. Name every constraint.

## Why: where constraints are used in production

| Where | How |
|---|---|
| **OLTP apps** | The last line of defense when many apps, scripts and people write to the same database. |
| **Bulk imports and hotfix scripts** | They skip app validation. Constraints still catch bad rows. |
| **Delete design** | CASCADE for ownership (order and order lines), NO ACTION for reference data, SET NULL for optional links. A wrong CASCADE is a classic "we lost customer history" incident (soft deletes: Lesson 26). |
| **Lakehouse and Delta** | NOT NULL and CHECK are enforced and fail the whole write. They act as a data contract. Failed batches go to a quarantine table (Lesson 19). |
| **Snowflake and BigQuery** | Mostly informational, so uniqueness and range rules must be tested in the pipeline. |
| **Performance** | UNIQUE builds an index that speeds lookups. Disabling constraints during a bulk load (NOCHECK) leaves them "not trusted", so the optimizer cannot use them until you re-validate. |
| **Migrations** | Adding a constraint to a huge table scans every row. Production teams add it unvalidated, then validate later (Lesson 29). |
| **APIs** | Named constraints map to friendly errors (409 "email already used") instead of raw database messages. |

**Real scenario:** a nightly script imports customers from ChaiKart's delivery partner and skips the app's validation. Ages of -5 and 190 and duplicate emails slip in, and the average-age report is wrong for a week. With CHECK and UNIQUE the script fails on row 1 with a clear message, and the team fixes the file in minutes.
`;

export const questions = [
  {
    id: 'sql-q6', topic: 'sql-l02',
    q: 'ChaiKart has CHECK (age >= 16) on customers, and a row is inserted with age = NULL. What happens?',
    options: ['Rejected', 'Accepted: NULL gives UNKNOWN, and a CHECK lets UNKNOWN through', 'Age becomes 16', 'Error: invalid value'],
    answer: 1,
    exp: 'A CHECK only rejects rows that are clearly FALSE. NULL gives "unknown", and unknown passes. Add NOT NULL to close the gap.',
  },
  {
    id: 'sql-q7', topic: 'sql-l02',
    q: 'In SQL Server, how many NULLs can a UNIQUE column hold?',
    options: ['None', 'Exactly one', 'Unlimited', 'Two'],
    answer: 1,
    exp: 'SQL Server treats NULL as one value for UNIQUE, so only one is allowed. PostgreSQL and MySQL allow many.',
  },
  {
    id: 'sql-q8', topic: 'sql-l02',
    q: "ChaiKart customers.status is NOT NULL DEFAULT 'active'. You insert an explicit NULL into status. What happens?",
    options: ["status = 'active'", "status = ''", 'It fails: the default only applies when the column is left out', 'status = NULL'],
    answer: 2,
    exp: 'A default fills in only when you skip the column. Saying NULL out loud is not skipping, so NOT NULL rejects it.',
  },
  {
    id: 'sql-q9', topic: 'sql-l02',
    q: 'Which foreign key action keeps the child rows but blanks the link?',
    options: ['NO ACTION', 'CASCADE', 'SET NULL', 'DELETE'],
    answer: 2,
    exp: 'SET NULL leaves the orders in place and blanks their customer.',
  },
  {
    id: 'sql-q10', topic: 'sql-l02',
    q: 'ON DELETE CASCADE is set on orders.cust_id. You delete Asha, who has orders 101 and 103. What happens?',
    options: ['The delete is blocked', 'The orders keep cust_id 1', 'The orders get cust_id NULL', 'Asha and both orders are deleted'],
    answer: 3,
    exp: 'CASCADE follows the delete down to the children, like deleting a folder with its files inside.',
  },
];

export const flashcards = [
  { id: 'sql-f5', topic: 'sql-l02', front: 'NULL vs empty string?', back: "NULL means unknown or missing. '' is real, empty text. NOT NULL blocks NULL but allows '' (Oracle treats '' as NULL). At ChaiKart: a walk-in order has cust_id NULL, not ''." },
  { id: 'sql-f6', topic: 'sql-l02', front: 'Why add NOT NULL next to CHECK?', back: 'A CHECK passes when the answer is UNKNOWN, so NULL slips through. NOT NULL closes the gap. At ChaiKart: CHECK (age > 0) plus NOT NULL on customers.' },
  { id: 'sql-f7', topic: 'sql-l02', front: 'The four FK actions in one line?', back: 'NO ACTION blocks, CASCADE follows, SET NULL blanks, SET DEFAULT resets to the default. At ChaiKart: deleting Asha is blocked, cascades, blanks or resets her orders.' },
  { id: 'sql-f8', topic: 'sql-l02', front: 'Which constraints are enforced in the cloud?', back: 'Delta: NOT NULL and CHECK. Snowflake and BigQuery: NOT NULL only. PK, UNIQUE and FK are just labels there, so test uniqueness in the pipeline. At ChaiKart: check for duplicate order ids in the pipeline.' },
];