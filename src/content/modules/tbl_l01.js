export const note = `
# Open table formats

**In simple words:** Files alone are just files. A table format adds a record of which files make up the table.

## The ChaiKart example

A job rewriting sales fails halfway. With bare Parquet, readers see a mixture. With a table format they see the old version.

## 1. What is added

- Atomic commits.
- Schema enforcement.
- Updates, deletes and merges.
- Earlier versions.

## 2. Delta Lake

Data is in Parquet. A folder named _delta_log holds numbered JSON commits and periodic Parquet checkpoints. Each commit lists files added and removed.

## 3. Reading

A reader uses the log to decide which files are current. Files not listed are ignored, even if they exist.

## 4. Going deeper: Concurrency between writers

Delta uses optimistic concurrency: a writer records which version it read, prepares files and tries to commit the next version. If another commit touched the same data, it fails and must retry.

Append-only writers rarely conflict. Updates and merges on the same files do, so organise jobs and partitions so that concurrent writers touch different data.

## 5. In more depth: What happens during a write

A writer first creates new data files. Nothing can see them yet. It then tries to add the next numbered entry to the log. That single step is the commit: if it succeeds, every reader from then on includes the new files; if it fails, the files are just unused clutter.

An update does not edit a Parquet file. The writer reads the affected file, writes a new one with the changed rows, and logs one "remove" and one "add". Some tables can instead record which rows are deleted in a small side file, called a deletion vector, which makes deletes cheaper to write and slightly more work to read.

**Schema enforcement** rejects a write whose columns or types do not match. **Schema evolution** is the deliberate opposite: allow a new column when you ask for it. Keeping enforcement on by default stops a source change from silently reshaping a table that reports depend on.

At ChaiKart, if the app starts sending a coupon column, the load fails loudly until someone decides the table should have it.

## In more depth

**Why not just a warehouse.** A classic warehouse keeps data in its own format, so machine learning and raw files need a second copy somewhere else. Two copies drift apart and cost twice. Keeping open files in your own storage lets several engines read one copy.

**A typical layout.** Teams often use separate workspaces for development, test and production, all governed by one catalog. Code moves between them through Git and deployment, never by copying notebooks by hand. People get read access to production and jobs, running as a service identity, do the writing.

**Questions to ask early.** Which region, who pays, how users sign in, how the network reaches private sources, and what may leave the cloud account. These are hard to change later.

## Common mistakes

- Reading the Parquet files directly and ignoring the log.
- Deleting files by hand.

## Interview tip

Explain how a failed write leaves the table unchanged.
`;

export const questions = [
  { id: 'tbl-q1', topic: 'tbl-l01', q: "What does a table format add to files?", options: ["A transaction log of the table's state", "A bigger disk", "A new network", "A user interface only"], answer: 0, exp: "Correct answer: A transaction log of the table's state." },
  { id: 'tbl-q2', topic: 'tbl-l01', q: "Delta's log folder is?", options: ["_trash", "logs.csv", ".venv", "_delta_log"], answer: 3, exp: "Correct answer: _delta_log." },
  { id: 'tbl-q3', topic: 'tbl-l01', q: "A write fails before committing. Readers see?", options: ["Half the new data", "Nothing at all", "The previous version", "Corrupt rows only"], answer: 2, exp: "Correct answer: The previous version." },
  { id: 'tbl-q4', topic: 'tbl-l01', q: "Delta stores data as?", options: ["Word documents", "Parquet files", "Only JSON rows", "Images"], answer: 1, exp: "Correct answer: Parquet files." },
  { id: 'tbl-q5', topic: 'tbl-l01', q: "Deleting data files by hand is?", options: ["The normal method", "Dangerous, the log still expects them", "Required daily", "Harmless"], answer: 1, exp: "Correct answer: Dangerous, the log still expects them." },
];

export const flashcards = [
  { id: 'tbl-f1', topic: 'tbl-l01', front: "Table format?", back: "Files plus metadata that defines the table." },
  { id: 'tbl-f2', topic: 'tbl-l01', front: "Commit?", back: "An atomic new version." },
  { id: 'tbl-f3', topic: 'tbl-l01', front: "_delta_log?", back: "The history of changes." },
  { id: 'tbl-f4', topic: 'tbl-l01', front: "Uncommitted files?", back: "Ignored by readers." },
];
