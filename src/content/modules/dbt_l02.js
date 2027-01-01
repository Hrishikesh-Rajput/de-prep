export const note = `
# Materializations

**In simple words:** Decide whether a model is a view, a table, or a table that only adds what is new.

## The ChaiKart example

Rebuilding three years of sales every night is wasteful.

## 1. Types

| Type | Stored | Good for |
|---|---|---|
| view | only the query | light models |
| table | full copy rebuilt each run | heavily read |
| incremental | only new or changed rows processed | large, growing |
| ephemeral | nothing; inlined | small helpers |

## 2. Incremental

~~~text
{{ config(materialized='incremental', unique_key='order_id') }}
select * from {{ source('shop', 'orders') }}
{% if is_incremental() %}
where updated_at > (select max(updated_at) from {{ this }})
{% endif %}
~~~

unique_key lets changed rows replace old ones. Use --full-refresh to rebuild.

## 3. Going deeper: Strategies

Incremental models can append, merge on a unique key, delete and insert, or overwrite partitions, depending on the warehouse adapter. Append is cheapest and duplicates on rerun unless the filter is exact.

When a column is added, configure what the model should do on schema change, or rebuild it; otherwise old rows lack the value.

## 4. In more depth: Choosing and evolving

Start with a view. Move to a table when reading it is too slow, and to incremental only when rebuilding the table takes too long or costs too much. Each step adds complexity that you must maintain.

An incremental model is two programs in one: the full build and the update. They can drift apart, so rebuild from scratch now and then and compare the results.

Late-arriving data is the usual bug. A filter for rows newer than the latest already loaded misses an order that was updated earlier but delivered late. Looking back a few days, combined with a unique key, handles it at a small extra cost.

A deleted source row does not appear in "new or changed" rows. Handle deletes explicitly with a flag from the source or a periodic full refresh.

ChaiKart looks back three days, since phones that were offline sync within that time.

## Common mistakes

- No unique_key, so updates duplicate rows.
- Missing late-arriving rows with a strict time filter.

## Interview tip

Explain what happens on the first run and on later runs.
`;

export const questions = [
  { id: 'dbt-q6', topic: 'dbt-l02', q: "Which stores only the query?", options: ["view", "table", "incremental", "seed"], answer: 0, exp: "Correct answer: view." },
  { id: 'dbt-q7', topic: 'dbt-l02', q: "Incremental models process?", options: ["All history every time", "Nothing", "Only deletes", "New or changed rows"], answer: 3, exp: "Correct answer: New or changed rows." },
  { id: 'dbt-q8', topic: 'dbt-l02', q: "unique_key prevents?", options: ["All NULLs", "Slow networks", "Duplicate rows for the same record", "Schema changes"], answer: 2, exp: "Correct answer: Duplicate rows for the same record." },
  { id: 'dbt-q9', topic: 'dbt-l02', q: "is_incremental() is false on?", options: ["Every run", "Weekends", "The first build or a full refresh", "Tests only"], answer: 2, exp: "Correct answer: The first build or a full refresh." },
  { id: 'dbt-q10', topic: 'dbt-l02', q: "Which rebuilds from scratch?", options: ["--quiet", "--full-refresh", "--select none", "--version"], answer: 1, exp: "Correct answer: --full-refresh." },
];

export const flashcards = [
  { id: 'dbt-f5', topic: 'dbt-l02', front: "view?", back: "Query saved." },
  { id: 'dbt-f6', topic: 'dbt-l02', front: "table?", back: "Rebuilt each run." },
  { id: 'dbt-f7', topic: 'dbt-l02', front: "incremental?", back: "Adds and updates." },
  { id: 'dbt-f8', topic: 'dbt-l02', front: "ephemeral?", back: "Inlined into others." },
];
