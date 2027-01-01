export const note = `
# Loading new files

**In simple words:** Point it at a folder and it picks up each new file once.

## The ChaiKart example

Courier files land in storage all day.

## 1. Code

~~~python
(spark.readStream.format("cloudFiles")
    .option("cloudFiles.format", "json")
    .option("cloudFiles.schemaLocation", "/chk/courier_schema")
    .load("/landing/courier/")
  .writeStream
    .option("checkpointLocation", "/chk/courier")
    .trigger(availableNow=True)
    .toTable("raw.courier"))
~~~

## 2. How it remembers

The checkpoint records which files were processed, so a restart does not load them again.

## 3. Finding files

It can list the folder or use storage event notifications, which scale better with very many files.

## 4. Schema

It can infer the schema and track changes. Unexpected data can be kept in a rescued data column instead of being lost.

## 5. Batch or continuous

availableNow processes what is waiting and stops, so a scheduled job can use streaming logic without running all day.

## In more depth

**Skew.** One key with far more rows than the others leaves one task running while the rest wait. Look for a maximum task time far above the median. Fixes include filtering nulls, letting adaptive execution split the partition, or salting the key.

**Spill.** Data that does not fit in memory goes to disk and slows the stage. More memory per core or smaller partitions helps.

**Stop early.** Set a target time and cost. Once it is met with some headroom, further tuning rarely repays the effort.

## Common mistakes

- Deleting the checkpoint.
- Overwriting a file with the same name and expecting a reload.

## Interview tip

Compare it with listing a folder yourself each night.
`;

export const questions = [
  { id: 'tbl-q51', topic: 'tbl-l11', q: "Auto Loader's format name is?", options: ["autoload", "delta only", "cloudFiles", "csvFiles"], answer: 2, exp: "cloudFiles is the source name that turns on Auto Loader." },
  { id: 'tbl-q52', topic: 'tbl-l11', q: "What remembers processed files?", options: ["The file name list in your head", "The checkpoint", "The cluster size", "A view"], answer: 1, exp: "The checkpoint records processed files, so a restart skips them." },
  { id: 'tbl-q53', topic: 'tbl-l11', q: "availableNow does what?", options: ["Runs for ever", "Processes waiting files then stops", "Deletes files", "Skips new files"], answer: 1, exp: "availableNow handles the waiting backlog and then stops." },
  { id: 'tbl-q54', topic: 'tbl-l11', q: "Unexpected fields can be kept in?", options: ["A rescued data column", "The trash", "The cluster log", "A widget"], answer: 0, exp: "Data that does not match the schema is kept aside instead of being lost." },
  { id: 'tbl-q55', topic: 'tbl-l11', q: "Deleting the checkpoint risks?", options: ["Nothing", "Faster loads", "Smaller tables", "Loading files again"], answer: 3, exp: "Without the record of processed files, the stream may read them all again." },
];

export const flashcards = [
  { id: 'tbl-f41', topic: 'tbl-l11', front: "cloudFiles?", back: "Auto Loader source." },
  { id: 'tbl-f42', topic: 'tbl-l11', front: "Checkpoint?", back: "Progress memory." },
  { id: 'tbl-f43', topic: 'tbl-l11', front: "Schema location?", back: "Stores inferred schema." },
  { id: 'tbl-f44', topic: 'tbl-l11', front: "availableNow?", back: "Run and stop." },
];
