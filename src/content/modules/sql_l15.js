export const note = `
# Transactions, isolation and locking

**In simple words:** A transaction is a **sealed envelope** of changes: all of it arrives, or none of it. Isolation decides how much others can peek while you are still sealing it.

Example: ChaiKart wallets(wallet_id, owner, balance). Asha has 1000, Ravi has 500.

## The ChaiKart example

Asha is checking out a pen while Ravi cancels order 102. Asha's session locks the pen stock and wants the order; Ravi's locks the order and wants the stock. That is a deadlock, and one of them is rolled back.

## 1. ACID

| Letter | Meaning | Simple words |
|---|---|---|
| Atomicity | all or nothing | no half transfer |
| Consistency | rules still hold | no broken constraints |
| Isolation | concurrent work is separated | no seeing half-done work |
| Durability | committed stays | survives a crash |

~~~sql
SET XACT_ABORT ON;
BEGIN TRAN;
  UPDATE dbo.wallets SET balance = balance - 100 WHERE wallet_id = 1;
  UPDATE dbo.wallets SET balance = balance + 100 WHERE wallet_id = 2;
COMMIT;
~~~

## 2. The read problems

| Problem | What happens |
|---|---|
| **Dirty read** | you read a change that is later rolled back |
| **Non-repeatable read** | the same row reads differently the second time |
| **Phantom read** | new rows appear in the same range |
| **Lost update** | two writers overwrite each other |

## 3. Isolation levels

| Level | Dirty | Non-repeatable | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | possible | possible | possible |
| **READ COMMITTED** (default) | no | possible | possible |
| REPEATABLE READ | no | no | possible |
| SERIALIZABLE | no | no | no |
| SNAPSHOT | no | no | no |

~~~sql
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
~~~

## 4. Locks

**In simple words:** A "reading" sign lets others read too. A "writing" sign keeps everyone out.

| Lock | Used for | Works with another |
|---|---|---|
| Shared (S) | reading | shared, update |
| Update (U) | about to change | shared |
| Exclusive (X) | changing | nothing |

Locks can be on a row, page or table. Many row locks (around 5,000 in one statement) may **escalate** to a table lock.

## 5. Row versioning

**In simple words:** Readers get a **photo** of the last committed data, so they do not wait for writers.

- **READ_COMMITTED_SNAPSHOT**: each statement sees a photo. It is the default in Azure SQL Database.
- **SNAPSHOT**: the whole transaction sees one photo. Changing a row someone else already changed fails with error 3960.

Versions are usually kept in tempdb.

## 6. Blocking and deadlocks

**Blocking:** one session waits for another. It ends when the first commits.

**Deadlock:** two sessions each wait for the other. SQL Server kills one (error 1205).

| Session A | Session B |
|---|---|
| locks wallet 1 | locks wallet 2 |
| wants wallet 2 (waits) | wants wallet 1 (waits) |

**Prevent:** touch tables and rows in the same order, keep transactions short, index the WHERE columns, and **retry** the victim.

## 7. NOLOCK is not free

NOLOCK means READ UNCOMMITTED. You can read rolled-back data, miss rows or read rows twice. Prefer row versioning.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL InnoDB | Warehouses and Delta |
|---|---|---|---|---|
| Default | READ COMMITTED | READ COMMITTED | REPEATABLE READ | snapshot-style |
| Versioning | optional | always (MVCC) | MVCC | Delta: optimistic concurrency |

## 8. Going deeper: Keeping transactions short

Locks are held while the transaction is open, so never wait for a person or a slow remote call inside one. Touch tables in the same order everywhere to reduce deadlocks, and index the columns used to find rows so fewer rows are locked.

A deadlock victim is normal in a busy system. The application should retry the whole transaction, not just the failed statement.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:tran-explorer}}

## Common mistakes

- Holding a transaction open while waiting for a user or an API.
- Using NOLOCK everywhere.
- No retry for deadlocks.
- Forgetting to commit.
- Choosing SERIALIZABLE without need.

## Interview tip

"What is the default isolation level and what can still go wrong?" READ COMMITTED: no dirty reads, but rows can change or appear between two reads.

## Recap in simple words

1. A **transaction** is all or nothing.
2. **ACID** is the promise.
3. **Isolation levels** trade safety for concurrency.
4. **Locks** block; **versions** let readers continue.
5. **Deadlocks**: same order, short work, retry.

## Why: where this is used in production

| Where | How |
|---|---|
| **Payments and stock** | No money or items lost halfway. |
| **Loads** | Publish a batch in one transaction so reports never see half. |
| **Reporting on live systems** | Row versioning stops reports blocking writers. |
| **Orchestration** | Retry deadlock victims automatically. |

**Real scenario:** ChaiKart's morning sales dashboard blocked checkout. Turning on READ_COMMITTED_SNAPSHOT let the dashboard read the last committed orders without waiting.
`;

export const questions = [
  { id: 'sql-q71', topic: 'sql-l15', q: 'A report reads Asha\'s order, which is then rolled back. What is that called?', options: ['Phantom read', 'Deadlock', 'Dirty read', 'Non-repeatable read'], answer: 2, exp: 'The data you read never officially existed.' },
  { id: 'sql-q72', topic: 'sql-l15', q: 'What is the default isolation level on ChaiKart\'s SQL Server database?', options: ['READ COMMITTED', 'READ UNCOMMITTED', 'SERIALIZABLE', 'SNAPSHOT'], answer: 0, exp: 'READ COMMITTED prevents dirty reads.' },
  { id: 'sql-q73', topic: 'sql-l15', q: 'ChaiKart\'s checkout saves an order and stock together. What does the A in ACID mean?', options: ['Always fast', 'Automatic backup', 'Access control', 'All or nothing'], answer: 3, exp: 'Atomicity: the whole transaction happens or none of it.' },
  { id: 'sql-q74', topic: 'sql-l15', q: 'Asha\'s checkout and Ravi\'s cancellation keep deadlocking. How do you reduce it?', options: ['Make transactions longer', 'Access objects in the same order and keep transactions short', 'Remove all indexes', 'Never commit'], answer: 1, exp: 'A consistent order prevents circular waiting, and short transactions hold locks briefly.' },
  { id: 'sql-q75', topic: 'sql-l15', q: 'ChaiKart turns on READ_COMMITTED_SNAPSHOT. What do readers get?', options: ['Dirty data', 'Exclusive locks', 'No results during writes', 'The last committed version without waiting for writers'], answer: 3, exp: 'Row versions let readers continue while writers work.' },
];

export const flashcards = [
  { id: 'sql-f57', topic: 'sql-l15', front: 'ACID?', back: 'Atomicity, Consistency, Isolation, Durability. (ChaiKart: Asha\'s checkout and Ravi\'s cancellation.)' },
  { id: 'sql-f58', topic: 'sql-l15', front: 'Dirty, non-repeatable, phantom?', back: 'Dirty: uncommitted data. Non-repeatable: a row changes. Phantom: new rows appear. (ChaiKart: Asha\'s checkout and Ravi\'s cancellation.)' },
  { id: 'sql-f59', topic: 'sql-l15', front: 'Blocking vs deadlock?', back: 'Blocking waits and ends. Deadlock is a circle; one session is killed (1205). (ChaiKart: Asha\'s checkout and Ravi\'s cancellation.)' },
  { id: 'sql-f60', topic: 'sql-l15', front: 'Why avoid NOLOCK?', back: 'It can read rolled-back data and miss or repeat rows. (ChaiKart: Asha\'s checkout and Ravi\'s cancellation.)' },
];
