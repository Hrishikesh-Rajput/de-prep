export const note = `
# Keeping it running

**In simple words:** Someone must run the scheduler, the database and the workers.

## The ChaiKart example

The single server restarted and no one noticed for a day.

## 1. Managed or self run

| Choice | Examples |
|---|---|
| managed | Amazon MWAA, Google Managed Service for Apache Airflow (formerly Cloud Composer), Astronomer |
| self run | Docker Compose for trials, Kubernetes with Helm |

## 2. What must survive

The metadata database. Back it up.

## 3. Deploying DAGs

From Git, through CI, the same way every time.

## 4. Secrets

A secrets backend rather than plain variables.

## 5. Watch Airflow itself

Scheduler heartbeat, queue length, parse time, database size. An outside check should confirm that runs happen.

## 6. Upgrades

Read release notes, test in a copy, upgrade providers deliberately.

## In more depth

**Catch up.** A DAG with catchup enabled can launch many past runs after an outage or a new start date. Set it deliberately and limit active runs.

**Metadata grows.** Old task records slow the interface and the scheduler. Clean them on a schedule, following your version's supported command.

**Runbook.** Write what to do when the scheduler stops, the database fills or runs pile up, so the person woken at night does not invent it.

## Common mistakes

- Editing DAG files on the server.
- Relying on Airflow to report that Airflow is down.

## Interview tip

List what you monitor.
`;

export const questions = [
  { id: 'air-q46', topic: 'air-l10', q: "Which is a managed Airflow?", options: ["pytest", "Spark UI", "Cloud Composer", "SQLite browser"], answer: 2, exp: "Cloud Composer, since renamed Managed Service for Apache Airflow, is Google's managed Airflow." },
  { id: 'air-q47', topic: 'air-l10', q: "What must be backed up?", options: ["Worker temp files", "The metadata database", "Browser cache", "Nothing"], answer: 1, exp: "It holds run history and task state." },
  { id: 'air-q48', topic: 'air-l10', q: "DAG changes should arrive?", options: ["From Git through CI", "Edited on the server", "By email", "By chat"], answer: 0, exp: "Every change is reviewed and deployed the same way." },
  { id: 'air-q49', topic: 'air-l10', q: "Who reports a dead scheduler?", options: ["An outside check", "The dead scheduler", "Nobody needs to", "The DAG itself"], answer: 0, exp: "A stopped scheduler cannot send its own alert." },
  { id: 'air-q50', topic: 'air-l10', q: "Secrets belong in?", options: ["DAG source", "Task names", "Logs", "A secrets backend"], answer: 3, exp: "A secrets backend protects values and controls who reads them." },
];

export const flashcards = [
  { id: 'air-f37', topic: 'air-l10', front: "Managed?", back: "Provider runs Airflow." },
  { id: 'air-f38', topic: 'air-l10', front: "Metadata DB?", back: "State of all runs." },
  { id: 'air-f39', topic: 'air-l10', front: "Heartbeat?", back: "Scheduler is alive." },
  { id: 'air-f40', topic: 'air-l10', front: "Deploy?", back: "From Git." },
];
