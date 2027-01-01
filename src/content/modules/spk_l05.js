export const note = `
# The Spark UI

**In simple words:** A web page that shows what ran, how long it took and where data moved.

## The ChaiKart example

The nightly report used to take 5 minutes and now takes 50.

## 1. Where to look

| Tab | Shows |
|---|---|
| Jobs | each action and its time |
| Stages | tasks, shuffle size, spill |
| SQL / DataFrame | the physical plan |
| Executors | memory, failures, garbage collection |
| Storage | cached data |

## 2. Reading a slow stage

- One task far longer than the median: **skew**.
- Large shuffle read and write: a costly join or groupBy.
- **Spill**: data did not fit in memory and went to disk.
- High garbage collection time: memory pressure.

## 3. Method

Find the longest job, then its longest stage, then compare its tasks.

## 4. Going deeper: The physical plan

Read the plan from the bottom up: scans at the bottom, then filters, exchanges and joins. An Exchange is a shuffle. Look for pushed filters on the scan and for the join type chosen.

Adaptive query execution can change the plan while running, so compare the final plan in the UI with the one printed before execution.

## Common mistakes

- Adding machines before looking.
- Judging by total time only.

## Interview tip

Explain how you would spot skew from the task times.
`;

export const questions = [
  { id: 'spk-q21', topic: 'spk-l05', q: "One task much slower than the rest suggests?", options: ["Fast network", "Data skew", "Correct partitioning", "A syntax error"], answer: 1, exp: "Correct answer: Data skew." },
  { id: 'spk-q22', topic: 'spk-l05', q: "Spill means?", options: ["Data went from memory to disk", "Data was deleted", "A job finished", "A new executor"], answer: 0, exp: "Correct answer: Data went from memory to disk." },
  { id: 'spk-q23', topic: 'spk-l05', q: "Where do you see the physical plan?", options: ["The desktop", "A CSV file", "The driver's clock", "SQL / DataFrame tab"], answer: 3, exp: "Correct answer: SQL / DataFrame tab." },
  { id: 'spk-q24', topic: 'spk-l05', q: "First step for a slow job?", options: ["Double the cluster", "Delete the cache", "Find the longest job and stage", "Rewrite in another language"], answer: 2, exp: "Correct answer: Find the longest job and stage." },
  { id: 'spk-q25', topic: 'spk-l05', q: "High garbage collection time points to?", options: ["Good tuning", "Small data", "Memory pressure", "No partitions"], answer: 2, exp: "Correct answer: Memory pressure." },
];

export const flashcards = [
  { id: 'spk-f17', topic: 'spk-l05', front: "Skew sign?", back: "Max task time far above median." },
  { id: 'spk-f18', topic: 'spk-l05', front: "Spill?", back: "Memory overflow to disk." },
  { id: 'spk-f19', topic: 'spk-l05', front: "Stages tab?", back: "Shuffle and task metrics." },
  { id: 'spk-f20', topic: 'spk-l05', front: "Executors tab?", back: "Memory and failures." },
];
