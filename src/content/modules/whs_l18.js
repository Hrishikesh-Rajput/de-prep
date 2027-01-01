export const note = `
# Getting data back

**In simple words:** Keep earlier versions for mistakes, and separate copies for disasters.

## The ChaiKart example

Someone ran UPDATE without WHERE.

## 1. Time travel

~~~sql
SELECT * FROM sales AT (OFFSET => -3600);   -- Snowflake, one hour ago
UNDROP TABLE sales;
~~~

The period is limited and set per platform and table.

## 2. Zero-copy clone

A clone starts by pointing at the same storage. Only later changes use new space. Good for testing a fix on real structure.

## 3. Disaster recovery

Replication to another region or account protects against losing a site. Decide how much data you can lose (RPO) and how long you can be down (RTO).

## 4. Rebuild

If raw files and transformation code are kept, many tables can be rebuilt. That is a recovery method too, and it takes time.

## 5. Practise

Restore something on a schedule and record how long it took.

## Common mistakes

- Treating time travel as a long-term archive.
- Never testing a restore.

## Interview tip

Match each failure to its recovery method.
`;

export const questions = [
  { id: 'whs-q86', topic: 'whs-l18', q: "Which helps right after a bad UPDATE?", options: ["Time travel", "A bigger cluster", "Masking", "A dashboard"], answer: 0, exp: "Correct answer: Time travel." },
  { id: 'whs-q87', topic: 'whs-l18', q: "A zero-copy clone at first?", options: ["Doubles storage", "Deletes the source", "Exports CSV", "Shares the same storage"], answer: 3, exp: "Correct answer: Shares the same storage." },
  { id: 'whs-q88', topic: 'whs-l18', q: "Region loss needs?", options: ["Only time travel in that region", "A view", "Replication elsewhere", "Auto-suspend"], answer: 2, exp: "Correct answer: Replication elsewhere." },
  { id: 'whs-q89', topic: 'whs-l18', q: "RPO is about?", options: ["Query speed", "User count", "How much data may be lost", "Column types"], answer: 2, exp: "Correct answer: How much data may be lost." },
  { id: 'whs-q90', topic: 'whs-l18', q: "Why test restores?", options: ["To use more storage", "To know they work and how long they take", "To avoid roles", "To remove history"], answer: 1, exp: "Correct answer: To know they work and how long they take." },
];

export const flashcards = [
  { id: 'whs-f69', topic: 'whs-l18', front: "Time travel?", back: "Read an earlier state." },
  { id: 'whs-f70', topic: 'whs-l18', front: "Clone?", back: "Instant logical copy." },
  { id: 'whs-f71', topic: 'whs-l18', front: "RPO?", back: "Data loss limit." },
  { id: 'whs-f72', topic: 'whs-l18', front: "RTO?", back: "Downtime limit." },
];
