export const note = `
# Time travel

**In simple words:** Read the table as it was at an earlier version or time.

## The ChaiKart example

A bad update set every price to 0 at 10:00.

## 1. Reading the past (Delta)

~~~sql
SELECT * FROM products VERSION AS OF 4;
SELECT * FROM products TIMESTAMP AS OF '2027-01-01 09:00';
DESCRIBE HISTORY products;
~~~

## 2. Undoing

~~~sql
RESTORE TABLE products TO VERSION AS OF 4;
~~~

RESTORE creates a new version; history is kept.

## 3. Limits

Old versions need their old files. After VACUUM removes them, that version cannot be read. Time travel is not a backup.

## 4. Going deeper: Reproducing a model or report

Recording the table version used by a report or a training run lets the same input be read again while it is retained.

For longer needs, copy the required snapshot into a dated table. Retention settings are made for operations, not for legal record keeping, and a cleanup job set by someone else can remove the version you depended on.

## 5. In more depth: How a past version is read

A past version is not a saved copy of the table. The engine rebuilds the list of files that were current then, using the log, and reads those files. That is why it is instant to create and why it disappears once the files are cleaned up.

Two numbers limit it: how long data files are kept after removal, and how long log history is kept. Both must be long enough.

Useful patterns: compare yesterday's version with today's to see what a job changed; rerun a model training on the exact data it used before; or repair only the damaged rows by merging from an old version, which keeps good changes made since. A full restore would throw those away.

At ChaiKart, if 3 prices were wrongly set to 0 but 20 new orders arrived afterwards, merge the prices back rather than restoring the whole database of tables.

## In more depth

**From exploring to production.** A notebook is a fine place to discover what the data needs. Before scheduling it, remove trial cells, move functions into modules, replace fixed values with parameters and check it runs cleanly from the top.

**State is the trap.** Variables stay in memory after you edit or delete the cell that made them. Restarting and running all is the only honest check.

**Review.** Small commits with a clear purpose are easier to check than one large change. Keep output and sample data out of the repository, since they may contain personal information.

## Common mistakes

- Treating it as long-term archive.
- Restoring without checking what else changed since.

## Interview tip

Give two uses: recovering from a mistake and reproducing a report.
`;

export const questions = [
  { id: 'tbl-q11', topic: 'tbl-l03', q: "Which reads an earlier version?", options: ["VERSION AS OF", "LIMIT", "ORDER BY", "GRANT"], answer: 0, exp: "Correct answer: VERSION AS OF." },
  { id: 'tbl-q12', topic: 'tbl-l03', q: "What shows past operations?", options: ["SHOW COLORS", "DROP TABLE", "COMMIT", "DESCRIBE HISTORY"], answer: 3, exp: "Correct answer: DESCRIBE HISTORY." },
  { id: 'tbl-q13', topic: 'tbl-l03', q: "After VACUUM removes old files?", options: ["Nothing changes", "History grows", "The table is deleted", "Those versions cannot be read"], answer: 3, exp: "Correct answer: Those versions cannot be read." },
  { id: 'tbl-q14', topic: 'tbl-l03', q: "Is time travel a full backup?", options: ["Yes", "Only on Fridays", "No", "Only for CSV"], answer: 2, exp: "Correct answer: No." },
  { id: 'tbl-q15', topic: 'tbl-l03', q: "RESTORE does what?", options: ["Erases all history", "Makes a new version equal to an old one", "Renames the table", "Copies to email"], answer: 1, exp: "Correct answer: Makes a new version equal to an old one." },
];

export const flashcards = [
  { id: 'tbl-f9', topic: 'tbl-l03', front: "Time travel?", back: "Query an old version." },
  { id: 'tbl-f10', topic: 'tbl-l03', front: "History?", back: "DESCRIBE HISTORY." },
  { id: 'tbl-f11', topic: 'tbl-l03', front: "Restore?", back: "New version from old state." },
  { id: 'tbl-f12', topic: 'tbl-l03', front: "Limit?", back: "Retention of old files." },
];
