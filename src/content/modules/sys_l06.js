export const note = `
# Getting data in

**In simple words:** Choose by source, freshness and what must never be lost.

## The ChaiKart example

A database, courier files and click events.

## 1. Choices

| Source | Method |
|---|---|
| database | change capture or incremental query |
| files | storage events or scheduled listing |
| application events | message stream |
| third party API | scheduled pull with paging |

## 2. Buffer

A queue or landing folder separates the source from processing, so each can fail alone.

## 3. Raw first

Store what arrived with source, time and batch id.

## 4. Guarantees

Expect at least once; deduplicate downstream.

## 5. Protect the source

Read from a replica or the log, and respect limits.

## In more depth

**Backpressure.** If consumers fall behind, the buffer must hold the difference. Size retention to cover the longest outage you expect to survive.

**Contracts at the edge.** Validate shape when data enters and set aside what fails, so bad records do not spread.

**Ordering** is only needed within one entity, such as one order. Asking for global order limits the system to a single partition.

## Common mistakes

- Transforming during ingestion and losing originals.
- Writing events directly into the warehouse one by one.

## Interview tip

Give one method per source and why.
`;

export const questions = [
  { id: 'sys-q26', topic: 'sys-l06', q: "For application events use?", options: ["A nightly screenshot", "A message stream", "Manual export", "A spreadsheet"], answer: 1, exp: "Application events arrive continuously and need a buffer." },
  { id: 'sys-q27', topic: 'sys-l06', q: "Why a buffer?", options: ["Source and processing fail independently", "It adds columns", "It removes duplicates by itself", "It is decoration"], answer: 0, exp: "If one side stops, data waits instead of being lost." },
  { id: 'sys-q28', topic: 'sys-l06', q: "Keep raw data with?", options: ["No metadata", "Only totals", "Passwords", "Source and load time"], answer: 3, exp: "They let you trace, replay and debug later." },
  { id: 'sys-q29', topic: 'sys-l06', q: "To protect a busy database read from?", options: ["The primary with heavy scans", "The dashboard", "Random tables", "A replica or its log"], answer: 3, exp: "Heavy reads then do not slow the application." },
  { id: 'sys-q30', topic: 'sys-l06', q: "Delivery assumption?", options: ["Exactly once always", "Never repeats", "At least once", "Lossy is fine"], answer: 2, exp: "Duplicates can happen, so downstream steps remove them." },
];

export const flashcards = [
  { id: 'sys-f21', topic: 'sys-l06', front: "CDC?", back: "Database changes." },
  { id: 'sys-f22', topic: 'sys-l06', front: "Landing?", back: "First stop." },
  { id: 'sys-f23', topic: 'sys-l06', front: "Buffer?", back: "Decouples." },
  { id: 'sys-f24', topic: 'sys-l06', front: "Dedup?", back: "Downstream." },
];
