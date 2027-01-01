export const note = `
# Database DevOps and schema change

**In simple words:** Change the engine while the car is moving, with a written checklist and a way to recover.

## The ChaiKart example

ChaiKart wants an email column on customers. The script is reviewed, built and tested before production. Dropping the name column fails the tests, because invoices still read it.

## 1. Everything in Git

Tables, views, procedures and migration scripts are code. Review them like code.

## 2. The delivery loop

{{diagram:ops-cycle}}

## 3. Migrations

~~~sql
-- V042__add_email.sql
ALTER TABLE dbo.customers ADD email VARCHAR(200) NULL;
~~~

A migration tool records which scripts have run, so each runs once and in order.

{{diagram:ops-style}}

## 4. Changes without downtime

**In simple words:** Build the new bridge before removing the old one.

{{diagram:ops-expand}}

~~~sql
CREATE INDEX IX_orders_date ON dbo.orders(order_date) WITH (ONLINE = ON);
~~~

ONLINE index builds depend on the SQL Server edition or Azure service.

## 5. Rollback or roll forward

Dropping a column cannot be undone by a script. Prefer additive changes and fix forward. Keep a tested backup.

## 6. Testing

Apply migrations to a copy with realistic volume. A change instant on 100 rows may lock for minutes on 100 million.

## 7. Going deeper: Expand and contract

To rename a column without downtime, add the new column, write to both, copy old values, move readers across, then remove the old column in a later release. At every step the previous application version still works.

Large data changes should run in batches so locks stay short and progress can resume after a failure.

## Common mistakes

- Manual changes in production (schema drift).
- Renaming a column that apps still use.
- Backfilling millions of rows in one transaction.
- No test of the migration itself.

## Interview tip

Explain expand and contract with a column rename.

## Recap in simple words

1. Schema is **code**.
2. **Migrations** run once, in order.
3. **Expand, migrate, contract.**
4. Test with real **volume**.
5. Have a **way back**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Frequent releases** | Automated, reviewed schema changes. |
| **24/7 systems** | Online changes. |
| **Data platforms** | Pipelines deploy the same objects to dev, test and production. |

**Real scenario:** A ChaiKart developer renamed a customers column directly and three reports broke. With expand and contract, both names work until every reader has moved.
`;

export const questions = [
  { id: 'sql-q141', topic: 'sql-l29', q: 'ChaiKart\'s production customers table differs from Git. What is this called?', options: ['A slow query', 'A backup type', 'An index rebuild', 'Environments differ because of untracked changes'], answer: 3, exp: 'Manual edits make production differ from Git.' },
  { id: 'sql-q142', topic: 'sql-l29', q: 'ChaiKart renames a column safely. What is the first step of expand and contract?', options: ['Drop the old column', 'Stop all users', 'Add the new structure while keeping the old', 'Delete the data'], answer: 2, exp: 'Both old and new apps keep working.' },
  { id: 'sql-q143', topic: 'sql-l29', q: 'Why does ChaiKart backfill the new email column in batches?', options: ['To keep locks and log small', 'To lose data', 'To skip testing', 'To disable indexes'], answer: 0, exp: 'Short transactions let others work.' },
  { id: 'sql-q144', topic: 'sql-l29', q: 'What does a migration tool mainly ensure for ChaiKart\'s schema?', options: ['Queries never fail', 'No backups are needed', 'Data is always encrypted', 'Each script runs once and in order'], answer: 3, exp: 'It keeps a history of applied versions.' },
  { id: 'sql-q145', topic: 'sql-l29', q: 'Which change to ChaiKart\'s database is hardest to undo?', options: ['Adding a nullable column', 'Dropping a column', 'Adding a view', 'Granting SELECT'], answer: 1, exp: 'The data is gone unless restored from backup.' },
];

export const flashcards = [
  { id: 'sql-f113', topic: 'sql-l29', front: 'Migration vs state based?', back: 'Ordered change scripts vs a desired end state compared by a tool. (ChaiKart: adding email to customers.)' },
  { id: 'sql-f114', topic: 'sql-l29', front: 'Expand and contract?', back: 'Add new, move data and users, then remove old. (ChaiKart: adding email to customers.)' },
  { id: 'sql-f115', topic: 'sql-l29', front: 'What is CI for databases?', back: 'Building and testing the schema automatically on each change. (ChaiKart: adding email to customers.)' },
  { id: 'sql-f116', topic: 'sql-l29', front: 'Rollback vs roll forward?', back: 'Undo the change vs release a fix. (ChaiKart: adding email to customers.)' },
];
