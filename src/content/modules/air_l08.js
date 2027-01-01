export const note = `
# Where tasks run

**In simple words:** The executor decides which machines do the work.

## The ChaiKart example

Ten tasks a night became five hundred.

## 1. Executors

| Executor | Runs tasks | Fits |
|---|---|---|
| Local | processes on one machine | small setups |
| Celery | a pool of workers via a queue | many short tasks |
| Kubernetes | one pod per task | isolation and varied sizes |

## 2. Limits that matter

Parallelism for the whole system, active tasks per DAG, active runs, and **pools** for shared resources.

## 3. Queues

Send heavy tasks to bigger workers.

## 4. Scheduler health

Slow DAG file parsing delays everything. Keep top level code light.

## 5. Push work out

The warehouse or Spark should do heavy processing; Airflow waits.

## In more depth

**Reading the states.** Scheduled means ready but not yet sent to a worker; queued means sent and waiting; running means executing. A pile up in one state points to a different limit.

**Isolation.** One pod per task allows different libraries and sizes, at the price of start up time. Very short tasks feel that overhead.

**Priority weight** lets the important pipeline go first when slots are scarce.

## Common mistakes

- Adding workers when a pool or limit is the constraint.
- Processing big files on the worker.

## Interview tip

Say why tasks sit in scheduled or queued state.
`;

export const questions = [
  { id: 'air-q36', topic: 'air-l08', q: "Which gives one pod per task?", options: ["Local executor", "Kubernetes executor", "Celery only", "No executor"], answer: 1, exp: "The Kubernetes executor starts a separate pod for each task." },
  { id: 'air-q37', topic: 'air-l08', q: "A pool limits?", options: ["Log size", "Tasks using a shared resource", "Users", "Column count"], answer: 1, exp: "A pool caps how many tasks may use a resource at once." },
  { id: 'air-q38', topic: 'air-l08', q: "Tasks stuck queued may mean?", options: ["No free worker or slot", "Too much disk", "A finished run", "Wrong colour"], answer: 0, exp: "Queued tasks are waiting for capacity." },
  { id: 'air-q39', topic: 'air-l08', q: "Heavy processing belongs?", options: ["In the scheduler", "In the DAG file", "In XCom", "In the warehouse or Spark"], answer: 3, exp: "Airflow should coordinate; heavy engines should do the computing." },
  { id: 'air-q40', topic: 'air-l08', q: "Slow DAG parsing?", options: ["Speeds tasks", "Adds workers", "Delays scheduling", "Has no effect"], answer: 2, exp: "The scheduler must parse files to know what to run." },
];

export const flashcards = [
  { id: 'air-f29', topic: 'air-l08', front: "Executor?", back: "Where tasks run." },
  { id: 'air-f30', topic: 'air-l08', front: "Pool?", back: "Concurrency limit." },
  { id: 'air-f31', topic: 'air-l08', front: "Queue?", back: "Route to workers." },
  { id: 'air-f32', topic: 'air-l08', front: "Parallelism?", back: "System wide limit." },
];
