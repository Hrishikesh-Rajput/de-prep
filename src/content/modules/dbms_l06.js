export const note = `
# Database languages

**In simple words:** Different kinds of commands do different jobs: shape tables, change rows, give permission, or finish a transaction.

## The ChaiKart example

Creating the coupons table, adding a coupon, letting the clerk read it, and undoing a mistake are four kinds of command.

## 1. The groups

| Group | For | Commands |
|---|---|---|
| **DDL** (definition) | structure | CREATE, ALTER, DROP, TRUNCATE |
| **DML** (manipulation) | rows | INSERT, UPDATE, DELETE |
| **DQL** (query) | reading | SELECT |
| **DCL** (control) | permissions | GRANT, REVOKE |
| **TCL** (transaction) | finish or undo | COMMIT, ROLLBACK, SAVEPOINT |

Some books include SELECT in DML.

## 2. DELETE, TRUNCATE, DROP

| | Removes | WHERE allowed |
|---|---|---|
| DELETE | chosen rows | yes |
| TRUNCATE | all rows | no |
| DROP | the table itself | no |

Whether TRUNCATE and DROP can be rolled back depends on the database. SQL Server can, inside a transaction.

## 3. Declarative language

SQL is mostly **declarative**: you state the result, not the steps. The database chooses indexes and join methods.

## 4. Transactions and autocommit

Many tools run in **autocommit** mode: each statement is committed at once. To group statements, start a transaction explicitly.

~~~sql
BEGIN TRANSACTION;
UPDATE stock SET qty = qty - 1 WHERE item = 'Pen';
SAVE TRANSACTION after_stock;
INSERT INTO coupons (code, off) VALUES ('CHAI10', 10);
ROLLBACK TRANSACTION after_stock;
COMMIT;
~~~

This is SQL Server syntax. The stock change is committed and the coupon insert is undone. Other databases write SAVEPOINT and ROLLBACK TO.

## 5. Permissions

- **Least privilege:** give only what the job needs.
- **Roles:** grant to a role such as clerk, then add people to it.
- **WITH GRANT OPTION:** lets the receiver pass the permission on.
- SQL Server also has **DENY**, which overrides a grant in most cases.

## 6. Going deeper: Catalog effects

DDL changes the system catalog, which every query consults, so it often needs a stronger lock than row changes. An ALTER TABLE on a busy table can wait for running queries and make new ones queue behind it.

Plan schema changes with lock timeouts and a quiet window. Permissions are catalog data too, and can be queried to see who has access to what.

## Common mistakes

- Saying TRUNCATE can never be rolled back.
- Running UPDATE without WHERE.

## Interview tip

Compare DELETE, TRUNCATE and DROP.
`;

export const questions = [
  { id: 'dbms-q26', topic: 'dbms-l06', q: "CREATE TABLE coupons is which language?", options: ["DML", "DCL", "DDL", "TCL"], answer: 2, exp: "Correct answer: DDL." },
  { id: 'dbms-q27', topic: 'dbms-l06', q: "GRANT SELECT to the ChaiKart clerk is?", options: ["DDL", "DCL", "DML", "TCL"], answer: 1, exp: "Correct answer: DCL." },
  { id: 'dbms-q28', topic: 'dbms-l06', q: "Which undoes an uncommitted change?", options: ["ROLLBACK", "COMMIT", "REVOKE", "ALTER"], answer: 0, exp: "Correct answer: ROLLBACK." },
  { id: 'dbms-q29', topic: 'dbms-l06', q: "Which removes the table itself?", options: ["DELETE", "TRUNCATE", "UPDATE", "DROP"], answer: 3, exp: "Correct answer: DROP." },
  { id: 'dbms-q30', topic: 'dbms-l06', q: "UPDATE products SET price = 12 is?", options: ["DDL", "DCL", "DML", "TCL"], answer: 2, exp: "Correct answer: DML." },
];

export const flashcards = [
  { id: 'dbms-f21', topic: 'dbms-l06', front: "DDL?", back: "Defines structure: CREATE, ALTER, DROP." },
  { id: 'dbms-f22', topic: 'dbms-l06', front: "DML?", back: "Changes rows: INSERT, UPDATE, DELETE." },
  { id: 'dbms-f23', topic: 'dbms-l06', front: "DCL vs TCL?", back: "Permissions vs commit and rollback." },
  { id: 'dbms-f24', topic: 'dbms-l06', front: "DELETE vs TRUNCATE?", back: "Chosen rows vs all rows." },
];
