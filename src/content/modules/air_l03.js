export const note = `
# Building blocks

**In simple words:** Operators do work, sensors wait for something, XCom passes small messages.

## The ChaiKart example

Wait for the courier file, load it, and tell the next task how many rows arrived.

## 1. The pieces

| Piece | Use |
|---|---|
| operator | a ready-made task type: SQL, shell, Python |
| sensor | waits for a file, a partition or another event |
| connection | stored address and credentials |
| XCom | small values between tasks |

## 2. XCom is small

Pass a path or a count, not a dataset. Write the data to storage and pass its location.

## 3. Sensors

Set a timeout. Use reschedule or deferrable modes so a waiting sensor does not hold a worker slot.

## 4. Going deeper: Deferrable operators

A deferrable operator starts outside work, then hands the waiting to a lightweight process called the triggerer, freeing the worker slot. It resumes when the outside job finishes.

This suits long warehouse queries and cluster jobs. Keep credentials in connections, so the same DAG works in test and production by changing configuration only.

## 5. In more depth: Choosing the right block

Prefer a ready-made operator from a provider package when it fits, because connection handling and errors are already solved. Write a Python task for your own logic, and move anything substantial into a normal module that can be tested without Airflow.

A **hook** is the lower layer that operators use to talk to a system, and you can use it inside your own task.

**Dynamic task mapping** creates task instances at run time, for example one per file that arrived, each retried on its own.

**Task groups** keep large graphs readable without changing how they run.

Sensors in poke mode hold a worker for the whole wait; reschedule mode releases it between checks; deferrable sensors hand waiting to the triggerer. With many sensors, the difference decides whether other work can run at all.

ChaiKart maps one load task over each courier file of the night.

## Common mistakes

- Putting large data in XCom.
- A sensor that waits for ever.

## Interview tip

Say what you would pass between tasks and why.
`;

export const questions = [
  { id: 'air-q11', topic: 'air-l03', q: "A sensor's job?", options: ["Wait for a condition", "Encrypt files", "Create charts", "Delete DAGs"], answer: 0, exp: "Correct answer: Wait for a condition." },
  { id: 'air-q12', topic: 'air-l03', q: "XCom is meant for?", options: ["Large datasets", "Video", "Backups", "Small values"], answer: 3, exp: "Correct answer: Small values." },
  { id: 'air-q13', topic: 'air-l03', q: "Where should credentials go?", options: ["In the DAG code", "In the task name", "In XCom", "Connections or a secret backend"], answer: 3, exp: "Correct answer: Connections or a secret backend." },
  { id: 'air-q14', topic: 'air-l03', q: "A sensor should always have?", options: ["A chart", "A second database", "A timeout", "No limit"], answer: 2, exp: "Correct answer: A timeout." },
  { id: 'air-q15', topic: 'air-l03', q: "Reschedule mode helps because?", options: ["It skips the check", "The worker slot is freed while waiting", "It doubles the data", "It disables retries"], answer: 1, exp: "Correct answer: The worker slot is freed while waiting." },
];

export const flashcards = [
  { id: 'air-f9', topic: 'air-l03', front: "Operator?", back: "Task template." },
  { id: 'air-f10', topic: 'air-l03', front: "Sensor?", back: "Waits." },
  { id: 'air-f11', topic: 'air-l03', front: "XCom?", back: "Small messages." },
  { id: 'air-f12', topic: 'air-l03', front: "Connection?", back: "Stored credentials." },
];
