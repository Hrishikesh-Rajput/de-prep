export const note = `
# Logging, recovery and backups

**In simple words:** The log is the **diary** of every change. A backup is a **photocopy**. Together they let you rebuild the day of the disaster.

## The ChaiKart example

ChaiKart takes a full backup on Monday night and log backups on Tuesday. At 15:30 someone deletes every order. A point-in-time restore brings them back up to 15:29.

## 1. The transaction log

Every change is recorded with a sequence number (LSN) before the data page is written. The log is used to roll back and to recover.

## 2. Crash recovery

| Phase | Does |
|---|---|
| Analysis | find what was in progress |
| Redo | replay changes not yet in the data files |
| Undo | remove uncommitted changes |

SQL Server 2019 added Accelerated Database Recovery to make this much faster for long transactions.

## 3. Recovery models

| Model | Log backups | Point-in-time restore |
|---|---|---|
| SIMPLE | none | no |
| FULL | required | yes |
| BULK_LOGGED | required | limited |

**Trap:** in FULL without log backups, the log keeps growing.

~~~sql
SELECT name, recovery_model_desc, log_reuse_wait_desc FROM sys.databases;
~~~

## 4. Backup types

| Type | Contains |
|---|---|
| Full | the whole database |
| Differential | changes since the last full |
| Log | log records since the last log backup |

~~~sql
BACKUP DATABASE shop TO DISK = 'D:\\bk\\shop_full.bak' WITH CHECKSUM;
BACKUP LOG shop TO DISK = 'D:\\bk\\shop_log.trn' WITH CHECKSUM;
~~~

## 5. Restore order

Full, then the latest differential, then each log in order, ending at the moment you want.

~~~sql
RESTORE DATABASE shop FROM DISK = 'D:\\bk\\shop_full.bak' WITH NORECOVERY;
RESTORE LOG shop FROM DISK = 'D:\\bk\\shop_log.trn'
  WITH STOPAT = '2026-12-01 10:14:00', RECOVERY;
~~~

If the damaged database is still readable, back up the **tail of the log** first.

## 6. RPO and RTO

| Term | Question |
|---|---|
| RPO | how much data may we lose? |
| RTO | how long may we be down? |

Log backups every 15 minutes mean about 15 minutes of possible loss.

## 7. Test your restores

A backup you never restored is only a hope. RESTORE VERIFYONLY checks the file, not that your whole recovery works.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Delta and cloud |
|---|---|---|---|---|
| Point in time | log backups | WAL archiving | binary logs | time travel within retention; managed backups |

## 8. Going deeper: The log must be managed

In the full recovery model, log records stay until a log backup has taken them. Without log backups the log file keeps growing and can fill the disk, which stops all writes.

A backup that has never been restored is only a hope. Restore to a separate server on a schedule, measure how long it takes, and compare that with the recovery time you promised.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:backup-explorer}}

## Common mistakes

- FULL model with no log backups.
- Backups on the same disk as the data.
- Never testing a restore.
- Treating replicas as backups.

## Interview tip

"Someone deleted a table at 10:15. How do you recover?" Restore full and logs to a copy, stop just before 10:15, then copy the data back.

## Recap in simple words

1. The **log** records everything.
2. **Full, differential, log** backups.
3. **FULL** model allows point in time.
4. Set **RPO and RTO** first.
5. **Test** restores.

## Why: where this is used in production

| Where | How |
|---|---|
| **Human error** | Restore to the minute before a bad DELETE. |
| **Ransomware** | Offline or immutable backups save the company. |
| **Audits** | Proof of tested recovery. |
| **Pipelines** | Reload windows depend on source recovery. |

**Real scenario:** Someone at ChaiKart ran a DELETE on orders without WHERE at 10:15. A restore to 10:14 on a copy brought back every row, because log backups ran every 15 minutes and had been tested.
`;

export const questions = [
  { id: 'sql-q111', topic: 'sql-l23', q: 'Which recovery model lets ChaiKart restore to a point in time with log backups?', options: ['SIMPLE', 'FULL', 'TEMPORARY', 'READONLY'], answer: 1, exp: 'SIMPLE has no log backups.' },
  { id: 'sql-q112', topic: 'sql-l23', q: 'ChaiKart\'s differential backup contains the changes since what?', options: ['The last log backup', 'The database was created', 'Yesterday noon', 'The last full backup'], answer: 3, exp: 'It grows until the next full backup.' },
  { id: 'sql-q113', topic: 'sql-l23', q: 'ChaiKart sets an RPO of 5 minutes. What does RPO describe?', options: ['How long downtime may last', 'The page size', 'How much data loss is acceptable', 'The index depth'], answer: 2, exp: 'RTO is the acceptable downtime.' },
  { id: 'sql-q114', topic: 'sql-l23', q: 'ChaiKart\'s log keeps growing in the FULL model. What is a common cause?', options: ['No log backups', 'Too many views', 'A small table', 'Using SELECT'], answer: 0, exp: 'Log space cannot be reused until it is backed up.' },
  { id: 'sql-q115', topic: 'sql-l23', q: 'How does ChaiKart know that a backup works?', options: ['Look at the file name', 'Check its size once', 'Trust the schedule', 'Restore it and check'], answer: 3, exp: 'Only a real restore proves recovery.' },
];

export const flashcards = [
  { id: 'sql-f89', topic: 'sql-l23', front: 'Three crash recovery phases?', back: 'Analysis, redo, undo. (ChaiKart: restoring the deleted orders.)' },
  { id: 'sql-f90', topic: 'sql-l23', front: 'Restore order?', back: 'Full, latest differential, then logs in order. (ChaiKart: restoring the deleted orders.)' },
  { id: 'sql-f91', topic: 'sql-l23', front: 'RPO vs RTO?', back: 'RPO: data you may lose. RTO: time you may be down. (ChaiKart: restoring the deleted orders.)' },
  { id: 'sql-f92', topic: 'sql-l23', front: 'Why back up the log tail?', back: 'To keep changes made since the last log backup. (ChaiKart: restoring the deleted orders.)' },
];
