export const note = `
# Applying and reading changes

**In simple words:** MERGE applies changes to a table; the change data feed tells the next step what changed.

## The ChaiKart example

An order goes from new to paid, and gold must follow.

## 1. MERGE

~~~sql
MERGE INTO silver.orders t
USING updates s ON t.order_id = s.order_id
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;
~~~

The source must have at most one row per key, or the merge fails.

## 2. Change data feed

~~~sql
ALTER TABLE silver.orders SET TBLPROPERTIES (delta.enableChangeDataFeed = true);
SELECT * FROM table_changes('silver.orders', 5);
~~~

Rows come with _change_type: insert, delete, update_preimage or update_postimage.

## 3. Why it helps

Gold processes only changes rather than scanning silver. It records changes only from when it is enabled.

## 4. Retention

The feed follows table retention, so a consumer that stops too long may miss changes and must reload.

## 5. Speed

Include the partition or clustering column in the merge condition to limit files rewritten.

## Common mistakes

- Duplicate keys in the source.
- Treating preimage rows as new sales.

## Interview tip

Describe how an update reaches the summary table.
`;

export const questions = [
  { id: 'tbl-q61', topic: 'tbl-l13', q: "MERGE fails when?", options: ["The table is small", "A column is selected", "SQL is used", "Several source rows match one target row"], answer: 3, exp: "The engine cannot decide which of the matching rows should win." },
  { id: 'tbl-q62', topic: 'tbl-l13', q: "The feed's change type for the new value of an update?", options: ["insert", "update_preimage", "update_postimage", "delete"], answer: 2, exp: "An update gives two rows: the old value (preimage) and the new one (postimage)." },
  { id: 'tbl-q63', topic: 'tbl-l13', q: "When does the feed start recording?", options: ["From table creation always", "From when it is enabled", "Never", "Only on Sundays"], answer: 1, exp: "The feed has no history from before it was switched on." },
  { id: 'tbl-q64', topic: 'tbl-l13', q: "Why use the feed?", options: ["Process only changed rows", "Store passwords", "Replace backups", "Avoid tables"], answer: 0, exp: "A consumer can apply just what changed instead of rescanning the table." },
  { id: 'tbl-q65', topic: 'tbl-l13', q: "Counting preimage rows as sales?", options: ["Double counts", "Is correct", "Removes data", "Has no effect"], answer: 0, exp: "The preimage is the old version of the same row, not another sale." },
];

export const flashcards = [
  { id: 'tbl-f49', topic: 'tbl-l13', front: "MERGE?", back: "Upsert." },
  { id: 'tbl-f50', topic: 'tbl-l13', front: "table_changes?", back: "Read the feed." },
  { id: 'tbl-f51', topic: 'tbl-l13', front: "Preimage?", back: "Value before update." },
  { id: 'tbl-f52', topic: 'tbl-l13', front: "Source rule?", back: "One row per key." },
];
