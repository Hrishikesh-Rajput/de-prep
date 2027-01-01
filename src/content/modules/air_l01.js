export const note = `
# Airflow

**In simple words:** Describe your pipeline as tasks with arrows between them; Airflow runs them in order.

## The ChaiKart example

Each night: extract orders, check them, load, then send the report.

## 1. A DAG

A **directed acyclic graph**: arrows, no loops.

~~~python
from airflow.sdk import dag, task

@dag(schedule="@daily", catchup=False)
def chaikart():
    @task
    def extract(): ...
    @task
    def load(rows): ...
    load(extract())

chaikart()
~~~

This is the Airflow 3 import; version 2 uses airflow.decorators.

## 2. The parts

The **scheduler** decides what is due. **Workers** run tasks. The web interface shows each run.

## 3. Good habit

Airflow orchestrates. Heavy processing belongs in the warehouse or Spark.

## 4. Going deeper: Top-level code and versions

Airflow parses DAG files repeatedly, so a database query at the top of a file runs again and again, even when no task is due. Put such work inside tasks.

A running system also needs attention: the metadata database stores every run, and old records should be cleaned. Pin provider package versions, since operators change between releases.

## 5. In more depth: The moving parts

The **scheduler** reads DAG definitions and decides which task instances are ready. An **executor** decides where they run: on the same machine, on a pool of workers or in containers. The **metadata database** records the state of every run, and the web interface reads from it.

A **DAG run** is one execution of the graph for a period. A **task instance** is one task within one run, and it moves through states such as scheduled, queued, running, success, failed or skipped.

Tasks should be independent processes. Do not rely on a variable or a local file from an earlier task, because the next one may run on another machine. Pass a storage path instead.

Make each task one meaningful step. One giant task loses the ability to retry part of the work; hundreds of tiny ones add overhead and clutter.

ChaiKart has four tasks, each safe to rerun alone.

## Common mistakes

- Doing heavy work at the top of the DAG file, which is parsed often.
- Processing large data inside Airflow workers.

## Interview tip

Explain why a DAG cannot contain a loop.
`;

export const questions = [
  { id: 'air-q1', topic: 'air-l01', q: "DAG stands for?", options: ["Directed acyclic graph", "Data access gateway", "Daily automated group", "Database admin guide"], answer: 0, exp: "Correct answer: Directed acyclic graph." },
  { id: 'air-q2', topic: 'air-l01', q: "Why no cycles?", options: ["Airflow dislikes circles", "It uses more disk", "Loops are encrypted", "There would be no valid order to finish"], answer: 3, exp: "Correct answer: There would be no valid order to finish." },
  { id: 'air-q3', topic: 'air-l01', q: "What decides when tasks are due?", options: ["Web page", "Database index", "Scheduler", "The CSV"], answer: 2, exp: "Correct answer: Scheduler." },
  { id: 'air-q4', topic: 'air-l01', q: "Airflow's main role?", options: ["Storing all data", "Orchestration", "Replacing SQL", "Training models only"], answer: 1, exp: "Correct answer: Orchestration." },
  { id: 'air-q5', topic: 'air-l01', q: "Heavy work at DAG file top level?", options: ["Is recommended", "Slows parsing and should be avoided", "Runs only once ever", "Is required"], answer: 1, exp: "Correct answer: Slows parsing and should be avoided." },
];

export const flashcards = [
  { id: 'air-f1', topic: 'air-l01', front: "DAG?", back: "Tasks and dependencies." },
  { id: 'air-f2', topic: 'air-l01', front: "Task?", back: "One unit of work." },
  { id: 'air-f3', topic: 'air-l01', front: "Scheduler?", back: "Triggers due work." },
  { id: 'air-f4', topic: 'air-l01', front: "Orchestrate?", back: "Coordinate, not compute." },
];
