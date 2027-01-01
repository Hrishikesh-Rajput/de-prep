export const note = `
# Loading all day

**In simple words:** Load small pieces as they arrive instead of waiting for night.

## The ChaiKart example

On sale day, a morning-old report is too late.

## 1. Three speeds

| Method | Delay | Example |
|---|---|---|
| batch | hours | scheduled COPY |
| micro-batch | minutes | Snowpipe loads files on arrival |
| streaming insert | seconds | Snowpipe Streaming, BigQuery Storage Write API |

## 2. Trade-offs

Lower delay costs more and produces many small pieces that the warehouse must later reorganise.

## 3. Duplicates

Delivery is often at least once. Keep an event id and remove repeats, either on load or in a view that keeps the newest row per id.

## 4. Order

Events can arrive late or out of order. Use the event's own time for reporting and the load time for tracking.

## 5. Raw then model

Append events to a raw table. Build clean tables from it on a short schedule. Updating a large table for each event is wasteful.

## Common mistakes

- Streaming data that is read once a day.
- No deduplication.

## Interview tip

Ask how fresh the data must be before choosing.
`;

export const questions = [
  { id: 'whs-q31', topic: 'whs-l07', q: "Snowpipe is for?", options: ["Deleting old tables", "Loading files soon after they arrive", "Drawing charts", "Managing users"], answer: 1, exp: "Correct answer: Loading files soon after they arrive." },
  { id: 'whs-q32', topic: 'whs-l07', q: "Lower latency usually?", options: ["Costs more", "Costs nothing", "Removes duplicates", "Removes schemas"], answer: 0, exp: "Correct answer: Costs more." },
  { id: 'whs-q33', topic: 'whs-l07', q: "How to handle repeated events?", options: ["Deduplicate by event id", "Ignore them", "Add more nodes", "Drop the table"], answer: 0, exp: "Correct answer: Deduplicate by event id." },
  { id: 'whs-q34', topic: 'whs-l07', q: "Which time should reports group by?", options: ["Load time", "Query time", "Backup time", "Event time"], answer: 3, exp: "Correct answer: Event time." },
  { id: 'whs-q35', topic: 'whs-l07', q: "Where should events land first?", options: ["The final summary", "A dashboard", "An append-only raw table", "A spreadsheet"], answer: 2, exp: "Correct answer: An append-only raw table." },
];

export const flashcards = [
  { id: 'whs-f25', topic: 'whs-l07', front: "Micro-batch?", back: "Small frequent loads." },
  { id: 'whs-f26', topic: 'whs-l07', front: "At least once?", back: "Repeats are possible." },
  { id: 'whs-f27', topic: 'whs-l07', front: "Event id?", back: "Key for dedup." },
  { id: 'whs-f28', topic: 'whs-l07', front: "Raw append?", back: "Cheap and replayable." },
];
