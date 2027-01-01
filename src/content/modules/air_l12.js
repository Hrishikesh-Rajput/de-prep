export const note = `
# Knowing the state

**In simple words:** Record what ran, how long, and whether the data is on time.

## The ChaiKart example

"Is the report ready?" should not need a person to check.

## 1. Three signals

| Signal | Example |
|---|---|
| logs | what a task did |
| metrics | duration, rows, failures |
| lineage | what depends on what |

## 2. Targets

Promise a time for the data, not for a task: "sales ready by 02:00 on 99 percent of days".

## 3. Deadline alerts

Alert when the deadline is at risk, even if nothing failed. Airflow 3 removed the old SLA feature. Newer 3.x versions offer Deadline Alerts instead, and an sla setting left in old code no longer alerts anyone.

## 4. One view

A small status page with last success and freshness per table saves many questions.

## 5. Learn

After a miss, record the cause and the change.

## In more depth

**Error budget.** A 99 percent target allows about three late days a year. While there is budget left you can take risks; when it is gone, spend effort on reliability.

**Alert on symptoms.** "Sales not ready by 02:00" matters to people. "One task retried" usually does not. Too many alerts teach people to ignore them.

**Volume checks.** A run that succeeds with a tenth of the usual rows should alert as loudly as a failure.

## Common mistakes

- Alerts only on failure, not on lateness.
- Green tasks with empty data.

## Interview tip

Give one SLO and how you measure it.
`;

export const questions = [
  { id: 'air-q56', topic: 'air-l12', q: "A good target is about?", options: ["How pretty the DAG is", "Number of operators", "When data is ready", "Worker names"], answer: 2, exp: "Users care whether the data is there in time." },
  { id: 'air-q57', topic: 'air-l12', q: "Lateness without failure?", options: ["Is impossible", "Never matters", "Still needs an alert", "Is a success"], answer: 2, exp: "A job can be very late without any task failing." },
  { id: 'air-q58', topic: 'air-l12', q: "Which is a metric?", options: ["A code comment", "Task duration", "A logo", "A licence"], answer: 1, exp: "A metric is a number measured over time." },
  { id: 'air-q59', topic: 'air-l12', q: "Green tasks, empty table means?", options: ["Data checks are missing", "All is well", "Too many alerts", "Fast hardware"], answer: 0, exp: "Success only means the code ran, not that the data is right." },
  { id: 'air-q60', topic: 'air-l12', q: "After a missed target?", options: ["Delete logs", "Hide it", "Blame a person", "Record cause and change"], answer: 3, exp: "Recording the cause stops the same miss happening again." },
];

export const flashcards = [
  { id: 'air-f45', topic: 'air-l12', front: "SLI?", back: "Measured value." },
  { id: 'air-f46', topic: 'air-l12', front: "SLO?", back: "Target." },
  { id: 'air-f47', topic: 'air-l12', front: "Freshness?", back: "Age of newest data." },
  { id: 'air-f48', topic: 'air-l12', front: "Status page?", back: "Shared view." },
];
