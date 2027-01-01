export const note = `
# Keeping a copy in step

**In simple words:** Stream every change from the source and apply it to the copy.

## The ChaiKart example

The warehouse should lag the shop by under a minute.

## 1. Design

~~~text
database log -> capture -> stream (keyed by primary key) -> apply -> target
~~~

## 2. Decisions

| Topic | Choice |
|---|---|
| order | key by primary key |
| first load | snapshot plus log position |
| apply | merge latest per key in small batches |
| deletes | mark or remove |
| schema change | registry and alerts |

## 3. Recovery

Restart from saved position. If the log is gone, snapshot again.

## 4. Checking

Compare counts and checksums on a schedule.

## 5. Lag

Measure source change time against apply time and alert.

## In more depth

**Snapshot consistency.** The snapshot must match a log position, so changes made during the copy are neither missed nor applied twice wrongly.

**Idempotent apply.** Keep the source position on each target row and ignore older changes, so replaying is safe.

**Large transactions** arrive as a burst. Partial application can show a state that never existed in the source; say whether readers can accept that.

## Common mistakes

- Applying one change at a time to a warehouse.
- No reconciliation.

## Interview tip

Cover order, duplicates, deletes and first load.
`;

export const questions = [
  { id: 'sys-q36', topic: 'sys-l08', q: "Keying by primary key keeps?", options: ["Data encrypted", "Changes of a row in order", "All rows together", "No partitions"], answer: 1, exp: "Changes to one row go to one partition, which keeps order." },
  { id: 'sys-q37', topic: 'sys-l08', q: "First load needs?", options: ["Only new changes", "Snapshot and log position", "A dashboard", "Manual typing"], answer: 1, exp: "The copy and the change stream must join without a gap." },
  { id: 'sys-q38', topic: 'sys-l08', q: "Warehouse apply should be?", options: ["Merged in small batches", "One statement per change", "Never applied", "Appended blindly"], answer: 0, exp: "Batches use the warehouse far better than single row statements." },
  { id: 'sys-q39', topic: 'sys-l08', q: "Lag is measured as?", options: ["Row count", "Column count", "Disk size", "Apply time minus change time"], answer: 3, exp: "It shows how far the target is behind the source." },
  { id: 'sys-q40', topic: 'sys-l08', q: "If the needed log is gone?", options: ["Continue silently", "Ignore", "Snapshot again", "Delete source"], answer: 2, exp: "The missed changes cannot be recovered, so start from a fresh copy." },
];

export const flashcards = [
  { id: 'sys-f29', topic: 'sys-l08', front: "Capture?", back: "Read the log." },
  { id: 'sys-f30', topic: 'sys-l08', front: "Apply?", back: "Merge to target." },
  { id: 'sys-f31', topic: 'sys-l08', front: "Lag?", back: "How far behind." },
  { id: 'sys-f32', topic: 'sys-l08', front: "Reconcile?", back: "Compare both." },
];
