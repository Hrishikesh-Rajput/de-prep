export const note = `
# Data skew

**In simple words:** One key has most of the rows, so one task does most of the work.

## The ChaiKart example

A company account, BulkCo, places 90 percent of the orders. Joining on cust_id sends them all to one task.

## 1. Finding it

Count rows per key. In the Spark UI, one task runs far longer than the others.

## 2. Fixes

| Fix | Idea |
|---|---|
| Adaptive execution | splits skewed partitions in sort-merge joins |
| Broadcast join | small table is copied, no shuffle of the big one |
| Salting | add a random suffix to the hot key |
| Separate path | handle the hot key on its own |
| Filter early | drop NULL or useless keys |

## 3. Salting

Give each BulkCo row a salt from 0 to 3, copy BulkCo's row in the small table four times with each salt, and join on key plus salt.

## 4. Going deeper: Cost of salting

Salting spreads a hot key at the price of copying the matching rows on the other side once per salt value, and of extra code. Salt only the known hot keys and choose the number from how far the largest task exceeds the median.

For aggregations, salt, aggregate partially, then aggregate again without the salt. This works for sums and counts, not directly for an average.

## Common mistakes

- Only adding executors; the hot key still goes to one task.
- Salting every key when one is hot.

## Interview tip

Detect, explain, then give two fixes and their costs.
`;

export const questions = [
  { id: 'spk-q26', topic: 'spk-l06', q: "Data skew means?", options: ["Data is encrypted", "Rows are very uneven across keys", "All keys are equal", "A file is missing"], answer: 1, exp: "Correct answer: Rows are very uneven across keys." },
  { id: 'spk-q27', topic: 'spk-l06', q: "Why does adding executors not help much?", options: ["One key still goes to one task", "Spark forbids it", "It deletes keys", "Tasks merge"], answer: 0, exp: "Correct answer: One key still goes to one task." },
  { id: 'spk-q28', topic: 'spk-l06', q: "Salting means?", options: ["Encrypting data", "Sorting by name", "Caching results", "Adding a suffix to spread a hot key"], answer: 3, exp: "Correct answer: Adding a suffix to spread a hot key." },
  { id: 'spk-q29', topic: 'spk-l06', q: "Which avoids shuffling the large table?", options: ["Sort-merge join", "groupByKey", "repartition by the hot key", "Broadcast join"], answer: 3, exp: "Correct answer: Broadcast join." },
  { id: 'spk-q30', topic: 'spk-l06', q: "Common hidden source of skew?", options: ["Short column names", "Comments", "Many NULL keys", "Small files only"], answer: 2, exp: "Correct answer: Many NULL keys." },
];

export const flashcards = [
  { id: 'spk-f21', topic: 'spk-l06', front: "Skew symptom?", back: "One long task." },
  { id: 'spk-f22', topic: 'spk-l06', front: "Salting?", back: "Split the hot key." },
  { id: 'spk-f23', topic: 'spk-l06', front: "AQE skew join?", back: "Splits large partitions." },
  { id: 'spk-f24', topic: 'spk-l06', front: "Broadcast?", back: "Copy the small side." },
];
