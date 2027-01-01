export const note = `
# A tidy project

**In simple words:** Organise models by layer and test every change before it is merged.

## The ChaiKart example

Two people change models in the same week.

## 1. Layout

~~~text
models/
  staging/      one source each
  intermediate/ joins and rules
  marts/        business tables
seeds/  snapshots/  tests/  macros/
~~~

## 2. Conventions

Names such as stg_, int_, fct_ and dim_ tell readers what a model is.

## 3. Environments

Developers build into their own schema. Production is built only by the scheduled job.

## 4. CI

On a pull request, build the changed models and their dependants into a temporary schema and run tests. With state comparison dbt can select only what changed.

## 5. Review

Check grain, tests, documentation and cost along with the SQL.

## In more depth

**Sources and freshness.** Declaring raw tables as sources lets you test them and check how recent they are before building on them.

**Selection.** The + sign includes neighbours: dbt build --select stg_orders+ builds the model and everything after it.

**Large models.** Use incremental models where a full rebuild is too slow, and still test them with a full refresh now and then, so the two results stay the same.

**Documentation** written beside the model is published with lineage, which helps new people.

## Common mistakes

- Developing directly in production.
- Marts reading raw sources.

## Interview tip

Describe the path of one change to production.
`;

export const questions = [
  { id: 'dbt-q66', topic: 'dbt-l14', q: "Which layer reads sources?", options: ["Marts", "Dashboards", "Seeds only", "Staging"], answer: 3, exp: "Staging models are the one place that reads raw sources." },
  { id: 'dbt-q67', topic: 'dbt-l14', q: "Developers should build into?", options: ["Production", "The raw database", "Their own schema", "Email"], answer: 2, exp: "Separate schemas stop work in progress from affecting real tables." },
  { id: 'dbt-q68', topic: 'dbt-l14', q: "CI on a pull request should?", options: ["Deploy at once", "Build and test changed models", "Skip tests", "Delete schemas"], answer: 1, exp: "It proves the change works before it reaches production." },
  { id: 'dbt-q69', topic: 'dbt-l14', q: "fct_ usually marks?", options: ["A macro", "A fact model", "A seed", "A snapshot"], answer: 1, exp: "The prefix fct_ is the convention for facts." },
  { id: 'dbt-q70', topic: 'dbt-l14', q: "Marts reading raw sources is?", options: ["A design smell", "Required", "Faster always", "A test"], answer: 0, exp: "It skips the cleaning layer, so rules get repeated or missed." },
];

export const flashcards = [
  { id: 'dbt-f53', topic: 'dbt-l14', front: "stg_?", back: "Cleaned source." },
  { id: 'dbt-f54', topic: 'dbt-l14', front: "int_?", back: "Intermediate logic." },
  { id: 'dbt-f55', topic: 'dbt-l14', front: "fct_ and dim_?", back: "Facts and dimensions." },
  { id: 'dbt-f56', topic: 'dbt-l14', front: "CI?", back: "Test before merge." },
];
