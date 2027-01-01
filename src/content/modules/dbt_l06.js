export const note = `
# Capturing every change

**In simple words:** Read what happened in the source, including updates and deletes.

## The ChaiKart example

An order is created, paid and then deleted in one day.

## 1. Methods

| Method | Sees deletes | Load on source |
|---|---|---|
| query by updated time | no | repeated queries |
| triggers | yes | slows writes |
| log based | yes | low |

## 2. Log based

The tool reads the database's transaction log and emits one event per change with an operation type, the new and old values and a position.

## 3. Initial snapshot

Take a full copy first, then apply changes from the matching log position.

## 4. Applying

Order changes by log position, not arrival time. For a current table keep the latest per key; for history keep all.

## 5. Risks

If the reader stops too long, the source may remove old log, forcing a new snapshot. Schema changes need handling.

## In more depth

**Why the log.** The database already writes every committed change there for its own recovery. Reading it adds little load and misses nothing, including changes made and undone between two polls.

**Setup needs.** Logging must be set to keep enough detail, and the capture user needs permission. Involve the database owner early.

**Tables without keys** are hard to apply, since you cannot tell which row changed.

**Soft or hard delete.** Marking a row deleted in the warehouse keeps history for reports; removing it may be required for privacy requests.

## Common mistakes

- Polling by time and believing nothing was missed.
- Applying changes out of order.

## Interview tip

Explain why a deleted row is invisible to a timestamp query.
`;

export const questions = [
  { id: 'dbt-q26', topic: 'dbt-l06', q: "Which sees deletes with low load?", options: ["Query by updated time", "Log based capture", "A daily screenshot", "SELECT *"], answer: 1, exp: "The log records every insert, update and delete without querying the tables." },
  { id: 'dbt-q27', topic: 'dbt-l06', q: "Order changes by?", options: ["Log position", "Arrival colour", "Name", "Random"], answer: 0, exp: "Log position is the order in which the source committed the changes." },
  { id: 'dbt-q28', topic: 'dbt-l06', q: "Before applying changes you need?", options: ["A dashboard", "A new region", "A trigger on reports", "An initial snapshot"], answer: 3, exp: "Changes only make sense on top of a known starting copy." },
  { id: 'dbt-q29', topic: 'dbt-l06', q: "Reader stopped for a long time risks?", options: ["Faster catch up", "Nothing ever", "Smaller source", "Log removed and a new snapshot"], answer: 3, exp: "Logs are kept for a limited time, so a long gap cannot be filled from them." },
  { id: 'dbt-q30', topic: 'dbt-l06', q: "A timestamp query misses?", options: ["New rows", "All rows", "Deleted rows", "Column names"], answer: 2, exp: "A deleted row is gone, so a query has nothing to return for it." },
];

export const flashcards = [
  { id: 'dbt-f21', topic: 'dbt-l06', front: "CDC?", back: "Capture changes." },
  { id: 'dbt-f22', topic: 'dbt-l06', front: "Log based?", back: "Reads the transaction log." },
  { id: 'dbt-f23', topic: 'dbt-l06', front: "Snapshot?", back: "Starting copy." },
  { id: 'dbt-f24', topic: 'dbt-l06', front: "Order by?", back: "Log position." },
];
