export const note = `
# From action to task

**In simple words:** An action starts a job, a shuffle splits it into stages, and each partition becomes a task.

## The ChaiKart example

"Total sales per city, then show it" reads the orders, regroups them by city, and prints.

## 1. The hierarchy

| Level | Created by |
|---|---|
| **Job** | each action |
| **Stage** | a boundary at every shuffle |
| **Task** | one per partition in a stage |

## 2. Narrow and wide

A **narrow** transformation (filter, select) uses one input partition per output. A **wide** one (groupBy, join) needs data from many partitions, so it shuffles.

## 3. Example

Read, filter, groupBy city, write: one job, two stages. With 8 input partitions and 200 shuffle partitions, that is 208 tasks unless adaptive execution combines them.

## 4. Going deeper: Skipped stages and retries

Shuffle output is written to local disk, so a later job that needs the same shuffle can skip the earlier stage; the UI marks it as skipped.

A failed task is retried several times before the stage fails. Because a task can run more than once, code with outside effects, such as calling an API, may repeat them.

## Common mistakes

- Thinking each transformation is a job.
- Ignoring the default of 200 shuffle partitions on tiny data.

## Interview tip

Count jobs, stages and tasks for a small program aloud.
`;

export const questions = [
  { id: 'spk-q6', topic: 'spk-l02', q: "What creates a job?", options: ["An action", "A filter", "A variable", "An import"], answer: 0, exp: "Correct answer: An action." },
  { id: 'spk-q7', topic: 'spk-l02', q: "What splits stages?", options: ["A comment", "A column name", "A select", "A shuffle"], answer: 3, exp: "Correct answer: A shuffle." },
  { id: 'spk-q8', topic: 'spk-l02', q: "One task processes?", options: ["The whole job", "One user", "One partition in a stage", "All stages"], answer: 2, exp: "Correct answer: One partition in a stage." },
  { id: 'spk-q9', topic: 'spk-l02', q: "Which is a wide transformation?", options: ["filter", "select", "groupBy", "withColumn"], answer: 2, exp: "Correct answer: groupBy." },
  { id: 'spk-q10', topic: 'spk-l02', q: "Default spark.sql.shuffle.partitions?", options: ["1", "200", "8", "5000"], answer: 1, exp: "Correct answer: 200." },
];

export const flashcards = [
  { id: 'spk-f5', topic: 'spk-l02', front: "Job?", back: "Triggered by an action." },
  { id: 'spk-f6', topic: 'spk-l02', front: "Stage?", back: "Work between shuffles." },
  { id: 'spk-f7', topic: 'spk-l02', front: "Task?", back: "One partition's work." },
  { id: 'spk-f8', topic: 'spk-l02', front: "Wide?", back: "Needs a shuffle." },
];
