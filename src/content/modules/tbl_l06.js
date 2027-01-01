export const note = `
# Vacuum

**In simple words:** Delete files the table no longer needs, after waiting long enough.

## The ChaiKart example

Weeks of updates and compaction left many unused files, and the storage bill grew.

## 1. What is removed

~~~sql
VACUUM sales;                     -- Delta, default retention 7 days
VACUUM sales RETAIN 168 HOURS;
~~~

Files that the current table no longer references and that are older than the retention are deleted.

In Iceberg, expiring old snapshots (expire_snapshots) serves a similar purpose.

## 2. The trade-off

Longer retention keeps more history and costs more. Shorter retention saves money and limits time travel.

## 3. Safety

A very short retention can delete files that a long query or an in-progress write still needs. Delta blocks this unless a safety check is disabled.

## 4. Going deeper: Dry run and long jobs

VACUUM with DRY RUN lists what would be removed, which is worth doing before changing retention.

Streaming readers that fall behind also need old files. Set retention longer than the longest query and longer than the longest outage from which a consumer should recover without rebuilding.

## 5. In more depth: Planning retention

Think of retention as the answer to three questions: how far back might someone need to undo a mistake, how long does the slowest reader run, and what do legal rules require to be removed and by when.

The first two push towards longer retention, the third towards shorter for personal data. Write the chosen value down per table instead of accepting the default everywhere.

Removing a customer completely takes three steps: delete the rows, rewrite any files that only mark them as deleted, then vacuum after the retention period. Copies made elsewhere, such as exports and clones, need their own handling.

ChaiKart keeps sales history for 30 days to recover mistakes, but processes deletion requests promptly on the customer table.

## In more depth

**What silver decides.** This is where meaning is fixed: one row per order, amounts in one currency, times in one zone, statuses from a known list. Document these rules, since every report depends on them.

**History.** Bronze grows by appending. Silver often holds the current state, sometimes with history. Gold holds what a question needs, such as one row per day and city.

**Do not over layer.** A tiny reference table may go straight from source to silver. Each extra copy costs storage, time and one more thing that can be stale.

## Common mistakes

- Running VACUUM with zero retention.
- Deleting personal data and forgetting the old files still contain it until vacuumed.

## Interview tip

State the link between VACUUM and time travel.
`;

export const questions = [
  { id: 'tbl-q26', topic: 'tbl-l06', q: "Default Delta VACUUM retention?", options: ["1 hour", "7 days", "1 year", "0 seconds"], answer: 1, exp: "Correct answer: 7 days." },
  { id: 'tbl-q27', topic: 'tbl-l06', q: "VACUUM deletes?", options: ["Old unreferenced files", "Current data", "The log folder only", "The schema"], answer: 0, exp: "Correct answer: Old unreferenced files." },
  { id: 'tbl-q28', topic: 'tbl-l06', q: "Effect on time travel?", options: ["History grows", "None ever", "Creates backups", "Older versions become unreadable"], answer: 3, exp: "Correct answer: Older versions become unreadable." },
  { id: 'tbl-q29', topic: 'tbl-l06', q: "Why is zero retention risky?", options: ["It is too slow to matter", "It adds rows", "It renames columns", "Running readers or writers may need the files"], answer: 3, exp: "Correct answer: Running readers or writers may need the files." },
  { id: 'tbl-q30', topic: 'tbl-l06', q: "After a DELETE, personal data remains?", options: ["Nowhere instantly", "Only in RAM", "In old files until vacuumed", "In the column name"], answer: 2, exp: "Correct answer: In old files until vacuumed." },
];

export const flashcards = [
  { id: 'tbl-f21', topic: 'tbl-l06', front: "VACUUM?", back: "Remove unused old files." },
  { id: 'tbl-f22', topic: 'tbl-l06', front: "Retention?", back: "How long they are kept." },
  { id: 'tbl-f23', topic: 'tbl-l06', front: "Iceberg equivalent?", back: "Expire snapshots." },
  { id: 'tbl-f24', topic: 'tbl-l06', front: "Trade-off?", back: "History versus storage cost." },
];
