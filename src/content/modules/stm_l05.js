export const note = `
# Watermarks

**In simple words:** A rule for how long to wait for late events before finalising a window.

## The ChaiKart example

ChaiKart decides to wait 10 minutes.

## 1. The idea

Watermark = latest event time seen minus the allowed delay. A window ending before the watermark can be finalised, and its state dropped.

~~~python
(events
  .withWatermark("sold_at", "10 minutes")
  .groupBy(window("sold_at", "1 hour"))
  .sum("amount"))
~~~

## 2. The trade-off

| Short delay | Long delay |
|---|---|
| quick results | more late data included |
| more dropped | more state held |

In Spark, data within the delay is guaranteed to be counted; older data may or may not be.

## 3. Going deeper: Several inputs

When streams are joined or combined, the engine must pick one watermark from several. Using the slowest is safe but means an idle source can stall all results; some engines let you mark idle sources.

Choose the delay from measured lateness, such as how late 99 percent of events arrive, and reconcile the remainder with a batch job.

## 4. In more depth: Worked example

The latest event time seen is 10:12 and the allowed delay is 10 minutes, so the watermark is 10:02. The window 09:00 to 10:00 ends before it and can be finalised. The window 10:00 to 11:00 stays open.

Now an event stamped 10:30 arrives. The watermark moves to 10:20. It never moves backwards, even if the following events are older.

The watermark advances only when events arrive. In a quiet stream, the last windows can remain open until something new is seen, which surprises people testing with a few rows.

State size is roughly the number of keys multiplied by the number of open windows. Many keys with a long delay can dominate memory.

ChaiKart picks ten minutes because almost all rider phones sync within it.

## Common mistakes

- No watermark on a long-running aggregation, so state grows for ever.
- Thinking the watermark uses the wall clock.

## Interview tip

Compute the watermark from the latest event time.
`;

export const questions = [
  { id: 'stm-q21', topic: 'stm-l05', q: "Watermark equals?", options: ["Wall clock plus a day", "Latest event time minus allowed delay", "The first offset", "The partition count"], answer: 1, exp: "Correct answer: Latest event time minus allowed delay." },
  { id: 'stm-q22', topic: 'stm-l05', q: "Latest event 10:15, delay 10 minutes. Watermark?", options: ["10:05", "10:25", "10:15", "09:15"], answer: 0, exp: "Correct answer: 10:05." },
  { id: 'stm-q23', topic: 'stm-l05', q: "Longer delay costs?", options: ["Less memory", "Faster results", "Fewer late events included", "More state and later results"], answer: 3, exp: "Correct answer: More state and later results." },
  { id: 'stm-q24', topic: 'stm-l05', q: "Without a watermark, aggregation state?", options: ["Is always empty", "Is deleted hourly", "Can grow without limit", "Moves to Git"], answer: 2, exp: "Correct answer: Can grow without limit." },
  { id: 'stm-q25', topic: 'stm-l05', q: "Data older than the watermark?", options: ["Is guaranteed counted", "Stops the stream", "May be dropped", "Creates a topic"], answer: 2, exp: "Correct answer: May be dropped." },
];

export const flashcards = [
  { id: 'stm-f17', topic: 'stm-l05', front: "Watermark?", back: "Lateness limit." },
  { id: 'stm-f18', topic: 'stm-l05', front: "State?", back: "Open window totals." },
  { id: 'stm-f19', topic: 'stm-l05', front: "Short delay?", back: "Fast, drops more." },
  { id: 'stm-f20', topic: 'stm-l05', front: "Long delay?", back: "Complete, costs more." },
];
