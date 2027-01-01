export const note = `
# A stream first engine

**In simple words:** Flink processes events one at a time with managed state and event time.

## The ChaiKart example

Flag a customer with five orders in one minute.

## 1. Parts

A **job manager** coordinates; **task managers** run operators in parallel slots.

## 2. Strengths

Low latency, event time with watermarks, large managed state, and checkpoints for recovery.

## 3. APIs

SQL and Table API for queries; DataStream API for detailed control.

~~~sql
SELECT cust_id, COUNT(*) AS n
FROM TABLE(TUMBLE(TABLE orders, DESCRIPTOR(ts), INTERVAL '1' MINUTE))
GROUP BY cust_id, window_start, window_end
HAVING COUNT(*) >= 5;
~~~

## 4. Savepoints

A deliberate snapshot to stop, upgrade and resume a job.

## 5. Compared with Spark

Spark Structured Streaming mainly processes small batches and fits teams already using Spark. Flink suits very low latency and complex event logic.

## In more depth

**Watermarks** are the engine's estimate that no older events are still coming. A window closes when the watermark passes its end. Events later than that are dropped unless you allow lateness or send them aside.

**Back pressure.** If one operator is slow, upstream ones slow too, and consumer lag grows. Find the slow operator before adding resources.

**Operating cost.** A streaming job runs all the time and needs upgrades, monitoring and on call.

## Common mistakes

- Choosing it when minutes are fine.
- Ignoring back pressure.

## Interview tip

Say when you would pick each engine.
`;

export const questions = [
  { id: 'stm-q56', topic: 'stm-l12', q: "Flink is designed around?", options: ["Nightly batches only", "Spreadsheets", "Streams of events", "Static files only"], answer: 2, exp: "It processes events as they arrive, with state and event time." },
  { id: 'stm-q57', topic: 'stm-l12', q: "A savepoint is used to?", options: ["Delete state", "Create topics", "Upgrade and resume a job", "Draw charts"], answer: 2, exp: "A savepoint captures state so a changed job can continue." },
  { id: 'stm-q58', topic: 'stm-l12', q: "Who runs the operators?", options: ["The browser", "Task managers", "The registry", "The consumer group only"], answer: 1, exp: "Task managers execute the operators; the job manager coordinates." },
  { id: 'stm-q59', topic: 'stm-l12', q: "Pick Flink when?", options: ["Very low latency is needed", "Daily reports suffice", "No state is needed", "Data never moves"], answer: 0, exp: "When results are needed in seconds or less, its design helps." },
  { id: 'stm-q60', topic: 'stm-l12', q: "TUMBLE creates?", options: ["Sliding sessions", "Random groups", "Partitions", "Fixed non overlapping windows"], answer: 3, exp: "Tumbling windows have a fixed size and do not overlap." },
];

export const flashcards = [
  { id: 'stm-f45', topic: 'stm-l12', front: "Job manager?", back: "Coordinates." },
  { id: 'stm-f46', topic: 'stm-l12', front: "Task manager?", back: "Runs operators." },
  { id: 'stm-f47', topic: 'stm-l12', front: "Savepoint?", back: "Manual snapshot." },
  { id: 'stm-f48', topic: 'stm-l12', front: "TUMBLE?", back: "Fixed windows." },
];
