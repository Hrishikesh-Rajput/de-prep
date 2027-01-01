export const note = `
# Fresh numbers, fast queries

**In simple words:** Process events as they come and store them in something that answers quickly.

## The ChaiKart example

Orders per city in the last five minutes.

## 1. Design

~~~text
events -> stream -> processor -> real-time store -> dashboard
~~~

## 2. The store

Engines such as Apache Druid, Pinot or ClickHouse are built for fast aggregation over fresh data. A database table may be enough at small scale.

## 3. Pre-aggregate or not

Aggregating in the stream is cheap to query but fixed. Storing raw events is flexible but costlier.

## 4. Correctness

Deduplicate, handle late events and reconcile with batch.

## 5. Serving

Cache results, limit refresh rate and show data age.

## In more depth

**Ask what "real time" means.** Five seconds, one minute and fifteen minutes are very different designs. Often frequent small batches are enough.

**Two truths.** Live numbers may differ slightly from the next morning's report. Label them provisional and reconcile nightly.

**Failure.** If processing stops, the dashboard should show that data is old rather than a calm flat line.

## Common mistakes

- Querying the warehouse every second.
- Promising exact numbers that are provisional.

## Interview tip

Ask how fresh and how exact.
`;

export const questions = [
  { id: 'sys-q41', topic: 'sys-l09', q: "Which is built for fresh fast aggregation?", options: ["A CSV file", "An email server", "A real-time analytics store", "A cold archive"], answer: 2, exp: "Engines such as Druid, Pinot and ClickHouse target this." },
  { id: 'sys-q42', topic: 'sys-l09', q: "Pre-aggregation trades?", options: ["Cost for errors", "Flexibility for cheaper queries", "Storage for nothing", "Speed for slowness"], answer: 1, exp: "Results are ready, but only for the questions chosen in advance." },
  { id: 'sys-q43', topic: 'sys-l09', q: "Dashboards should show?", options: ["Age of the data", "Server passwords", "Raw offsets only", "Nothing"], answer: 0, exp: "Readers can then tell when the numbers are stale." },
  { id: 'sys-q44', topic: 'sys-l09', q: "Late events require?", options: ["Ignoring time", "Deleting all", "A new company", "Updating results or a correction pass"], answer: 3, exp: "A window already reported may need to change." },
  { id: 'sys-q45', topic: 'sys-l09', q: "Small scale might use?", options: ["A huge cluster", "Three streams", "No store", "An ordinary database table"], answer: 3, exp: "At low volume an indexed table is fast enough." },
];

export const flashcards = [
  { id: 'sys-f33', topic: 'sys-l09', front: "Real-time store?", back: "Fast aggregates." },
  { id: 'sys-f34', topic: 'sys-l09', front: "Pre-aggregate?", back: "Compute ahead." },
  { id: 'sys-f35', topic: 'sys-l09', front: "Provisional?", back: "May change." },
  { id: 'sys-f36', topic: 'sys-l09', front: "Freshness?", back: "Data age." },
];
