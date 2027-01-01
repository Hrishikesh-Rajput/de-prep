import { note as note02, questions as q02, flashcards as f02 } from './sql_l02';
import { note as note03, questions as q03, flashcards as f03 } from './sql_l03';
import { note as note04, questions as q04, flashcards as f04 } from './sql_l04';
import { note as note05, questions as q05, flashcards as f05 } from './sql_l05';
import { note as note06, questions as q06, flashcards as f06 } from './sql_l06';
import { note as note07, questions as q07, flashcards as f07 } from './sql_l07';
import { note as note08, questions as q08, flashcards as f08 } from './sql_l08';
import { note as note09, questions as q09, flashcards as f09 } from './sql_l09';
import { note as note10, questions as q10, flashcards as f10 } from './sql_l10';
import { note as note11, questions as q11, flashcards as f11 } from './sql_l11';
import { note as note12, questions as q12, flashcards as f12 } from './sql_l12';
import { note as note13, questions as q13, flashcards as f13 } from './sql_l13';
import { note as note14, questions as q14, flashcards as f14 } from './sql_l14';
import { note as note15, questions as q15, flashcards as f15 } from './sql_l15';
import { note as note16, questions as q16, flashcards as f16 } from './sql_l16';
import { note as note17, questions as q17, flashcards as f17 } from './sql_l17';
import { note as note18, questions as q18, flashcards as f18 } from './sql_l18';
import { note as note19, questions as q19, flashcards as f19 } from './sql_l19';
import { note as note20, questions as q20, flashcards as f20 } from './sql_l20';
import { note as note21, questions as q21, flashcards as f21 } from './sql_l21';
import { note as note22, questions as q22, flashcards as f22 } from './sql_l22';
import { note as note23, questions as q23, flashcards as f23 } from './sql_l23';
import { note as note24, questions as q24, flashcards as f24 } from './sql_l24';
import { note as note25, questions as q25, flashcards as f25 } from './sql_l25';
import { note as note26, questions as q26, flashcards as f26 } from './sql_l26';
import { note as note27, questions as q27, flashcards as f27 } from './sql_l27';
import { note as note28, questions as q28, flashcards as f28 } from './sql_l28';
import { note as note29, questions as q29, flashcards as f29 } from './sql_l29';
import { note as note30, questions as q30, flashcards as f30 } from './sql_l30';
import { note as note31, questions as q31, flashcards as f31 } from './sql_l31';

const P1 = 'Phase 1 · Fundamentals';
const P2 = 'Phase 2 · Core data engineering';
const P3 = 'Phase 3 · Senior: internals and reliability';
const P4 = 'Phase 4 · Senior: design, security, operations';

const rows = [
  [1, '2026-11-25', P1, 'Keys'],
  [2, '2026-11-26', P1, 'Constraints'],
  [3, '2026-11-27', P1, 'Normalization A: 1NF, 2NF, 3NF'],
  [4, '2026-11-28', P1, 'Normalization B: BCNF and denormalization'],
  [5, '2026-11-29', P1, 'ER modeling, cardinality, junction tables'],
  [6, '2026-11-30', P1, 'Views and materialized (indexed) views'],
  [7, '2026-12-01', P1, 'Temp tables and table variables'],
  [8, '2026-12-02', P1, 'Stored procedures'],
  [9, '2026-12-03', P1, 'User-defined functions'],
  [10, '2026-12-04', P1, 'Triggers'],
  [11, '2026-12-05', P1, 'Cursors and set-based alternatives'],
  [12, '2026-12-06', P1, 'Phase 1 review'],
  [13, '2026-12-07', P2, 'Indexing'],
  [14, '2026-12-08', P2, 'Execution plans and query tuning'],
  [15, '2026-12-09', P2, 'Transactions, isolation and locking'],
  [16, '2026-12-10', P2, 'Dimensional modeling'],
  [17, '2026-12-11', P2, 'MERGE and incremental loads'],
  [18, '2026-12-12', P2, 'Partitioning and Delta/Databricks mapping'],
  [19, '2026-12-13', P2, 'Data quality'],
  [20, '2026-12-14', P3, 'Advanced SQL: windows, recursive CTEs, APPLY, PIVOT, JSON'],
  [21, '2026-12-15', P3, 'Storage engine internals'],
  [22, '2026-12-16', P3, 'Statistics, optimizer and plan cache'],
  [23, '2026-12-17', P3, 'Logging, recovery and backups'],
  [24, '2026-12-18', P3, 'High availability and disaster recovery'],
  [25, '2026-12-19', P4, 'Security'],
  [26, '2026-12-20', P4, 'Advanced modeling patterns'],
  [27, '2026-12-21', P4, 'Data warehouse architecture'],
  [28, '2026-12-22', P4, 'Scalability and distributed design'],
  [29, '2026-12-23', P4, 'Database DevOps and schema change'],
  [30, '2026-12-24', P4, 'Monitoring and maintenance'],
  [31, '2026-12-25', P4, 'Cloud RDBMS and portability'],
];

export const plan = rows.map(([n, date, phase, title]) => ({
  id: `sql-l${String(n).padStart(2, '0')}`,
  n,
  date,
  phase,
  title,
}));

/* ------------------------------------------------------------------ */
/* Lesson 1: Keys                                                      */
/* ------------------------------------------------------------------ */
const keysNote = `
# Keys

This course follows one shop from start to finish: **ChaiKart**, a small online store selling pens, bags and books. Its main tables:

| Table | Columns | Holds |
|---|---|---|
| customers | cust_id, email, name, city | who buys |
| products | prod_id, item, category, price | what is sold |
| orders | order_id, cust_id, day, status | each purchase |
| order_items | order_id, prod_id, qty | what is inside a purchase |

In this lesson, a second customer also called Asha has signed up:

| cust_id | email | name | city |
|---|---|---|---|
| 1 | asha@chai.in | Asha | Pune |
| 2 | ravi@chai.in | Ravi | Mumbai |
| 3 | meera@chai.in | Meera | Delhi |
| 4 | asha.k@chai.in | Asha | NULL |

## 1. What is a key?

**In simple words:** ChaiKart has two customers called Asha. The courier cannot deliver to "Asha", but customer number 4 means exactly one person. A key is the detail that points to exactly one row, with no confusion.

**Technically:** a column, or a set of columns, that identifies rows or links tables.

**Example**

~~~sql
SELECT * FROM customers WHERE name = 'Asha';   -- 2 rows (ids 1 and 4)
SELECT * FROM customers WHERE cust_id = 1;     -- exactly 1 row
~~~

## 2. Super key

**In simple words:** Any combination of details that points to exactly one customer, even if it includes useless extras. "Customer number + city" still finds one customer, but the city adds nothing.

**Technically:** any set of columns whose values are unique for every row. It may contain extra columns.

**Example**

| Column set | Unique for every row? | Super key? |
|---|---|---|
| \`{cust_id, name}\` | Yes | Yes |
| \`{email, name}\` | Yes | Yes |
| \`{name}\` | No (customers 1 and 4 collide) | No |

## 3. Candidate key

**In simple words:** The shortest combination that still works. Remove anything and it stops being unique. Customer number alone works. Email alone works.

**Technically:** a minimal super key. Removing any column breaks uniqueness.

**Example: the drop test**

~~~text
{cust_id, name}  unique
  drop name    -> {cust_id}  still unique   => name is extra
  drop cust_id -> {name}     NOT unique
Result: super key only (not minimal)

{email}  nothing left to drop  => candidate key
~~~

## 4. Primary key

**In simple words:** From the shortlist of candidates, the one ChaiKart prints on every invoice. It is the official identifier, it can never be blank, and each table has only one.

**Technically:** the candidate key you choose. It is unique and NOT NULL, one per table. In SQL Server it creates a clustered index by default.

**Example**

~~~sql
CREATE TABLE customers (
  cust_id INT PRIMARY KEY,
  email   VARCHAR(100) NOT NULL,
  name    VARCHAR(100) NOT NULL,
  city    VARCHAR(50)  NULL
);

INSERT INTO customers (cust_id, email, name) VALUES (2, 'z@chai.in', 'Zed');
-- fails: Violation of PRIMARY KEY constraint (id 2 already exists)

INSERT INTO customers (cust_id, email, name) VALUES (NULL, 'y@chai.in', 'Yan');
-- fails: Cannot insert the value NULL into column 'cust_id'
~~~

## 5. Alternate key

**In simple words:** The backup identifiers. They are also unique, but they are not the one on the invoice. Email is a backup way to find a customer.

**Technically:** a candidate key that was not chosen as primary. Enforce it with \`UNIQUE\`.

**Example**

~~~sql
ALTER TABLE customers ADD CONSTRAINT UQ_customers_email UNIQUE (email);

INSERT INTO customers (cust_id, email, name) VALUES (9, 'asha@chai.in', 'Dup');
-- fails: Violation of UNIQUE KEY constraint 'UQ_customers_email'
~~~

## 6. Composite key

**In simple words:** Order 101 holds a pen and a book. "Order 101" alone matches two lines, and "product 10" alone appears in several orders. "Order 101 + product 10" is exactly one line.

**Technically:** a key made of 2 or more columns.

**Example**

~~~sql
CREATE TABLE order_items (
  order_id INT NOT NULL,
  prod_id  INT NOT NULL,
  qty      INT NOT NULL,
  PRIMARY KEY (order_id, prod_id)
);

INSERT INTO order_items VALUES (101, 10, 5);  -- ok
INSERT INTO order_items VALUES (101, 12, 1);  -- ok: order 101 appears again
INSERT INTO order_items VALUES (101, 10, 2);  -- fails: same pair twice
~~~

## 7. Foreign key

**In simple words:** Every order says which customer placed it. That number must exist in the customers table, like a membership card that must belong to a real member. The foreign key is that rule.

**Technically:** a column that references the primary (or unique) key of another table.

**Referential integrity (what it protects).** No orphans. You cannot take an order for a customer who does not exist, and you cannot delete a customer who still has orders. By default (\`NO ACTION\`) the delete is blocked. Options such as \`CASCADE\` come in Lesson 2.

**NULL in a foreign key.** A walk-in sale at the ChaiKart counter has no customer account. If the column allows NULL, the box is simply blank. The link is optional.

**Foreign keys need an index.** A phone book is sorted by name. Finding every order of one customer with no sorting means reading the whole table. SQL Server and PostgreSQL do not create an index on an FK column for you. MySQL InnoDB does. Without one, joins and parent deletes are slow.

**Example**

~~~sql
CREATE TABLE orders (
  order_id INT PRIMARY KEY,
  cust_id  INT NULL,
  day      VARCHAR(10) NOT NULL,
  status   VARCHAR(10) NOT NULL,
  CONSTRAINT FK_orders_customer
    FOREIGN KEY (cust_id) REFERENCES customers(cust_id)
);

CREATE INDEX IX_orders_customer ON orders(cust_id);   -- add it yourself
~~~

| Statement | Result |
|---|---|
| Insert an order with cust_id = 2 (Ravi) | OK |
| Insert an order with cust_id = NULL | OK (walk-in sale) |
| Insert an order with cust_id = 9 | Fails: the INSERT statement conflicted with the FOREIGN KEY constraint |
| Delete customer 1 (Asha has orders 101 and 103) | Fails: the DELETE statement conflicted with the REFERENCE constraint |

## 8. Surrogate vs natural key

**In simple words:** A **natural** key is a real-world detail, like using your phone number as your ChaiKart account ID. It breaks when the number changes. A **surrogate** key is a meaningless number ChaiKart gives you. It never changes.

**Technically:** natural: a business value (email, phone, a product barcode). Surrogate: a system-generated number (\`IDENTITY\`, sequence, GUID).

| | Natural key | Surrogate key |
|---|---|---|
| What it is | Real-world value | System-generated number |
| Pros | Meaningful, no extra column | Never changes, small, fast joins |
| Cons | Can change, can be wide, can be reused | No business meaning |

Common practice: a surrogate primary key, plus a \`UNIQUE\` constraint on the natural key.

**Example:** Asha changes her email.

| Design | Tables updated | Rows updated | Risk |
|---|---|---|---|
| Natural PK (email) | customers, orders, payments, logs | about 1,200 | Miss one table and the link breaks |
| Surrogate PK (cust_id) | customers only | 1 | None |

**Auto-number by database**

| Database | Syntax |
|---|---|
| SQL Server | \`IDENTITY(1,1)\` |
| PostgreSQL | \`GENERATED ALWAYS AS IDENTITY\` |
| MySQL | \`AUTO_INCREMENT\` |
| SQLite | \`INTEGER PRIMARY KEY AUTOINCREMENT\` |

## 9. Going deeper: Keys in real systems

A primary key is usually backed by a unique index, so key choice affects speed as well as correctness. Short, stable and ever-increasing keys keep that index compact; long text keys are copied into every foreign key and index that refers to them.

A surrogate key does not replace the business rule. Give orders a generated number, and still declare the real identifier, such as the customer's email, unique.

## See all the keys in one picture

Tap a key, or use Prev and Next.

{{diagram:key-explorer}}

## Common mistakes

- Calling every unique column set a candidate key. It must be minimal.
- Using email or phone as the primary key, then needing updates everywhere when it changes.
- Forgetting to index foreign keys.
- Random GUIDs as a clustered primary key, which cause page splits (Lesson 13).

## Interview tip

"Primary key vs unique key?" Primary: one per table, no NULLs, and in SQL Server it makes a clustered index by default. Unique: many per table, and SQL Server allows one NULL.

## Recap in simple words

1. A **key** finds exactly one row.
2. **Super key** = any unique combination. **Candidate key** = the shortest one.
3. **Primary key** = the official one. **Alternate key** = the backup ones.
4. **Composite key** = two columns together.
5. **Foreign key** = a link to another table that must point to something real.
6. Prefer a meaningless ID (surrogate) plus a unique natural key.

## Why: where keys are used in production

| Where | How keys are used |
|---|---|
| **OLTP apps** (banking, e-commerce, hospital) | Primary and foreign keys make orphan orders and duplicate accounts impossible at the database level. |
| **Data warehouses** | Dimension tables get a surrogate key (customer_key). Fact tables hold foreign keys to it. SCD Type 2 (Lesson 16) needs a surrogate key because the same business key appears in many versions of a row. |
| **ETL, ELT and CDC pipelines** | The business (natural) key matches source rows to target rows in MERGE and upserts (Lesson 17). Wrong key means duplicates or overwritten rows. |
| **Snowflake, BigQuery, Databricks** | They accept PK and FK declarations but do not enforce them. Delta enforces only NOT NULL and CHECK. Your pipeline must enforce uniqueness itself. |
| **Data quality checks** | The first tests on any table in dbt or Great Expectations are unique, not_null and relationships on its keys. |
| **APIs and microservices** | They expose surrogate IDs (/orders/4821), never emails or national IDs. Those change and are private. |
| **Dashboards** | Duplicate keys in a dimension cause join fan-out, and revenue is double-counted. This is a very common production bug. |

**Real scenario:** a nightly load copies ChaiKart customers into the warehouse. One day a bug in the app sends Asha (customer 1) twice. With a uniqueness check on the key, the load stops and alerts you. Without it, the dimension table gets 2 rows for Asha, every one of her orders joins twice, and the dashboard shows double revenue until someone notices.
`;

export const topics = [
  { id: 'sql-l01', title: 'Keys', level: 'Easy', mins: 9, note: keysNote },
  { id: 'sql-l02', title: 'Constraints', level: 'Easy', mins: 10, note: note02 },
  { id: 'sql-l03', title: 'Normalization A: 1NF, 2NF, 3NF', level: 'Medium', mins: 11, note: note03 },
  { id: 'sql-l04', title: 'Normalization B: BCNF and denormalization', level: 'Medium', mins: 12, note: note04 },
  { id: 'sql-l05', title: 'ER modeling, cardinality, junction tables', level: 'Medium', mins: 13, note: note05 },
  { id: 'sql-l06', title: 'Views and materialized (indexed) views', level: 'Medium', mins: 13, note: note06 },
  { id: 'sql-l07', title: 'Temp tables and table variables', level: 'Medium', mins: 12, note: note07 },
  { id: 'sql-l08', title: 'Stored procedures', level: 'Medium', mins: 14, note: note08 },
  { id: 'sql-l09', title: 'User-defined functions', level: 'Medium', mins: 12, note: note09 },
  { id: 'sql-l10', title: 'Triggers', level: 'Medium', mins: 12, note: note10 },
  { id: 'sql-l11', title: 'Cursors and set-based alternatives', level: 'Medium', mins: 11, note: note11 },
  { id: 'sql-l12', title: 'Phase 1 review', level: 'Medium', mins: 10, note: note12 },
  { id: 'sql-l13', title: 'Indexing', level: 'Hard', mins: 13, note: note13 },
  { id: 'sql-l14', title: 'Execution plans and query tuning', level: 'Hard', mins: 13, note: note14 },
  { id: 'sql-l15', title: 'Transactions, isolation and locking', level: 'Hard', mins: 13, note: note15 },
  { id: 'sql-l16', title: 'Dimensional modeling', level: 'Hard', mins: 13, note: note16 },
  { id: 'sql-l17', title: 'MERGE and incremental loads', level: 'Hard', mins: 12, note: note17 },
  { id: 'sql-l18', title: 'Partitioning and Delta/Databricks mapping', level: 'Hard', mins: 12, note: note18 },
  { id: 'sql-l19', title: 'Data quality', level: 'Hard', mins: 11, note: note19 },
  { id: 'sql-l20', title: 'Advanced SQL: windows, recursive CTEs, APPLY, PIVOT, JSON', level: 'Hard', mins: 12, note: note20 },
  { id: 'sql-l21', title: 'Storage engine internals', level: 'Hard', mins: 12, note: note21 },
  { id: 'sql-l22', title: 'Statistics, optimizer and plan cache', level: 'Hard', mins: 12, note: note22 },
  { id: 'sql-l23', title: 'Logging, recovery and backups', level: 'Hard', mins: 12, note: note23 },
  { id: 'sql-l24', title: 'High availability and disaster recovery', level: 'Hard', mins: 12, note: note24 },
  { id: 'sql-l25', title: 'Security', level: 'Hard', mins: 12, note: note25 },
  { id: 'sql-l26', title: 'Advanced modeling patterns', level: 'Hard', mins: 12, note: note26 },
  { id: 'sql-l27', title: 'Data warehouse architecture', level: 'Hard', mins: 12, note: note27 },
  { id: 'sql-l28', title: 'Scalability and distributed design', level: 'Hard', mins: 12, note: note28 },
  { id: 'sql-l29', title: 'Database DevOps and schema change', level: 'Hard', mins: 12, note: note29 },
  { id: 'sql-l30', title: 'Monitoring and maintenance', level: 'Hard', mins: 12, note: note30 },
  { id: 'sql-l31', title: 'Cloud RDBMS and portability', level: 'Hard', mins: 12, note: note31 },
];

export const questions = [
  {
    id: 'sql-q1', topic: 'sql-l01',
    q: 'Which statement is true?',
    options: ['Every super key is a candidate key', 'Every candidate key is a super key', 'A table can have several primary keys', 'A primary key may contain NULLs'],
    answer: 1,
    exp: 'A candidate key is just the shortest super key, so every candidate is a super key. The reverse is not always true.',
  },
  {
    id: 'sql-q2', topic: 'sql-l01',
    q: 'In ChaiKart customers(cust_id, email, name), cust_id is the primary key and email is also unique and NOT NULL. What is email?',
    options: ['Super key only', 'Alternate key', 'Foreign key', 'Composite key'],
    answer: 1,
    exp: 'email is also unique but was not chosen as the official identifier, so it is the alternate key.',
  },
  {
    id: 'sql-q3', topic: 'sql-l01',
    q: 'cust_id alone identifies every ChaiKart customer. Is {cust_id, city} a candidate key?',
    options: ['Yes, it is unique', 'Yes, it has two columns', 'No, it is not minimal (it is only a super key)', 'Only if B is NOT NULL'],
    answer: 2,
    exp: 'cust_id alone already works, so city is dead weight. That makes {cust_id, city} a super key, not a candidate key.',
  },
  {
    id: 'sql-q4', topic: 'sql-l01',
    q: 'What is the best reason to prefer a surrogate key over a natural key?',
    options: ['It carries business meaning', 'Natural keys can change, which breaks every table that points to them', 'It removes the need for UNIQUE constraints', 'The SQL standard requires it'],
    answer: 1,
    exp: 'If the real-world value changes, every table that points to it breaks. A meaningless ID never changes.',
  },
  {
    id: 'sql-q5', topic: 'sql-l01',
    q: 'ChaiKart orders.cust_id has a foreign key to customers and allows NULL. Which insert fails?',
    options: ['An order for an existing customer', 'A walk-in order with cust_id = NULL', 'An order with cust_id = 9, which is not in customers', 'A third order for Asha (cust_id 1)'],
    answer: 2,
    exp: 'You cannot point to a customer that does not exist. A blank (NULL) is fine because nothing is being pointed to.',
  },
  ...q02, ...q03, ...q04, ...q05, ...q06, ...q07, ...q08, ...q09, ...q10, ...q11, ...q12, ...q13, ...q14, ...q15, ...q16, ...q17, ...q18, ...q19, ...q20, ...q21, ...q22, ...q23, ...q24, ...q25, ...q26, ...q27, ...q28, ...q29, ...q30, ...q31,
];

export const flashcards = [
  { id: 'sql-f1', topic: 'sql-l01', front: 'Super key vs candidate key?', back: 'Super: any unique combination of columns. Candidate: the shortest one, with nothing extra. At ChaiKart: {cust_id, city} is a super key of customers; {cust_id} is the candidate key.' },
  { id: 'sql-f2', topic: 'sql-l01', front: 'Primary key vs unique key?', back: 'Primary is the one official ID: only one per table, never blank. Unique can be used many times in a table, and SQL Server allows one blank. At ChaiKart: cust_id is the primary key, email is unique.' },
  { id: 'sql-f3', topic: 'sql-l01', front: 'Does a foreign key create an index?', back: 'Not in SQL Server or PostgreSQL. You add it yourself, or joins and parent deletes crawl. MySQL InnoDB does it automatically. At ChaiKart: index orders.cust_id yourself.' },
  { id: 'sql-f4', topic: 'sql-l01', front: 'Are PK and FK enforced in Snowflake, BigQuery and Databricks?', back: 'No. They are only labels there, so your pipeline must check for duplicates itself. At ChaiKart: your load job must stop a second Asha row.' },
  ...f02, ...f03, ...f04, ...f05, ...f06, ...f07, ...f08, ...f09, ...f10, ...f11, ...f12, ...f13, ...f14, ...f15, ...f16, ...f17, ...f18, ...f19, ...f20, ...f21, ...f22, ...f23, ...f24, ...f25, ...f26, ...f27, ...f28, ...f29, ...f30, ...f31,
];