export const note = `
# Choosing compute

**In simple words:** Pick the kind of machine group that fits how the work arrives.

## The ChaiKart example

Analysts explore by day; a load runs at 1 a.m.; dashboards query all morning.

## 1. Types

| Compute | For |
|---|---|
| all-purpose cluster | interactive notebooks |
| job compute | one scheduled run, then gone |
| SQL warehouse | SQL and dashboards |
| serverless | managed for you, quick start |

## 2. Sizing

A **driver** plus **workers**. Autoscaling changes the worker count with load. Auto-termination stops an idle cluster.

## 3. Runtime

Each cluster runs a Databricks Runtime version, which fixes the Spark and library versions. Choose a long-term support release for production and upgrade on purpose.

## 4. Policies

Cluster policies limit size and require settings, so one person cannot start a very expensive cluster by accident.

## 5. Spot and on-demand

Workers can use cheaper spot machines; keep the driver on demand.

## In more depth

**What you give up writing.** In a handwritten pipeline you manage checkpoints, order, retries and table creation. Here those follow from the definitions, which removes a common source of bugs.

**Full refresh.** Changing logic may require recomputing a table from its source. If the source no longer keeps old data, a refresh of a streaming table can lose history, so check retention first.

**When not to use it.** Calls to outside APIs, unusual control flow or very custom writes are usually clearer in ordinary jobs. Both styles can live in one platform.

## Common mistakes

- Scheduling jobs on an all-purpose cluster.
- No auto-termination.

## Interview tip

Match three workloads to three compute types.
`;

export const questions = [
  { id: 'tbl-q36', topic: 'tbl-l08', q: "A nightly scheduled load should use?", options: ["A shared all-purpose cluster left on", "Job compute", "A laptop", "A dashboard"], answer: 1, exp: "Job compute starts for the run and ends with it, so you do not pay while idle." },
  { id: 'tbl-q37', topic: 'tbl-l08', q: "Auto-termination does what?", options: ["Deletes tables", "Stops idle clusters", "Retries jobs", "Adds workers"], answer: 1, exp: "An idle cluster still costs money, so it is stopped after a set time." },
  { id: 'tbl-q38', topic: 'tbl-l08', q: "Dashboards and SQL fit?", options: ["SQL warehouse", "Job compute only", "Driver only", "Git folder"], answer: 0, exp: "A SQL warehouse is built for many short queries from analysts and dashboards." },
  { id: 'tbl-q39', topic: 'tbl-l08', q: "A runtime version fixes?", options: ["Table names", "Cloud region", "User roles", "Spark and library versions"], answer: 3, exp: "The runtime bundles particular versions of Spark and libraries." },
  { id: 'tbl-q40', topic: 'tbl-l08', q: "Cluster policies help to?", options: ["Write SQL", "Create data", "Limit cost and settings", "Avoid logging"], answer: 2, exp: "A policy restricts sizes and settings, which prevents expensive mistakes." },
];

export const flashcards = [
  { id: 'tbl-f29', topic: 'tbl-l08', front: "All-purpose?", back: "Interactive." },
  { id: 'tbl-f30', topic: 'tbl-l08', front: "Job compute?", back: "Per run." },
  { id: 'tbl-f31', topic: 'tbl-l08', front: "Autoscale?", back: "Workers follow load." },
  { id: 'tbl-f32', topic: 'tbl-l08', front: "Policy?", back: "Guard rails." },
];
