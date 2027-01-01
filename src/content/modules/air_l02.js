export const note = `
# Schedules

**In simple words:** Each run stands for a period of data. Use that period, not the clock.

## The ChaiKart example

The run that handles 1 March may be executed later, for example after a fix.

## 1. The run date

Every run has a logical date, and interval schedules have a data interval. A task should read the data for that period.

~~~text
WHERE order_date = '{{ ds }}'
~~~

## 2. Catchup and backfill

**catchup** creates runs for past periods that were missed. A **backfill** deliberately runs a range of past dates.

## 3. Idempotency

Because runs can be repeated, each must replace its own period instead of appending.

**Airflow 3 changed the default.** A plain schedule such as @daily now uses a trigger timetable: the logical date is the moment the run fires. The run at midnight on 2 March has ds = 2 March and must read the day before. In Airflow 2 the same run had ds = 1 March. To keep the old meaning, use CronDataIntervalTimetable. The filter above assumes that interval style.

## 4. Going deeper: Concurrency during backfill

A large backfill can start many runs together and overload the source or warehouse. Limit active runs for the DAG and use pools to cap tasks that share a resource.

Run one past date first and check the result before launching a year. If each day depends on the previous one, the runs must be ordered.

## 5. In more depth: Intervals in detail

With an interval timetable, a run covers a window and starts after that window has ended, since the data is only complete then. A daily run for 1 March therefore executes just after midnight at the start of 2 March in that style of schedule.

Check which timetable your DAG uses before writing date filters. Airflow 3 also turns catchup off by default; Airflow 2 turned it on.

Set the DAG's time zone deliberately. A run "per day" in UTC splits an Indian business day at 05:30.

Besides time, runs can be started by the arrival of data: a task that produces an asset (called a dataset in Airflow 2) can trigger the DAG that consumes it, which avoids guessing how long the first one takes.

For a backfill, check that the code for old dates still works: source columns may not have existed then.

ChaiKart defines a day as midnight to midnight in Pune.

## Common mistakes

- Using today's date inside a task.
- Appending on rerun.

## Interview tip

Explain how you would reload last week safely.
`;

export const questions = [
  { id: 'air-q6', topic: 'air-l02', q: "Why not use today's date in a task?", options: ["Reruns and backfills would process the wrong day", "Dates are illegal", "It is slower", "Airflow has no clock"], answer: 0, exp: "Correct answer: Reruns and backfills would process the wrong day." },
  { id: 'air-q7', topic: 'air-l02', q: "A backfill does what?", options: ["Deletes old runs", "Doubles workers", "Creates users", "Runs past periods"], answer: 3, exp: "Correct answer: Runs past periods." },
  { id: 'air-q8', topic: 'air-l02', q: "catchup controls?", options: ["The log colour", "The database type", "Whether missed periods are run", "The number of columns"], answer: 2, exp: "Correct answer: Whether missed periods are run." },
  { id: 'air-q9', topic: 'air-l02', q: "Safe rerun means?", options: ["Append again", "Skip silently", "Replace that period's data", "Delete the table"], answer: 2, exp: "Correct answer: Replace that period's data." },
  { id: 'air-q10', topic: 'air-l02', q: "ds in a template is?", options: ["A dataset size", "The run's logical date as text", "A server name", "A delay"], answer: 1, exp: "Correct answer: The run's logical date as text." },
];

export const flashcards = [
  { id: 'air-f5', topic: 'air-l02', front: "Logical date?", back: "Which period the run is for." },
  { id: 'air-f6', topic: 'air-l02', front: "Backfill?", back: "Run history." },
  { id: 'air-f7', topic: 'air-l02', front: "catchup?", back: "Auto-create missed runs." },
  { id: 'air-f8', topic: 'air-l02', front: "Idempotent load?", back: "Overwrite the period." },
];
