export const note = `
# A design method

**In simple words:** Ask what is needed, estimate the size, draw the flow, then plan for failure.

## The ChaiKart example

"We want a dashboard of sales."

## 1. Steps

1. **Requirements:** who uses it, how fresh, how accurate.
2. **Size:** events per day and bytes.
3. **Flow:** source, ingest, store, transform, serve.
4. **Choose** tools and say why.
5. **Failure:** retries, duplicates, backfill, late data.
6. **Operate:** monitoring, cost, security.

## 2. Estimating

10,000 orders a day of 1 KB is about 10 MB a day, under 4 GB a year. That needs no cluster.

## 3. Trade-offs

Every choice gives something up. Say what.

## 4. Going deeper: Numbers worth knowing

Convert volume into rates: 10,000 orders a day is about one every nine seconds on average, but a sale day may concentrate most of them into two hours. Design for the peak and say how much headroom you assume.

Also state what may be lost or delayed. A dashboard and a payment ledger deserve very different guarantees.

## 5. In more depth: Asking good questions

Ask about readers and decisions, not only data: who looks, how often, and what they do if the number is wrong. Ask how much history is needed, what must be private and what already exists.

Then separate **functional** needs, such as sales by city, from **non-functional** ones, such as freshness, availability, cost and security. The second group usually decides the architecture.

Estimate roughly: events per day, bytes per event, growth per year and peak-to-average ratio. An answer within a factor of ten is enough to rule designs in or out.

Present the simplest design that meets the needs, then say what would force the next step. Complexity added before it is needed must still be run and repaired.

ChaiKart's 10 MB a day fits one database and a scheduled job.

## Common mistakes

- Drawing tools before asking about freshness.
- Designing for a scale that will not arrive.

## Interview tip

State assumptions aloud and check them.
`;

export const questions = [
  { id: 'sys-q1', topic: 'sys-l01', q: "First step in design?", options: ["Clarify requirements", "Pick Kafka", "Buy servers", "Write SQL"], answer: 0, exp: "Correct answer: Clarify requirements." },
  { id: 'sys-q2', topic: 'sys-l01', q: "10,000 orders of 1 KB a day is about?", options: ["10 GB a day", "1 TB a day", "10 KB a day", "10 MB a day"], answer: 3, exp: "Correct answer: 10 MB a day." },
  { id: 'sys-q3', topic: 'sys-l01', q: "Freshness 'next morning' suggests?", options: ["Millisecond streaming", "No pipeline", "A daily batch", "Manual typing"], answer: 2, exp: "Correct answer: A daily batch." },
  { id: 'sys-q4', topic: 'sys-l01', q: "Which should every design cover?", options: ["Only the happy path", "Failure and reruns", "Logo colour", "Nothing after launch"], answer: 1, exp: "Correct answer: Failure and reruns." },
  { id: 'sys-q5', topic: 'sys-l01', q: "A good answer to a choice includes?", options: ["Only praise", "What is given up", "A brand name only", "No reason"], answer: 1, exp: "Correct answer: What is given up." },
];

export const flashcards = [
  { id: 'sys-f1', topic: 'sys-l01', front: "Requirements?", back: "Users, freshness, accuracy." },
  { id: 'sys-f2', topic: 'sys-l01', front: "Estimate?", back: "Volume per day." },
  { id: 'sys-f3', topic: 'sys-l01', front: "Layers?", back: "Ingest, store, transform, serve." },
  { id: 'sys-f4', topic: 'sys-l01', front: "Trade-off?", back: "Gain and cost." },
];
