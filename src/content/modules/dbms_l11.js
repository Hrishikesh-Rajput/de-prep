export const note = `
# Recovery

**In simple words:** The database writes down what it is about to do. After a crash it finishes what was promised and removes what was not.

## The ChaiKart example

T1 saved order 104 and committed. T2 was reducing stock and had not committed. Then the power failed.

## 1. Write-ahead logging

The log record reaches disk **before** the changed data page.

## 2. After a crash

| Transaction | Action |
|---|---|
| committed | **redo** its changes |
| not committed | **undo** its changes |

## 3. Checkpoint

A checkpoint flushes changed pages so recovery does not have to start from the beginning of time.

## 4. Update styles

| Style | Data written before commit | Needs |
|---|---|---|
| Deferred | no | redo |
| Immediate | possibly | undo and redo |

## 5. Backups

A log handles crashes. Losing the disk needs a backup.

## 6. Kinds of failure

| Failure | Example | Fix |
|---|---|---|
| Transaction | a constraint is broken | roll back that transaction |
| System | power cut | recover from the log |
| Media | disk is destroyed | restore a backup, then replay logs |

## 7. What a log record holds

Transaction id, item changed, old value and new value. The old value allows undo, the new value allows redo.

## 8. ARIES in three phases

Many database systems follow ideas from the ARIES method.

1. **Analysis:** find which transactions were active and which pages may be stale.
2. **Redo:** repeat history so pages match the log.
3. **Undo:** reverse the transactions that never committed.

## 9. Steal and force

Most systems use **steal** (uncommitted pages may reach disk, so undo is needed) and **no-force** (pages need not be written at commit, so redo is needed).

## 10. Backups

- **Full:** everything.
- **Differential:** changes since the last full backup.
- **Log:** the log records since the previous log backup.

**RPO** is how much data you may lose. **RTO** is how long recovery may take.

## 11. Going deeper: Why the log comes first

Writing to the log is a sequential append, which is much faster than updating scattered data pages. At commit only the log must reach stable storage; pages can follow later.

Recovery must itself survive a crash. Undo actions are logged as compensation records, so if the server fails during recovery it continues instead of undoing the same change twice.

## Common mistakes

- Thinking commit writes all data pages at once. It forces the log.

## Interview tip

Explain redo and undo with one committed and one uncommitted transaction.
`;

export const questions = [
  { id: 'dbms-q51', topic: 'dbms-l11', q: "T1 committed before the crash. What does recovery do?", options: ["Undo it", "Ignore the log", "Ask the user", "Redo it"], answer: 3, exp: "Correct answer: Redo it." },
  { id: 'dbms-q52', topic: 'dbms-l11', q: "T2 had not committed. What does recovery do?", options: ["Redo it", "Commit it", "Undo it", "Copy it twice"], answer: 2, exp: "Correct answer: Undo it." },
  { id: 'dbms-q53', topic: 'dbms-l11', q: "Write-ahead logging means?", options: ["Data is written before the log", "The log is written before the data page", "No log is kept", "Logs are written yearly"], answer: 1, exp: "Correct answer: The log is written before the data page." },
  { id: 'dbms-q54', topic: 'dbms-l11', q: "Why take a checkpoint?", options: ["To shorten recovery", "To encrypt rows", "To add indexes", "To remove keys"], answer: 0, exp: "Correct answer: To shorten recovery." },
  { id: 'dbms-q55', topic: 'dbms-l11', q: "ChaiKart's disk is destroyed. What is needed?", options: ["Only a checkpoint", "Only an index", "A view", "A backup"], answer: 3, exp: "Correct answer: A backup." },
];

export const flashcards = [
  { id: 'dbms-f41', topic: 'dbms-l11', front: "WAL?", back: "Log first, data later." },
  { id: 'dbms-f42', topic: 'dbms-l11', front: "Redo vs undo?", back: "Reapply committed work vs remove uncommitted work." },
  { id: 'dbms-f43', topic: 'dbms-l11', front: "Checkpoint?", back: "A point that limits how much log recovery reads." },
  { id: 'dbms-f44', topic: 'dbms-l11', front: "Deferred update?", back: "No data written before commit, so no undo." },
];
