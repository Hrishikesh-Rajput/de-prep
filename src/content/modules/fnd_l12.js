export const note = `
# Reliable pipelines

**In simple words:** Things will fail. A good pipeline runs steps in the right order, tries again, and does no harm when repeated.

## The ChaiKart example

The load runs: extract orders, check them, load them, refresh the report. If the check fails, the report must not refresh with bad data.

## 1. Orchestration

A tool such as Airflow or Azure Data Factory runs tasks in order. The order forms a **DAG**: a graph with no loops.

~~~text
extract  ->  check  ->  load  ->  refresh report
~~~

## 2. Retries and alerts

Retry short-lived errors a few times with a delay. If it still fails, alert a person.

## 3. Idempotency

An idempotent step gives the same result whether it runs once or three times.

| Approach | Rerun result |
|---|---|
| Append blindly | duplicate rows |
| MERGE on order_id | same rows |
| Replace the day's partition | same rows |

## 4. Backfill

Running the pipeline again for past dates, for example after fixing a bug.

## 5. SLA

A promise such as "the report is ready by 07:00".

## 6. Going deeper: Design for the rerun

Assume every task will be run again: after a crash, during a backfill, or by a nervous colleague. A task is safe when it takes the period to process as input and replaces that period's output.

Also separate **retry** from **recovery**. A retry repeats the same work soon. Recovery rebuilds after a fix, possibly for many past days, and needs the raw input to still exist.

## Common mistakes

- Steps that cannot safely run twice.
- Alerts nobody owns.
- Hard-coding today's date, which breaks backfills.

## Interview tip

"How do you make a pipeline reliable?" Idempotent steps, retries, checks, alerts and a backfill plan.
`;

export const questions = [
  { id: 'fnd-q56', topic: 'fnd-l12', q: "ChaiKart reruns last night's load and no rows are duplicated. The load is?", options: ["Idempotent", "Volatile", "Unindexed", "Denormalized"], answer: 0, exp: "Correct answer: Idempotent." },
  { id: 'fnd-q57', topic: 'fnd-l12', q: "What is a DAG in orchestration?", options: ["A type of database file", "A backup copy", "A chart colour", "Tasks and their order, with no loops"], answer: 3, exp: "Correct answer: Tasks and their order, with no loops." },
  { id: 'fnd-q58', topic: 'fnd-l12', q: "The quality check fails. What should happen to the report refresh?", options: ["Run anyway", "Run twice", "It should not run", "Delete the report"], answer: 2, exp: "Correct answer: It should not run." },
  { id: 'fnd-q59', topic: 'fnd-l12', q: "Running the pipeline again for last month is called?", options: ["Failover", "Backfill", "Vacuum", "Sharding"], answer: 1, exp: "Correct answer: Backfill." },
  { id: 'fnd-q60', topic: 'fnd-l12', q: "\"The report is ready by 07:00\" is an example of?", options: ["An SLA", "A foreign key", "A schema", "A partition"], answer: 0, exp: "Correct answer: An SLA." },
];

export const flashcards = [
  { id: 'fnd-f45', topic: 'fnd-l12', front: "Idempotent?", back: "Running again changes nothing more. ChaiKart merges on order_id." },
  { id: 'fnd-f46', topic: 'fnd-l12', front: "DAG?", back: "Tasks with dependencies and no loops." },
  { id: 'fnd-f47', topic: 'fnd-l12', front: "Retry vs alert?", back: "Retry short errors. Alert when retries run out." },
  { id: 'fnd-f48', topic: 'fnd-l12', front: "Backfill?", back: "Reprocessing past dates." },
];
