export const note = `
# How a Spark application runs

**In simple words:** One program plans the work, many workers do it.

## The ChaiKart example

A year of ChaiKart sales is too large for one machine. The driver splits the work; executors each add up their own share.

## 1. The parts

| Part | Job |
|---|---|
| **Driver** | runs your code, builds the plan, schedules tasks |
| **Executor** | a process on a worker that runs tasks and stores cached data |
| **Cluster manager** | gives out machines: YARN, Kubernetes or standalone |
| **Partition** | a slice of the data |

## 2. Cores and parallelism

Each executor has cores. One core runs one task at a time. Four executors with four cores run sixteen tasks at once.

## 3. Where results go

Results stay spread across executors until you write them. **collect()** pulls everything to the driver, which can run out of memory.

## 4. Going deeper: Client and cluster mode

In client mode the driver runs where you submitted the job, such as a notebook server. In cluster mode it runs inside the cluster, which suits scheduled jobs because the submitting machine can disconnect.

Executors may be lost, for example when a machine is reclaimed. Spark reruns their tasks elsewhere, but losing the driver ends the application.

## Common mistakes

- Calling collect() on a large DataFrame.
- Expecting more speed from more cores than there are partitions.

## Interview tip

Describe driver, executor, partition and task in one breath.
`;

export const questions = [
  { id: 'spk-q1', topic: 'spk-l01', q: "Which part builds the execution plan?", options: ["Driver", "Executor", "Disk", "Partition"], answer: 0, exp: "Correct answer: Driver." },
  { id: 'spk-q2', topic: 'spk-l01', q: "Who runs the tasks?", options: ["The driver only", "The cluster manager", "The client's browser", "Executors"], answer: 3, exp: "Correct answer: Executors." },
  { id: 'spk-q3', topic: 'spk-l01', q: "4 executors with 4 cores each run how many tasks at once?", options: ["4", "8", "16", "1"], answer: 2, exp: "Correct answer: 16." },
  { id: 'spk-q4', topic: 'spk-l01', q: "Why can collect() be dangerous?", options: ["It deletes data", "All data moves to the driver", "It disables executors", "It stops the cluster manager"], answer: 1, exp: "Correct answer: All data moves to the driver." },
  { id: 'spk-q5', topic: 'spk-l01', q: "What is a partition?", options: ["A user account", "A slice of the data", "A log file", "A network cable"], answer: 1, exp: "Correct answer: A slice of the data." },
];

export const flashcards = [
  { id: 'spk-f1', topic: 'spk-l01', front: "Driver?", back: "Plans and schedules." },
  { id: 'spk-f2', topic: 'spk-l01', front: "Executor?", back: "Runs tasks, holds cache." },
  { id: 'spk-f3', topic: 'spk-l01', front: "Core?", back: "One task at a time." },
  { id: 'spk-f4', topic: 'spk-l01', front: "collect()?", back: "Brings all rows to the driver." },
];
