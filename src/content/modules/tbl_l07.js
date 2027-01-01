export const note = `
# The Databricks platform

**In simple words:** A web workspace where you write code, and rented machines in your cloud that run it over data in your storage.

## The ChaiKart example

The team opens one workspace to explore sales, schedule the nightly load and share results.

## 1. Two planes

| Plane | Holds |
|---|---|
| control plane | the web app, job scheduling, notebooks, managed by Databricks |
| compute plane | the machines that process data, in your account or serverless |

The data itself stays in your cloud storage, usually as Delta tables.

## 2. What is in a workspace

Notebooks, jobs, compute, SQL editor, dashboards and a catalog of tables.

## 3. Lakehouse

The idea is to keep data in open files in a lake and add what a warehouse gives: transactions, SQL, permissions. One copy then serves engineering, analytics and machine learning.

## 4. Where it runs

Azure, AWS and Google Cloud. On Azure it is a first-party service.

## 5. Cost

You pay for Databricks units, which depend on the compute type, and on most setups also for the cloud machines underneath. Serverless bundles them.

## In more depth

**Conditions.** WHEN MATCHED can carry a condition, such as updating only if the source row is newer. This protects against old events arriving late.

~~~sql
WHEN MATCHED AND s.updated_at > t.updated_at THEN UPDATE SET *
~~~

**Deletes.** A source that marks deletions can use WHEN MATCHED AND s.deleted THEN DELETE.

**Cost.** MERGE rewrites the files that hold changed rows. A few changes spread over every file can rewrite most of the table, so layout matters as much as the statement.

## Common mistakes

- Storing data only inside a notebook's local disk.
- One workspace for test and production with the same permissions.

## Interview tip

Say what stays in your storage and what Databricks manages.
`;

export const questions = [
  { id: 'tbl-q31', topic: 'tbl-l07', q: "Where does table data normally live?", options: ["Inside the notebook", "In your cloud storage", "In the browser", "In email"], answer: 1, exp: "Tables are files in your own cloud storage; compute only reads and writes them." },
  { id: 'tbl-q32', topic: 'tbl-l07', q: "The control plane includes?", options: ["The web app and job scheduling", "Only your files", "Your office PC", "The database of the shop"], answer: 0, exp: "The control plane is the part Databricks runs for you: the web app and job scheduling." },
  { id: 'tbl-q33', topic: 'tbl-l07', q: "Lakehouse means?", options: ["Warehouse features over lake files", "A lake of servers", "A backup tool", "A report style"], answer: 0, exp: "A lakehouse keeps open files in a lake and adds transactions, SQL and permissions." },
  { id: 'tbl-q34', topic: 'tbl-l07', q: "Databricks cost usually depends on?", options: ["Number of column names", "Screen size", "Commit messages", "Compute type and time"], answer: 3, exp: "You are billed for the compute you run, so its type and running time drive the cost." },
  { id: 'tbl-q35', topic: 'tbl-l07', q: "Notebook local disk is?", options: ["The permanent table store", "A backup region", "Temporary", "A catalog"], answer: 2, exp: "A cluster's local disk disappears when the cluster stops." },
];

export const flashcards = [
  { id: 'tbl-f25', topic: 'tbl-l07', front: "Workspace?", back: "Where you work." },
  { id: 'tbl-f26', topic: 'tbl-l07', front: "Compute plane?", back: "Machines that process." },
  { id: 'tbl-f27', topic: 'tbl-l07', front: "Lakehouse?", back: "Lake plus warehouse features." },
  { id: 'tbl-f28', topic: 'tbl-l07', front: "DBU?", back: "Databricks billing unit." },
];
