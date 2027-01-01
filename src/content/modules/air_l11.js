export const note = `
# Choosing an orchestrator

**In simple words:** All of them run steps in order; they differ in how you describe the work.

## The ChaiKart example

A small team on Azure chooses one.

## 1. Comparison

| Tool | Centre of design |
|---|---|
| Airflow | tasks and schedules in Python, large ecosystem |
| Dagster | the data assets that are produced |
| Prefect | Python flows with little ceremony |
| Azure Data Factory | visual pipelines and copy activities |

## 2. Questions to ask

Who writes pipelines, which systems are connected, who operates it, and what already exists.

## 3. Task view or asset view

Task centred tools say what to run. Asset centred tools say what should exist and how fresh.

## 4. Lock in

Keep business logic in plain modules and SQL so it can move.

## 5. Simplest option

One scheduled script may be enough.

## In more depth

**Data Factory strengths.** Many ready connectors, no servers and a low entry point for copying data. Complex logic is harder to read and test in a visual designer.

**Airflow strengths.** Pipelines are code, with a large set of integrations, but you or a provider must operate it.

**Mixing is common.** An orchestrator starts a Data Factory copy, then a Spark job, then dbt. Keep one place that shows the whole run.

## Common mistakes

- Adopting a platform for two jobs.
- Logic trapped inside the orchestrator.

## Interview tip

Compare two on a concrete need.
`;

export const questions = [
  { id: 'air-q51', topic: 'air-l11', q: "Which is asset centred by design?", options: ["cron", "Kafka", "Dagster", "Docker"], answer: 2, exp: "Dagster is designed around the data assets that should exist." },
  { id: 'air-q52', topic: 'air-l11', q: "Data Factory is mainly?", options: ["A Python library only", "Visual pipelines on Azure", "A warehouse", "A message queue"], answer: 1, exp: "It is Azure's managed service for building pipelines visually." },
  { id: 'air-q53', topic: 'air-l11', q: "Keep business logic where?", options: ["Inside operator settings", "In plain modules and SQL", "In the UI only", "In names"], answer: 1, exp: "Plain code can be tested and moved to another tool." },
  { id: 'air-q54', topic: 'air-l11', q: "Two small jobs may need only?", options: ["A simple scheduler", "A large cluster", "Four orchestrators", "A new team"], answer: 0, exp: "Extra platforms add more to run than they save." },
  { id: 'air-q55', topic: 'air-l11', q: "A key question?", options: ["What colour is the UI", "How old is the name", "How long are logs", "Who will operate it"], answer: 3, exp: "Someone has to keep it running, which shapes the choice." },
];

export const flashcards = [
  { id: 'air-f41', topic: 'air-l11', front: "Airflow?", back: "Python task DAGs." },
  { id: 'air-f42', topic: 'air-l11', front: "Dagster?", back: "Assets." },
  { id: 'air-f43', topic: 'air-l11', front: "Prefect?", back: "Python flows." },
  { id: 'air-f44', topic: 'air-l11', front: "ADF?", back: "Azure visual pipelines." },
];
