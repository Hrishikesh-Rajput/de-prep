export const note = `
# Say what tables you want

**In simple words:** Declare the tables and rules; the platform works out the order and runs them.

## The ChaiKart example

Bronze, silver and gold defined in one place.

## 1. Name

This was Delta Live Tables. Databricks now calls it Lakeflow Declarative Pipelines (also written Lakeflow Spark Declarative Pipelines). Old code and articles still say DLT.

## 2. Style

~~~sql
CREATE OR REFRESH STREAMING TABLE bronze_orders AS
SELECT * FROM STREAM read_files('/landing/orders', format => 'json');

CREATE OR REFRESH MATERIALIZED VIEW daily_sales AS
SELECT day, SUM(amount) AS total FROM silver_orders GROUP BY day;
~~~

## 3. Two table kinds

A **streaming table** processes new rows incrementally. A **materialized view** keeps a query result current.

## 4. Expectations

~~~sql
CONSTRAINT valid_amount EXPECT (amount > 0) ON VIOLATION DROP ROW
~~~

A rule can warn, drop rows or fail the update, and its counts are recorded.

## 5. Trade-off

Less orchestration code, but less control and a platform specific style.

## Common mistakes

- Dropping rows without anyone reading the counts.
- Using a materialized view where only appends are needed.

## Interview tip

Compare declaring tables with scheduling notebooks.
`;

export const questions = [
  { id: 'tbl-q66', topic: 'tbl-l14', q: "In a declarative pipeline, who works out the order?", options: ["You, by file name", "The browser", "Nobody", "The platform from dependencies"], answer: 3, exp: "The dependencies are read from the table definitions." },
  { id: 'tbl-q67', topic: 'tbl-l14', q: "A streaming table processes?", options: ["Everything always", "Nothing", "New data incrementally", "Only deletes"], answer: 2, exp: "A streaming table processes only rows that have newly arrived." },
  { id: 'tbl-q68', topic: 'tbl-l14', q: "An expectation can?", options: ["Only print colours", "Warn, drop or fail", "Change prices", "Create users"], answer: 1, exp: "Each rule chooses whether to record, discard or stop." },
  { id: 'tbl-q69', topic: 'tbl-l14', q: "Former name?", options: ["Delta Time Travel", "Delta Live Tables", "Auto Vacuum", "Unity Runtime"], answer: 1, exp: "Delta Live Tables was renamed as part of Lakeflow." },
  { id: 'tbl-q70', topic: 'tbl-l14', q: "A cost of this style?", options: ["Less control and platform specific code", "No SQL", "No tables", "No monitoring"], answer: 0, exp: "You write less orchestration, but depend on how the platform does it." },
];

export const flashcards = [
  { id: 'tbl-f53', topic: 'tbl-l14', front: "Declarative?", back: "Say what, not how." },
  { id: 'tbl-f54', topic: 'tbl-l14', front: "Streaming table?", back: "Incremental." },
  { id: 'tbl-f55', topic: 'tbl-l14', front: "Materialized view?", back: "Stored result." },
  { id: 'tbl-f56', topic: 'tbl-l14', front: "Expectation?", back: "Quality rule." },
];
