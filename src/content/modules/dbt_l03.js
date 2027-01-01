export const note = `
# Tests and docs

**In simple words:** State what must be true about your data and let dbt check it.

## The ChaiKart example

order_id must be unique and every order must belong to a known customer.

## 1. Built-in tests

| Test | Checks |
|---|---|
| unique | no repeats |
| not_null | value present |
| accepted_values | from a list |
| relationships | key exists in another model |

~~~text
models:
  - name: orders
    columns:
      - name: order_id
        data_tests: [unique, not_null]
~~~

## 2. Custom tests

A query that returns the bad rows. Zero rows means pass.

## 3. Running

dbt test runs checks. dbt build runs models and tests in dependency order, and skips downstream models when a test fails. dbt docs generate builds documentation with the lineage graph.

## 4. Going deeper: Severity and unit tests

A test can be set to warn instead of fail, with thresholds, so that a few known bad rows do not stop the whole build while they are being fixed.

Data tests check the rows that exist today. dbt also supports unit tests, which give a model small fixed inputs and expected outputs, so logic can be checked before real data reaches it.

## 5. In more depth: What tests are for

A test states an assumption that your SQL silently relies on. A join assumes the customer key is unique; if it stops being true, totals double. Testing the key turns a wrong report into a failed build.

Put tests where problems enter: on sources, on the keys of every model, and on the few business rules that would cause real harm, such as negative amounts.

Too many tests that warn constantly are ignored. Each failing test should lead to an action, and someone should own it.

Documentation lives beside the code, so a change to a model and to its description can be reviewed together. Descriptions of the grain and of each measure save more time than descriptions of obvious columns.

ChaiKart's first three tests: unique order lines, known customers, and amount above zero.

## Common mistakes

- Testing nothing on primary keys.
- Ignoring warnings for weeks.

## Interview tip

Name the four built-in tests.
`;

export const questions = [
  { id: 'dbt-q11', topic: 'dbt-l03', q: "A dbt test passes when it returns?", options: ["No rows", "All rows", "One row", "An error"], answer: 0, exp: "Correct answer: No rows." },
  { id: 'dbt-q12', topic: 'dbt-l03', q: "Which checks a foreign key?", options: ["unique", "not_null", "accepted_values", "relationships"], answer: 3, exp: "Correct answer: relationships." },
  { id: 'dbt-q13', topic: 'dbt-l03', q: "Which is not a built-in generic test?", options: ["unique", "not_null", "accepted_values", "is_profitable"], answer: 3, exp: "Correct answer: is_profitable." },
  { id: 'dbt-q14', topic: 'dbt-l03', q: "dbt build on a failing test?", options: ["Continues silently", "Deletes sources", "Skips dependent models", "Restarts the warehouse"], answer: 2, exp: "Correct answer: Skips dependent models." },
  { id: 'dbt-q15', topic: 'dbt-l03', q: "dbt docs show?", options: ["Only passwords", "Descriptions and lineage", "Server temperature", "Nothing"], answer: 1, exp: "Correct answer: Descriptions and lineage." },
];

export const flashcards = [
  { id: 'dbt-f9', topic: 'dbt-l03', front: "unique?", back: "No duplicates." },
  { id: 'dbt-f10', topic: 'dbt-l03', front: "not_null?", back: "Required value." },
  { id: 'dbt-f11', topic: 'dbt-l03', front: "accepted_values?", back: "Allowed list." },
  { id: 'dbt-f12', topic: 'dbt-l03', front: "relationships?", back: "Referential check." },
];
