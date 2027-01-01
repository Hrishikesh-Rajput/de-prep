export const note = `
# Batch and streaming

**In simple words:** Batch waits and processes a pile together. Streaming processes each event as it arrives.

## The ChaiKart example

The sales report is batch: once a night. A "your order is on the way" message is streaming: it cannot wait until tomorrow.

## 1. Compare

| | Batch | Streaming |
|---|---|---|
| Runs | on a schedule | continuously |
| Delay | minutes to hours | seconds or less |
| Cost and effort | lower | higher |
| Tools | SQL jobs, Spark | Kafka, Event Hubs, Spark Structured Streaming |

**Micro-batch** sits in between: small batches every few seconds or minutes.

## 2. Ideas that matter in streaming

- **Event time:** when it happened. **Processing time:** when it was handled.
- **Late events** arrive after their window.
- A **watermark** says how long to wait for them.

## 3. Choosing

Ask how quickly someone will act on the data. If the answer is "tomorrow morning", batch is enough.

## 4. Going deeper: Latency has a price

Ask what decision gets made with the data, and how soon. A manager reading a report at 9 a.m. is served by a nightly batch. Blocking a fraudulent payment needs an answer within seconds.

Streaming runs all the time, needs state, and must handle late and repeated events. Micro-batches, running every few minutes, often give most of the benefit for much less effort. Measure freshness from when the event happened, not from when the job started.

## Common mistakes

- Choosing streaming because it sounds modern.
- Ignoring late and duplicate events.

## Interview tip

"Batch or streaming?" Start from the required freshness, then mention cost and complexity.
`;

export const questions = [
  { id: 'fnd-q31', topic: 'fnd-l07', q: "ChaiKart needs sales totals once each morning. What fits?", options: ["Streaming only", "Manual copying", "No pipeline", "Batch"], answer: 3, exp: "Correct answer: Batch." },
  { id: 'fnd-q32', topic: 'fnd-l07', q: "A fraud check must react within a second of payment. What fits?", options: ["Nightly batch", "Monthly report", "Streaming", "Backup"], answer: 2, exp: "Correct answer: Streaming." },
  { id: 'fnd-q33', topic: 'fnd-l07', q: "Event time means?", options: ["When the dashboard opened", "When the event actually happened", "When the server was bought", "When the file was renamed"], answer: 1, exp: "Correct answer: When the event actually happened." },
  { id: 'fnd-q34', topic: 'fnd-l07', q: "What is a watermark in streaming used for?", options: ["Deciding how long to wait for late events", "Encrypting files", "Naming tables", "Making charts"], answer: 0, exp: "Correct answer: Deciding how long to wait for late events." },
  { id: 'fnd-q35', topic: 'fnd-l07', q: "Which should decide batch or streaming first?", options: ["Which tool is newest", "The team logo", "File colours", "How fresh the data must be"], answer: 3, exp: "Correct answer: How fresh the data must be." },
];

export const flashcards = [
  { id: 'fnd-f25', topic: 'fnd-l07', front: "Batch vs streaming?", back: "Batch: a pile on a schedule. Streaming: each event as it arrives." },
  { id: 'fnd-f26', topic: 'fnd-l07', front: "Micro-batch?", back: "Small batches run very often." },
  { id: 'fnd-f27', topic: 'fnd-l07', front: "Late event?", back: "One that arrives after its time window, such as a rider syncing after losing signal." },
  { id: 'fnd-f28', topic: 'fnd-l07', front: "Event time vs processing time?", back: "When it happened vs when it was handled." },
];
