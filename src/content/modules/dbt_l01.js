export const note = `
# dbt

**In simple words:** Write each table as a SELECT statement. dbt builds them in the right order.

## The ChaiKart example

Raw orders become clean orders, then daily sales.

## 1. A model

A model is a SQL file holding one SELECT.

~~~text
-- models/daily_sales.sql
select day, sum(amount) as total
from {{ ref('clean_orders') }}
group by day
~~~

## 2. ref and source

**ref** names another model; **source** names a raw table. From these dbt builds the dependency graph, so it knows the order.

## 3. What dbt does

It transforms data already loaded in the warehouse (the T in ELT). It does not extract or load.

## 4. Going deeper: Layers of models

A common structure is staging models that rename and type one source each, intermediate models that join and apply rules, and marts that match business questions.

Only staging models should read sources. If a source table changes, one file changes. Because models are compiled SQL, you can read the compiled output to see exactly what will run in the warehouse.

## 5. In more depth: From SQL file to table

dbt reads every model, works out the references, and builds a dependency graph. It then **compiles** each model, replacing ref and source with real table names for the current target, and runs the result in the warehouse.

Because names are resolved per target, the same code builds into a developer's own schema during work and into the production schema in the scheduled run. Nobody edits table names by hand.

**Selection** runs part of the graph: a model name alone, a plus sign before it to include what it depends on, or after it to include what depends on it. This keeps development fast.

Repeated SQL can be written once as a **macro**. Use it sparingly, since heavily templated models are hard to read.

At ChaiKart, changing the definition of a paid order in one staging model updates every mart built on it at the next run.

## Common mistakes

- Typing table names instead of using ref.
- Expecting dbt to ingest data.

## Interview tip

Say what ref gives you that a hard-coded name does not.
`;

export const questions = [
  { id: 'dbt-q1', topic: 'dbt-l01', q: "A dbt model is?", options: ["A SELECT statement in a file", "A machine learning model", "A server", "A dashboard"], answer: 0, exp: "Correct answer: A SELECT statement in a file." },
  { id: 'dbt-q2', topic: 'dbt-l01', q: "ref() is used to?", options: ["Delete a table", "Load a CSV from the web", "Create users", "Refer to another model and record the dependency"], answer: 3, exp: "Correct answer: Refer to another model and record the dependency." },
  { id: 'dbt-q3', topic: 'dbt-l01', q: "Which part of ELT does dbt do?", options: ["Extract", "Load", "Transform", "Network"], answer: 2, exp: "Correct answer: Transform." },
  { id: 'dbt-q4', topic: 'dbt-l01', q: "How does dbt know the build order?", options: ["Alphabetical file names", "From ref and source calls", "Random choice", "File sizes"], answer: 1, exp: "Correct answer: From ref and source calls." },
  { id: 'dbt-q5', topic: 'dbt-l01', q: "source() refers to?", options: ["A test result", "A raw table loaded by another tool", "A Git branch", "A chart"], answer: 1, exp: "Correct answer: A raw table loaded by another tool." },
];

export const flashcards = [
  { id: 'dbt-f1', topic: 'dbt-l01', front: "dbt?", back: "SQL transformations with dependencies." },
  { id: 'dbt-f2', topic: 'dbt-l01', front: "ref?", back: "Model to model." },
  { id: 'dbt-f3', topic: 'dbt-l01', front: "source?", back: "Raw input table." },
  { id: 'dbt-f4', topic: 'dbt-l01', front: "dbt run?", back: "Build the models." },
];
