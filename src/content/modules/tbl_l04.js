export const note = `
# Compaction

**In simple words:** Merge many small files into fewer big ones.

## The ChaiKart example

A stream writes a file every minute: 1440 tiny files a day.

## 1. Why small files hurt

Each file must be listed, opened and its footer read. The overhead can exceed the useful work.

## 2. How

~~~sql
OPTIMIZE sales;                                    -- Delta
CALL catalog.system.rewrite_data_files('db.sales'); -- Iceberg with Spark
~~~

Compaction writes new files and commits. The data does not change, only its layout.

## 3. Afterwards

The old small files remain until they are cleaned up. Some platforms compact automatically.

## 4. Going deeper: Target file size

Very small files cost overhead; very large files make updates rewrite more data and limit parallelism. Targets of roughly 128 MB to 1 GB are common for large tables.

Compact only the partitions that changed recently, on a schedule or after streaming loads, rather than rewriting the whole table each night.

## 5. In more depth: Why the problem appears

Each streaming batch or small insert writes at least one file for every partition it touches. A job running every minute across 10 partitions can create 14,400 files a day.

Prevent as well as repair: trigger less often, avoid partitioning on high-cardinality columns, and let writers combine small outputs before writing when the platform supports it.

Compaction competes with other writers. If it rewrites a file that an update also changes, one of them must retry. Running it on partitions that are no longer receiving data avoids most conflicts.

Measure before and after: number of files, average file size and query time. If queries were not slow and files are reasonably sized, compaction only adds cost.

ChaiKart compacts yesterday's partition each night, leaving today's alone.

## In more depth

**Why a central catalog.** Without one, permissions are set per workspace or on storage folders, and nobody can say who can read customer data. One place makes the answer a query.

**Design the levels.** A common pattern is one catalog per environment, such as dev and prod, and one schema per subject or layer. Decide this before creating many tables, as renaming later breaks queries.

**Least privilege.** Give groups only what their job needs. Readers of gold tables usually do not need bronze.

**Service identities.** Jobs should run as a service principal so they keep working when a person leaves.

## Common mistakes

- Partitioning so finely that every partition is tiny.
- Expecting disk use to fall before cleanup.

## Interview tip

Link the small file problem to streaming and over-partitioning.
`;

export const questions = [
  { id: 'tbl-q16', topic: 'tbl-l04', q: "Why are many small files slow?", options: ["Opening and listing overhead", "They are encrypted", "They cannot be read", "They use no disk"], answer: 0, exp: "Correct answer: Opening and listing overhead." },
  { id: 'tbl-q17', topic: 'tbl-l04', q: "Which command compacts a Delta table?", options: ["OPTIMIZE", "DROP", "RESTORE", "GRANT"], answer: 0, exp: "Correct answer: OPTIMIZE." },
  { id: 'tbl-q18', topic: 'tbl-l04', q: "Compaction changes?", options: ["The column values", "The schema only", "User permissions", "File layout, not the data"], answer: 3, exp: "Correct answer: File layout, not the data." },
  { id: 'tbl-q19', topic: 'tbl-l04', q: "Common source of small files?", options: ["One nightly bulk load into one file", "Reading data", "Frequent streaming writes", "Using views"], answer: 2, exp: "Correct answer: Frequent streaming writes." },
  { id: 'tbl-q20', topic: 'tbl-l04', q: "Right after compaction old files?", options: ["Are already gone", "Still exist until cleanup", "Become larger", "Turn into CSV"], answer: 1, exp: "Correct answer: Still exist until cleanup." },
];

export const flashcards = [
  { id: 'tbl-f13', topic: 'tbl-l04', front: "Small file problem?", back: "Too much per-file overhead." },
  { id: 'tbl-f14', topic: 'tbl-l04', front: "OPTIMIZE?", back: "Delta compaction." },
  { id: 'tbl-f15', topic: 'tbl-l04', front: "rewrite_data_files?", back: "Iceberg compaction." },
  { id: 'tbl-f16', topic: 'tbl-l04', front: "Disk freed when?", back: "After cleanup." },
];
