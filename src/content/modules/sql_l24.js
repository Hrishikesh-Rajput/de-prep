export const note = `
# High availability and disaster recovery

**In simple words:** **HA** is a spare tyre: you keep driving after a small problem. **DR** is a second car in another city, for when the garage burns down.

## The ChaiKart example

ChaiKart keeps a second server. With synchronous commit a failover loses no order; with asynchronous commit the newest order may be missing.

## 1. HA vs DR

| | High availability | Disaster recovery |
|---|---|---|
| Handles | server or zone failure | site or region loss |
| Switch | fast, often automatic | slower, often a decision |
| Distance | near | far |

## 2. What the nines mean

| Availability | Downtime per year |
|---|---|
| 99% | about 3.7 days |
| 99.9% | about 8.8 hours |
| 99.99% | about 53 minutes |

## 3. SQL Server options

| Option | Protects | Notes |
|---|---|---|
| Failover cluster instance | the server | shared storage, one copy of data |
| Always On availability group | selected databases | full copies on replicas |
| Log shipping | a database | simple, delayed, manual switch |
| Replication | selected tables | for distributing data, not mainly HA |

## 4. Synchronous vs asynchronous

**In simple words:** Synchronous waits for the spare to say "got it". Asynchronous does not wait.

| Mode | Data loss on failover | Cost |
|---|---|---|
| Synchronous | none for synchronized replicas | slower commits |
| Asynchronous | possible | fast, good over distance |

Automatic failover needs synchronous replicas and a cluster that detects failure.

## 5. Connecting

Apps connect to a **listener** name, so they do not change after a failover. They should still **retry**.

## 6. Replicas are not backups

A bad DELETE is copied to every replica within moments. You still need backups (Lesson 23).

## 7. Cloud

Azure SQL offers zone redundancy for HA, and geo-replication or failover groups for DR. Check the service's stated RPO and RTO, and test a failover.

## 8. Going deeper: Failover is also an application problem

The database can move to another server in seconds while applications still hold broken connections. They should connect through a listener or stable name, retry with backoff and make writes safe to repeat.

Rehearse the failover. Note who decides, how data loss is judged with asynchronous copies, and how the old primary returns without accepting writes.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:ha-explorer}}

## Common mistakes

- Never testing failover.
- Logins and jobs missing on the secondary.
- Apps that do not retry.
- Synchronous replicas across a long distance.
- Calling a replica a backup.

## Interview tip

Start from **RPO and RTO**, then choose the technology and state what it costs.

## Recap in simple words

1. **HA** keeps running; **DR** recovers a site.
2. **Sync** loses nothing but waits.
3. **Async** is fast but may lose data.
4. Use a **listener** and retries.
5. **Test** and still **back up**.

## Why: where this is used in production

| Where | How |
|---|---|
| **Payments** | Synchronous replicas in nearby zones. |
| **Global apps** | Asynchronous copy in another region. |
| **Reporting** | Read from a secondary to spare the primary. |
| **Pipelines** | Jobs retry and resume after a failover. |

**Real scenario:** ChaiKart's failover worked, but the nightly jobs did not run because they existed only on the old primary. The team now scripts logins and jobs to every replica and rehearses quarterly.
`;

export const questions = [
  { id: 'sql-q116', topic: 'sql-l24', q: 'Which commit mode stops ChaiKart losing orders on a synchronized replica?', options: ['Asynchronous', 'Nightly copy', 'Manual export', 'Synchronous'], answer: 3, exp: 'The commit waits until the replica has hardened the log.' },
  { id: 'sql-q117', topic: 'sql-l24', q: 'Why is ChaiKart\'s replica not a backup?', options: ['It has no disk', 'It cannot be read', 'Mistakes are copied to it too', 'It is always older by a year'], answer: 2, exp: 'A DELETE replicates; only backups let you go back.' },
  { id: 'sql-q118', topic: 'sql-l24', q: 'ChaiKart promises 99.9% uptime. About how much downtime per year is that?', options: ['8.8 hours', '53 minutes', '3.7 days', '5 seconds'], answer: 0, exp: 'Each extra nine cuts downtime about ten times.' },
  { id: 'sql-q119', topic: 'sql-l24', q: 'What lets ChaiKart\'s app keep the same server name after a failover?', options: ['A trigger', 'A view', 'A cursor', 'A listener'], answer: 3, exp: 'The listener points to the current primary.' },
  { id: 'sql-q120', topic: 'sql-l24', q: 'Which option fits ChaiKart\'s disaster recovery in a far region?', options: ['Synchronous replica on the same server', 'Asynchronous replication', 'A temp table', 'A single disk'], answer: 1, exp: 'Async does not make every commit wait for a distant site.' },
];

export const flashcards = [
  { id: 'sql-f93', topic: 'sql-l24', front: 'HA vs DR?', back: 'HA keeps service through local failures. DR restores it after losing a site. (ChaiKart: the shop\'s second server.)' },
  { id: 'sql-f94', topic: 'sql-l24', front: 'Sync vs async?', back: 'Sync: no loss, slower. Async: faster, may lose data. (ChaiKart: the shop\'s second server.)' },
  { id: 'sql-f95', topic: 'sql-l24', front: 'FCI vs availability group?', back: 'FCI protects the instance with shared storage. AG keeps database copies. (ChaiKart: the shop\'s second server.)' },
  { id: 'sql-f96', topic: 'sql-l24', front: '99.99% downtime per year?', back: 'About 53 minutes. (ChaiKart: the shop\'s second server.)' },
];
