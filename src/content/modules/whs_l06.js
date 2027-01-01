export const note = `
# Loading in bulk

**In simple words:** Put files in storage, load them together into a staging table, check them, then publish.

## The ChaiKart example

Yesterday's orders arrive as files.

## 1. The path

~~~text
files in storage -> staging table -> checks -> final table
~~~

## 2. Bulk command

~~~sql
COPY INTO staging.orders
FROM @landing/orders/2027-03-01/
FILE_FORMAT = (TYPE = PARQUET)
MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE;
~~~

This is Snowflake syntax. Others have COPY or LOAD commands. Row by row INSERT is far slower and costlier.

## 3. File sizes

Many tiny files add overhead; one huge file limits parallel work. Files of roughly 100 to 250 MB compressed are a common recommendation.

## 4. Safe reloads

Load history can stop the same file loading twice, but only within limits. Make the publish step idempotent too: merge on the key, or replace the day.

## 5. Bad records

Choose whether one bad row stops the load or is set aside. Record file name and load time on each row.

## Common mistakes

- Loading straight into the reporting table.
- One INSERT per order.

## Interview tip

Describe staging, checks and an idempotent publish.
`;

export const questions = [
  { id: 'whs-q26', topic: 'whs-l06', q: "Why use a staging table?", options: ["To make queries slower", "To check data before publishing", "To replace backups", "To avoid schemas"], answer: 1, exp: "Correct answer: To check data before publishing." },
  { id: 'whs-q27', topic: 'whs-l06', q: "Fastest way to load millions of rows?", options: ["A bulk copy command", "One INSERT per row", "Typing them", "A dashboard export"], answer: 0, exp: "Correct answer: A bulk copy command." },
  { id: 'whs-q28', topic: 'whs-l06', q: "Problem with thousands of tiny files?", options: ["They cannot be read", "No compression ever", "No columns", "High overhead"], answer: 3, exp: "Correct answer: High overhead." },
  { id: 'whs-q29', topic: 'whs-l06', q: "How to make a daily publish safe to rerun?", options: ["Always append", "Delete the warehouse", "Disable checks", "Replace that day or merge on key"], answer: 3, exp: "Correct answer: Replace that day or merge on key." },
  { id: 'whs-q30', topic: 'whs-l06', q: "Useful column to add on load?", options: ["A random colour", "The analyst's name", "Source file name", "A password"], answer: 2, exp: "Correct answer: Source file name." },
];

export const flashcards = [
  { id: 'whs-f21', topic: 'whs-l06', front: "Staging?", back: "Landing table before checks." },
  { id: 'whs-f22', topic: 'whs-l06', front: "COPY?", back: "Bulk load." },
  { id: 'whs-f23', topic: 'whs-l06', front: "Publish?", back: "Move checked rows to final." },
  { id: 'whs-f24', topic: 'whs-l06', front: "Lineage columns?", back: "File name and load time." },
];
