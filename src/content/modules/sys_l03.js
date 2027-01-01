export const note = `
# Streaming design

**In simple words:** Show sales within seconds, and stay correct when messages repeat or arrive late.

## The ChaiKart example

On sale day Kabir wants sales per city, at most one minute old.

## 1. The design

~~~text
checkout -> Kafka (orders) -> stream processor -> table -> dashboard
                    |
                    +-> raw storage
~~~

## 2. Decisions

| Question | Choice |
|---|---|
| key | order_id or customer |
| duplicates | dedupe by event id |
| late events | watermark of 10 minutes |
| restart | checkpoint |
| correctness | nightly batch reconciles |

## 3. Cost

Streaming runs all the time. Use it only if a minute matters; otherwise run small batches more often.

## 4. Going deeper: Backpressure

If events arrive faster than they are processed, lag grows. A durable log absorbs the burst, but retention must exceed the worst delay or data is lost.

Scale consumers up to the partition count, reduce work per event and avoid a remote call for each one. Show the age of the latest data on the dashboard so users know when it is behind.

## 5. In more depth: Failure walk-through

Take each part and ask what happens if it stops. If checkout cannot reach Kafka, the outbox holds events. If the processor stops, Kafka holds them. If the serving table is down, the processor retries and lag grows. In none of these is data lost, provided retention is long enough.

Then ask about wrong data rather than missing data: a bug doubles a total. Fix the code, reset the consumer to an earlier offset or read the raw files, and rebuild into a new table before switching the dashboard to it.

Decide what the dashboard shows when it is behind. A visible "data as of 10:42" is far better than silently old numbers.

ChaiKart rehearses a processor restart before sale day.

## Common mistakes

- No plan for replay.
- Dashboard numbers that never match the nightly report, with no explanation.

## Interview tip

Say how you recover after an hour of outage.
`;

export const questions = [
  { id: 'sys-q11', topic: 'sys-l03', q: "Why keep raw events in storage?", options: ["To replay and rebuild", "To slow the stream", "To avoid keys", "To replace Kafka's partitions"], answer: 0, exp: "Correct answer: To replay and rebuild." },
  { id: 'sys-q12', topic: 'sys-l03', q: "Duplicate events are handled by?", options: ["Hoping", "More partitions", "A bigger screen", "A unique event id"], answer: 3, exp: "Correct answer: A unique event id." },
  { id: 'sys-q13', topic: 'sys-l03', q: "Restart safety comes from?", options: ["Colours", "Seeds", "Vacuum", "Checkpoints"], answer: 3, exp: "Correct answer: Checkpoints." },
  { id: 'sys-q14', topic: 'sys-l03', q: "When is streaming not worth it?", options: ["When seconds matter", "When data is continuous", "When hourly results are enough", "When alerts must be instant"], answer: 2, exp: "Correct answer: When hourly results are enough." },
  { id: 'sys-q15', topic: 'sys-l03', q: "Why reconcile with batch?", options: ["To delete the stream", "To confirm the live numbers", "To double sales", "To create topics"], answer: 1, exp: "Correct answer: To confirm the live numbers." },
];

export const flashcards = [
  { id: 'sys-f9', topic: 'sys-l03', front: "Live path?", back: "Stream to table." },
  { id: 'sys-f10', topic: 'sys-l03', front: "Replay?", back: "Reprocess from the log or raw." },
  { id: 'sys-f11', topic: 'sys-l03', front: "Dedup key?", back: "Event id." },
  { id: 'sys-f12', topic: 'sys-l03', front: "Reconcile?", back: "Batch check." },
];
