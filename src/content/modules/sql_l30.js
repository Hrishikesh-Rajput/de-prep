export const note = `
# Monitoring and maintenance

**In simple words:** A car dashboard and its service schedule. Watch the gauges, and change the oil before the engine fails.

## The ChaiKart example

At 2 a.m. ChaiKart's nightly load is stuck. The server shows session 61 blocked by session 55, which left a transaction open since 01:10.

## 1. What to watch

| Signal | Why |
|---|---|
| CPU, memory, disk latency | resource pressure |
| Wait statistics | what queries wait for |
| Blocking and deadlocks | concurrency problems |
| Log and disk space | outages if full |
| Job and backup failures | silent risk |

## 2. Tools

~~~sql
SELECT session_id, status, wait_type, blocking_session_id
FROM sys.dm_exec_requests
WHERE blocking_session_id <> 0;
~~~

Query Store keeps query history. Extended Events records chosen events. Cloud services add metrics and alerts.

## 3. The loop

{{diagram:mon-cycle}}

## 4. Follow the wait

{{diagram:mon-waits}}

## 5. Maintenance

~~~sql
DBCC CHECKDB ('shop') WITH NO_INFOMSGS;
ALTER INDEX IX_orders_date ON dbo.orders REORGANIZE;
UPDATE STATISTICS dbo.orders;
~~~

{{diagram:mon-maint}}

Rebuilding every index every night often costs more than it helps.

## 6. Going deeper: Baselines

A number means little without knowing what is normal. Record typical reads, waits, file growth and job duration, so a change stands out.

Alert on symptoms users feel, such as slow queries, failed jobs and low disk space. Keep lower-level counters for diagnosis. Review the most expensive queries regularly; a few usually account for most of the load.

## Common mistakes

- Alerts nobody reads.
- No baseline, so nothing looks unusual.
- Never running an integrity check.
- Restarting the server before collecting evidence.

## Interview tip

"The database is slow right now." Check active requests and blocking, then waits, then recent changes.

## Recap in simple words

1. **Measure** and keep a baseline.
2. **Alert** an owner.
3. **Waits** point to the cause.
4. **Maintain**: backups, checks, statistics.
5. Fix **one** thing and verify.

## Why: where this is used in production

| Where | How |
|---|---|
| **On call** | Alerts and runbooks. |
| **Pipelines** | Duration and row-count trends catch problems early. |
| **Capacity** | Growth charts drive upgrades. |

**Real scenario:** ChaiKart's transaction log filled the disk at night because log backups had silently failed for two days. An alert on job failure now catches it in minutes.
`;

export const questions = [
  { id: 'sql-q146', topic: 'sql-l30', q: 'ChaiKart\'s load is slow. What do wait statistics tell you?', options: ['User passwords', 'The table design', 'What queries are waiting for', 'The price of storage'], answer: 2, exp: 'They point to the bottleneck.' },
  { id: 'sql-q147', topic: 'sql-l30', q: 'Session 61 shows blocking_session_id = 55. What does a non-zero value mean?', options: ['The request is blocked by that session', 'The backup succeeded', 'An index is unused', 'The query finished'], answer: 0, exp: 'Find the head of the blocking chain.' },
  { id: 'sql-q148', topic: 'sql-l30', q: 'Which command checks the integrity of ChaiKart\'s database?', options: ['UPDATE STATISTICS', 'TRUNCATE', 'GRANT', 'DBCC CHECKDB'], answer: 3, exp: 'It detects corruption.' },
  { id: 'sql-q149', topic: 'sql-l30', q: 'Why does ChaiKart keep a performance baseline?', options: ['To delete old data', 'To know what is unusual', 'To avoid backups', 'To disable alerts'], answer: 1, exp: 'Without normal values you cannot judge abnormal ones.' },
  { id: 'sql-q150', topic: 'sql-l30', q: 'What should every ChaiKart alert have?', options: ['A random colour', 'No threshold', 'A hidden channel', 'An owner who acts'], answer: 3, exp: 'Unowned alerts get ignored.' },
];

export const flashcards = [
  { id: 'sql-f117', topic: 'sql-l30', front: 'Name key signals to monitor.', back: 'CPU, disk latency, waits, blocking, space, job failures. (ChaiKart: the stuck 2 a.m. load.)' },
  { id: 'sql-f118', topic: 'sql-l30', front: 'Reorganize vs rebuild?', back: 'Lighter in-place tidy vs building the index again. (ChaiKart: the stuck 2 a.m. load.)' },
  { id: 'sql-f119', topic: 'sql-l30', front: 'What is a runbook?', back: 'Written steps for handling a known alert. (ChaiKart: the stuck 2 a.m. load.)' },
  { id: 'sql-f120', topic: 'sql-l30', front: 'First look when slow now?', back: 'Active requests and blocking. (ChaiKart: the stuck 2 a.m. load.)' },
];
