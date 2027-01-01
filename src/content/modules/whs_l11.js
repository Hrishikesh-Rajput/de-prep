export const note = `
# Changing rows

**In simple words:** Warehouses can change rows, but each change rewrites blocks, so change in batches.

## The ChaiKart example

Order 102 is paid and order 104 is cancelled.

## 1. Why it costs

Storage blocks are usually immutable. Updating one row writes a new version of its whole block.

## 2. Merge

~~~sql
MERGE INTO sales t
USING changes s ON t.order_id = s.order_id
WHEN MATCHED AND s.op = 'D' THEN DELETE
WHEN MATCHED THEN UPDATE SET status = s.status
WHEN NOT MATCHED THEN INSERT (order_id, status) VALUES (s.order_id, s.status);
~~~

Deduplicate the changes first, or two source rows may match one target row.

## 3. Soft delete

Mark a row with is_deleted and a time instead of removing it. History remains, and every query must filter it, best through a view.

## 4. Hard delete

Needed for privacy requests. Old versions remain until retention and cleanup remove them.

## 5. Batch

One merge of 10,000 changes costs far less than 10,000 single updates.

## Common mistakes

- Updating row by row.
- Forgetting that a source delete never appears in an "updated since" extract.

## Interview tip

Explain why you deduplicate before MERGE.
`;

export const questions = [
  { id: 'whs-q51', topic: 'whs-l11', q: "Why are single-row updates costly in a warehouse?", options: ["SQL forbids them", "They need a new database", "A whole block is rewritten", "They delete indexes"], answer: 2, exp: "Correct answer: A whole block is rewritten." },
  { id: 'whs-q52', topic: 'whs-l11', q: "MERGE does what?", options: ["Only reads", "Inserts, updates or deletes in one statement", "Creates users", "Compresses files"], answer: 1, exp: "Correct answer: Inserts, updates or deletes in one statement." },
  { id: 'whs-q53', topic: 'whs-l11', q: "A soft delete?", options: ["Removes it physically at once", "Marks the row as deleted", "Drops the table", "Encrypts it"], answer: 1, exp: "Correct answer: Marks the row as deleted." },
  { id: 'whs-q54', topic: 'whs-l11', q: "Why deduplicate the change batch?", options: ["Avoid two rows matching one target", "Make files bigger", "Add latency", "Remove keys"], answer: 0, exp: "Correct answer: Avoid two rows matching one target." },
  { id: 'whs-q55', topic: 'whs-l11', q: "Best way to apply 10,000 changes?", options: ["10,000 statements", "Manual edits", "Reload the company", "One batched merge"], answer: 3, exp: "Correct answer: One batched merge." },
];

export const flashcards = [
  { id: 'whs-f41', topic: 'whs-l11', front: "Immutable blocks?", back: "Changes write new ones." },
  { id: 'whs-f42', topic: 'whs-l11', front: "MERGE?", back: "Upsert with delete." },
  { id: 'whs-f43', topic: 'whs-l11', front: "Soft delete?", back: "Flag, not removal." },
  { id: 'whs-f44', topic: 'whs-l11', front: "Hard delete?", back: "Physical removal later." },
];
