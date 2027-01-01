export const note = `
# Structured Streaming

**In simple words:** Treat a stream as a table that keeps growing, and write the same kind of query.

## The ChaiKart example

Orders arrive all day. The live dashboard shows sales per city.

## 1. Shape of a query

~~~python
query = (orders_stream
    .groupBy("city").sum("amount")
    .writeStream
    .outputMode("complete")
    .option("checkpointLocation", "/chk/sales")
    .format("delta")
    .start())
~~~

An aggregation written to Delta uses complete mode, or foreachBatch with a merge.

## 2. Ideas

| Idea | Meaning |
|---|---|
| micro-batch | new data is processed in small groups |
| trigger | how often |
| checkpoint | saved progress and state |
| output mode | append, update or complete |

## 3. Restarting

The checkpoint lets a restarted query continue. With a replayable source and an idempotent or transactional sink, each record counts once.

## 4. Going deeper: State and watermarks

Aggregations and stream joins keep state between batches. Without a watermark the state for old keys is never removed and the job slowly runs out of memory.

Changing the query may make an old checkpoint unusable, for example a different grouping. Plan how to restart from the source when logic changes, and keep enough history in the source to do it.

## Common mistakes

- Sharing one checkpoint between queries.
- Deleting the checkpoint to "fix" a problem.

## Interview tip

Explain what the checkpoint stores.
`;

export const questions = [
  { id: 'spk-q51', topic: 'spk-l11', q: "Structured Streaming treats a stream as?", options: ["A single file", "A fixed list", "A growing table", "A spreadsheet macro"], answer: 2, exp: "Correct answer: A growing table." },
  { id: 'spk-q52', topic: 'spk-l11', q: "The checkpoint stores?", options: ["Passwords", "Progress and state", "The UI theme", "Only column names"], answer: 1, exp: "Correct answer: Progress and state." },
  { id: 'spk-q53', topic: 'spk-l11', q: "A trigger sets?", options: ["The cluster name", "How often processing happens", "The schema", "The user role"], answer: 1, exp: "Correct answer: How often processing happens." },
  { id: 'spk-q54', topic: 'spk-l11', q: "Complete output mode writes?", options: ["The whole result each time", "Only errors", "Nothing", "Only new files"], answer: 0, exp: "Correct answer: The whole result each time." },
  { id: 'spk-q55', topic: 'spk-l11', q: "Two queries should use?", options: ["One shared checkpoint", "No checkpoint", "The same sink key", "Separate checkpoints"], answer: 3, exp: "Correct answer: Separate checkpoints." },
];

export const flashcards = [
  { id: 'spk-f41', topic: 'spk-l11', front: "Micro-batch?", back: "Small groups of new data." },
  { id: 'spk-f42', topic: 'spk-l11', front: "Checkpoint?", back: "Offsets and state." },
  { id: 'spk-f43', topic: 'spk-l11', front: "append?", back: "Only new rows." },
  { id: 'spk-f44', topic: 'spk-l11', front: "complete?", back: "Rewrite the full result." },
];
