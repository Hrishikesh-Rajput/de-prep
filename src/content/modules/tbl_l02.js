export const note = `
# Iceberg

**In simple words:** Another open table format: snapshots that point to lists of files.

## The ChaiKart example

Sales are partitioned by month; later ChaiKart wants daily partitions.

## 1. The metadata tree

~~~text
catalog -> metadata file -> manifest list -> manifests -> data files
~~~

The catalog holds the pointer to the current metadata file. A commit swaps that pointer atomically.

## 2. Strengths

| Feature | Meaning |
|---|---|
| hidden partitioning | queries filter on the real column; no extra partition column to remember |
| partition evolution | change the scheme without rewriting old data |
| schema evolution | add, drop, rename columns safely |
| many engines | Spark, Trino, Flink and others |

## 3. Delta or Iceberg

Both give ACID tables over files. Choose by the engines and catalog your team uses.

## 4. Going deeper: Snapshot maintenance

Every commit adds metadata. Frequent streaming commits create many snapshots and small manifests, slowing planning.

Iceberg maintenance therefore includes expiring old snapshots, rewriting manifests and removing orphan files left by failed writes. Deletes may be stored as separate delete files that readers apply, which compaction later folds into new data files.

## 5. In more depth: Snapshots, manifests and planning

Each commit produces a **snapshot**: the complete list of files that make up the table at that moment. The list is split into manifests, and each manifest records statistics about its files, such as partition values and column ranges.

A query planner reads the manifest list, skips manifests that cannot match, then skips files inside the remaining ones. It does not need to list folders in storage, which is slow when there are very many files.

Columns are tracked by an internal id rather than by name. Renaming a column therefore does not lose its old data, and dropping a column and adding another with the same name does not bring old values back.

The **catalog** matters more than it looks. It is what makes a commit atomic and what lets several engines agree on the current version. Two engines pointed at the same files through different catalogs can overwrite each other's work.

For ChaiKart, choosing a catalog is as important as choosing the format.

## In more depth

**Driver and workers.** The driver plans the job and collects results; workers run tasks. Pulling a huge result back to the driver, for example with collect, can crash it however many workers you have.

**Bigger or more.** A few large machines reduce data moving over the network and suit heavy joins. Many small ones suit simple, highly parallel work. Start modest, read the metrics, then change.

**Autoscaling limits.** Adding workers takes time, and it cannot split one skewed task. For a short predictable job a fixed size is often simpler.

**Cost view.** A larger cluster that finishes in half the time can cost about the same as a small one. Compare cost per run, not price per hour.

## Common mistakes

- Thinking Iceberg is a database server.
- Assuming old data is rewritten when partitioning changes.

## Interview tip

Compare the two formats by metadata and ecosystem.
`;

export const questions = [
  { id: 'tbl-q6', topic: 'tbl-l02', q: "Who holds the pointer to current Iceberg metadata?", options: ["The catalog", "The CSV header", "The browser", "The driver's RAM only"], answer: 0, exp: "Correct answer: The catalog." },
  { id: 'tbl-q7', topic: 'tbl-l02', q: "Hidden partitioning means?", options: ["Partitions are encrypted", "There are no partitions", "Files are invisible to engines", "Users filter the real column and pruning still happens"], answer: 3, exp: "Correct answer: Users filter the real column and pruning still happens." },
  { id: 'tbl-q8', topic: 'tbl-l02', q: "Changing partitioning in Iceberg?", options: ["Requires deleting the table", "Is impossible", "Old data need not be rewritten", "Rewrites everything always"], answer: 2, exp: "Correct answer: Old data need not be rewritten." },
  { id: 'tbl-q9', topic: 'tbl-l02', q: "A commit is made atomic by?", options: ["Copying all data", "Restarting the cluster", "Swapping the metadata pointer", "Sorting files"], answer: 2, exp: "Correct answer: Swapping the metadata pointer." },
  { id: 'tbl-q10', topic: 'tbl-l02', q: "Iceberg is?", options: ["A scheduler", "A table format", "A message queue", "A programming language"], answer: 1, exp: "Correct answer: A table format." },
];

export const flashcards = [
  { id: 'tbl-f5', topic: 'tbl-l02', front: "Snapshot?", back: "A version of the table." },
  { id: 'tbl-f6', topic: 'tbl-l02', front: "Manifest?", back: "A list of data files with statistics." },
  { id: 'tbl-f7', topic: 'tbl-l02', front: "Catalog?", back: "Points to current metadata." },
  { id: 'tbl-f8', topic: 'tbl-l02', front: "Partition evolution?", back: "Change scheme without rewrite." },
];
