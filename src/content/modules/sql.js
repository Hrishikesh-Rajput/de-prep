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

All examples in this lesson use this small table:

| student_id | email | name | dept_id |
|---|---|---|---|
| 1 | a@x.com | Asha | 1 |
| 2 | b@x.com | Ravi | 1 |
| 3 | c@x.com | Asha | NULL |

## 1. What is a key?

**In simple words:** In a class, two students can share a name, but nobody shares a roll number. A key is the detail that points to exactly one row, with no confusion.

**Technically:** a column, or a set of columns, that identifies rows or links tables.

**Example**

~~~sql
SELECT * FROM students WHERE name = 'Asha';     -- 2 rows (ids 1 and 3)
SELECT * FROM students WHERE student_id = 1;    -- exactly 1 row
~~~

## 2. Super key

**In simple words:** Any combination of details that points to exactly one student, even if it includes useless extras. "Roll number + favourite colour" still finds one student, but the colour adds nothing.

**Technically:** any set of columns whose values are unique for every row. It may contain extra columns.

**Example**

| Column set | Unique for every row? | Super key? |
|---|---|---|
| \`{student_id, name}\` | Yes | Yes |
| \`{email, name}\` | Yes | Yes |
| \`{name}\` | No (students 1 and 3 collide) | No |

## 3. Candidate key

**In simple words:** The shortest combination that still works. Remove anything and it stops being unique. Roll number alone works. Email alone works.

**Technically:** a minimal super key. Removing any column breaks uniqueness.

**Example: the drop test**

~~~text
{student_id, name}  unique
  drop name       -> {student_id}  still unique   => name is extra
  drop student_id -> {name}        NOT unique
Result: super key only (not minimal)

{email}  nothing left to drop  => candidate key
~~~

## 4. Primary key

**In simple words:** From the shortlist of candidates, the one the school prints on the ID card. It is the official identifier, it can never be blank, and each table has only one.

**Technically:** the candidate key you choose. It is unique and NOT NULL, one per table. In SQL Server it creates a clustered index by default.

**Example**

~~~sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  email      VARCHAR(100) NOT NULL,
  name       VARCHAR(100) NOT NULL,
  dept_id    INT NULL
);

INSERT INTO students (student_id, email, name) VALUES (2, 'z@x.com', 'Zed');
-- fails: Violation of PRIMARY KEY constraint (id 2 already exists)

INSERT INTO students (student_id, email, name) VALUES (NULL, 'y@x.com', 'Yan');
-- fails: Cannot insert the value NULL into column 'student_id'
~~~

## 5. Alternate key

**In simple words:** The backup identifiers. They are also unique, but they are not the one on the ID card. Email is a backup way to find a student.

**Technically:** a candidate key that was not chosen as primary. Enforce it with \`UNIQUE\`.

**Example**

~~~sql
ALTER TABLE students ADD CONSTRAINT UQ_students_email UNIQUE (email);

INSERT INTO students (student_id, email, name) VALUES (9, 'a@x.com', 'Dup');
-- fails: Violation of UNIQUE KEY constraint 'UQ_students_email'
~~~

## 6. Composite key

**In simple words:** In a theatre, "row C" is not enough and "seat 5" is not enough, because many rows have a seat 5. "Row C + seat 5" is exactly one seat. Two details together make the identifier.

**Technically:** a key made of 2 or more columns.

**Example**

~~~sql
CREATE TABLE enrollments (
  student_id  INT NOT NULL,
  course_id   INT NOT NULL,
  enrolled_on DATE NOT NULL,
  PRIMARY KEY (student_id, course_id)
);

INSERT INTO enrollments VALUES (1, 101, '2026-11-01');  -- ok
INSERT INTO enrollments VALUES (1, 102, '2026-11-01');  -- ok: student 1 appears again
INSERT INTO enrollments VALUES (1, 101, '2026-11-05');  -- fails: same pair twice
~~~

## 7. Foreign key

**In simple words:** A student's form has a "department code" box. The code must exist on the department list, like a library card that must belong to a real member. The foreign key is that box.

**Technically:** a column that references the primary (or unique) key of another table.

**Referential integrity (what it protects).** No orphans. You cannot enrol a student in a department that does not exist, and you cannot delete a department that still has students. By default (\`NO ACTION\`) the delete is blocked. Options such as \`CASCADE\` come in Lesson 2.

**NULL in a foreign key.** A new student who has no department yet. The box is simply blank, and that is allowed. The link is optional.

**Foreign keys need an index.** A phone book is sorted by name. Finding every person in one department with no sorting means reading the whole book. SQL Server and PostgreSQL do not create an index on an FK column for you. MySQL InnoDB does. Without one, joins and parent deletes are slow.

**Example**

~~~sql
CREATE TABLE departments (
  dept_id   INT PRIMARY KEY,
  dept_name VARCHAR(50) NOT NULL UNIQUE
);

ALTER TABLE students
  ADD CONSTRAINT FK_students_dept
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id);

CREATE INDEX IX_students_dept ON students(dept_id);   -- add it yourself
~~~

| Statement | Result |
|---|---|
| Insert a student with dept_id = 2 | OK |
| Insert a student with dept_id = NULL | OK (optional link) |
| Insert a student with dept_id = 99 | Fails: the INSERT statement conflicted with the FOREIGN KEY constraint |
| Delete department 1 (students use it) | Fails: the DELETE statement conflicted with the REFERENCE constraint |

## 8. Surrogate vs natural key

**In simple words:** A **natural** key is a real-world detail, like using your phone number as your hospital ID. It breaks when the number changes. A **surrogate** key is a meaningless token number the hospital gives you. It never changes.

**Technically:** natural: a business value (email, PAN, ISBN). Surrogate: a system-generated number (\`IDENTITY\`, sequence, GUID).

| | Natural key | Surrogate key |
|---|---|---|
| What it is | Real-world value | System-generated number |
| Pros | Meaningful, no extra column | Never changes, small, fast joins |
| Cons | Can change, can be wide, can be reused | No business meaning |

Common practice: a surrogate primary key, plus a \`UNIQUE\` constraint on the natural key.

**Example:** Asha changes her email.

| Design | Tables updated | Rows updated | Risk |
|---|---|---|---|
| Natural PK (email) | students, orders, payments, logs | about 1,200 | Miss one table and the link breaks |
| Surrogate PK (id) | students only | 1 | None |

**Auto-number by database**

| Database | Syntax |
|---|---|
| SQL Server | \`IDENTITY(1,1)\` |
| PostgreSQL | \`GENERATED ALWAYS AS IDENTITY\` |
| MySQL | \`AUTO_INCREMENT\` |
| SQLite | \`INTEGER PRIMARY KEY AUTOINCREMENT\` |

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

**Real scenario:** a daily load brings 1M customers from the CRM into the warehouse. One day the source bug sends customer C-101 twice. With a uniqueness check on the key, the load stops and alerts you. Without it, the dimension table gets 2 rows for C-101, every order joins twice, and the dashboard shows double revenue until someone notices.
`;

export const topics = [
  { id: 'sql-l01', title: 'Keys', level: 'Easy', mins: 8, note: keysNote },
  { id: 'sql-l02', title: 'Constraints', level: 'Easy', mins: 9, note: note02 },
  { id: 'sql-l03', title: 'Normalization A: 1NF, 2NF, 3NF', level: 'Medium', mins: 10, note: note03 },
  { id: 'sql-l04', title: 'Normalization B: BCNF and denormalization', level: 'Medium', mins: 11, note: note04 },
  { id: 'sql-l05', title: 'ER modeling, cardinality, junction tables', level: 'Medium', mins: 12, note: note05 },
  { id: 'sql-l06', title: 'Views and materialized (indexed) views', level: 'Medium', mins: 12, note: note06 },
  { id: 'sql-l07', title: 'Temp tables and table variables', level: 'Medium', mins: 11, note: note07 },
  { id: 'sql-l08', title: 'Stored procedures', level: 'Medium', mins: 13, note: note08 },
  { id: 'sql-l09', title: 'User-defined functions', level: 'Medium', mins: 11, note: note09 },
  { id: 'sql-l10', title: 'Triggers', level: 'Medium', mins: 11, note: note10 },
  { id: 'sql-l11', title: 'Cursors and set-based alternatives', level: 'Medium', mins: 10, note: note11 },
  { id: 'sql-l12', title: 'Phase 1 review', level: 'Medium', mins: 9, note: note12 },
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
    q: 'In students(student_id, email, name), student_id is the primary key and email is also unique and NOT NULL. What is email?',
    options: ['Super key only', 'Alternate key', 'Foreign key', 'Composite key'],
    answer: 1,
    exp: 'email is also unique but is not on the "ID card", so it is the backup (alternate) key.',
  },
  {
    id: 'sql-q3', topic: 'sql-l01',
    q: 'Column A alone uniquely identifies every row. Is {A, B} a candidate key?',
    options: ['Yes, it is unique', 'Yes, it has two columns', 'No, it is not minimal (it is only a super key)', 'Only if B is NOT NULL'],
    answer: 2,
    exp: 'A alone already works, so B is dead weight. That makes {A, B} a super key, not a candidate key.',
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
    q: 'orders.customer_id has a foreign key to customers. Which insert fails?',
    options: ['An order for an existing customer', 'An order with customer_id = NULL (column allows NULL)', 'An order with a customer_id that is not in customers', 'An order for customer 1 on a new date'],
    answer: 2,
    exp: 'You cannot point to a customer that does not exist. A blank (NULL) is fine because nothing is being pointed to.',
  },
  ...q02, ...q03, ...q04, ...q05, ...q06, ...q07, ...q08, ...q09, ...q10, ...q11, ...q12,
];

export const flashcards = [
  { id: 'sql-f1', topic: 'sql-l01', front: 'Super key vs candidate key?', back: 'Super: any unique combination of columns. Candidate: the shortest one, with nothing extra.' },
  { id: 'sql-f2', topic: 'sql-l01', front: 'Primary key vs unique key?', back: 'Primary is the one official ID: only one per table, never blank. Unique can be used many times in a table, and SQL Server allows one blank.' },
  { id: 'sql-f3', topic: 'sql-l01', front: 'Does a foreign key create an index?', back: 'Not in SQL Server or PostgreSQL. You add it yourself, or joins and parent deletes crawl. MySQL InnoDB does it automatically.' },
  { id: 'sql-f4', topic: 'sql-l01', front: 'Are PK and FK enforced in Snowflake, BigQuery and Databricks?', back: 'No. They are only labels there, so your pipeline must check for duplicates itself.' },
  ...f02, ...f03, ...f04, ...f05, ...f06, ...f07, ...f08, ...f09, ...f10, ...f11, ...f12,
];