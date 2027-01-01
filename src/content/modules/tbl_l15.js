export const note = `
# Scheduling work

**In simple words:** A job is a set of tasks with dependencies, a trigger and alerts.

## The ChaiKart example

Load, clean, summarise, then refresh the dashboard.

## 1. Tasks

Notebook, Python, SQL, pipeline or dbt tasks, joined into a graph.

## 2. Triggers

A schedule, a file arriving, a table being updated, or continuous running.

## 3. Parameters

Pass the run date to every task. Small values can be passed between tasks; data goes through tables.

## 4. Reliability

Set retries, timeouts, a limit on concurrent runs and notifications. **Repair run** reruns only failed and dependent tasks.

## 5. As code

Define jobs in files, for example with Declarative Automation Bundles (called Databricks Asset Bundles until March 2026), so they are reviewed and deployed like code.

## 6. Jobs or Airflow

Built in jobs suit work inside Databricks. An external orchestrator helps when a pipeline spans many systems.

## Common mistakes

- Editing production jobs by hand.
- Allowing overlapping runs of a load that is not safe.

## Interview tip

Explain repair run with a failed middle task.
`;

export const questions = [
  { id: 'tbl-q71', topic: 'tbl-l15', q: "Repair run does what?", options: ["Deletes the job", "Reruns every job", "Restarts the workspace", "Reruns failed and dependent tasks"], answer: 3, exp: "Successful tasks are kept, so only the broken part of the graph runs again." },
  { id: 'tbl-q72', topic: 'tbl-l15', q: "Which can trigger a job?", options: ["A font change", "A new avatar", "A new file arriving", "A comment"], answer: 2, exp: "Jobs can start when new files appear, besides schedules." },
  { id: 'tbl-q73', topic: 'tbl-l15', q: "Why limit concurrent runs?", options: ["To save column names", "To hide logs", "Overlapping loads can conflict", "It is required for SQL"], answer: 2, exp: "Two runs writing the same table at once can clash or double data." },
  { id: 'tbl-q74', topic: 'tbl-l15', q: "Large data between tasks should go through?", options: ["Task values", "Tables", "Widgets", "Emails"], answer: 1, exp: "Task values are for small items; datasets belong in tables." },
  { id: 'tbl-q75', topic: 'tbl-l15', q: "Jobs as code gives?", options: ["Review and repeatable deployment", "Faster CPUs", "Free storage", "No alerts"], answer: 0, exp: "Definitions in files are reviewed, versioned and deployed the same way each time." },
];

export const flashcards = [
  { id: 'tbl-f57', topic: 'tbl-l15', front: "Task graph?", back: "Steps and dependencies." },
  { id: 'tbl-f58', topic: 'tbl-l15', front: "Trigger?", back: "What starts it." },
  { id: 'tbl-f59', topic: 'tbl-l15', front: "Repair?", back: "Rerun the failed part." },
  { id: 'tbl-f60', topic: 'tbl-l15', front: "Bundle?", back: "Job defined in files." },
];
