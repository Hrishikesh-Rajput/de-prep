export const note = `
# Spark UDFs

**In simple words:** Your own Python function run on columns. Use a built-in function when one exists.

## The ChaiKart example

Add 18 percent tax to each order amount.

## 1. Three choices

| Choice | Speed | Why |
|---|---|---|
| built-in column functions | fastest | optimised, stays in the engine |
| pandas UDF | good | sends batches using Arrow |
| plain Python UDF | slowest | moves rows between engine and Python |

## 2. Why UDFs cost more

The optimizer cannot see inside them, so it cannot push filters through or simplify them.

~~~python
from pyspark.sql.functions import pandas_udf

@pandas_udf("double")
def with_tax(s):
    return s * 1.18
~~~

## 3. Going deeper: Determinism

Spark may run a UDF more than once for the same row, during retries or when optimising. A function with random results or outside effects can behave unexpectedly, and can be marked non-deterministic.

Do not open a database connection per row. If a lookup is needed, join with a table, or use a partition-level method that reuses one connection.

## Common mistakes

- Writing a UDF for upper case or simple maths.
- Not handling NULL inputs.

## Interview tip

Rank the three options and say why.
`;

export const questions = [
  { id: 'spk-q41', topic: 'spk-l09', q: "Which is usually fastest?", options: ["Plain Python UDF", "Looping after collect", "Built-in functions", "A UDF per row calling an API"], answer: 2, exp: "Correct answer: Built-in functions." },
  { id: 'spk-q42', topic: 'spk-l09', q: "Why is a Python UDF slow?", options: ["It runs on the disk only", "Data moves between the engine and Python", "It is never parallel", "It deletes the plan"], answer: 1, exp: "Correct answer: Data moves between the engine and Python." },
  { id: 'spk-q43', topic: 'spk-l09', q: "Pandas UDFs work on?", options: ["Batches of values", "One character", "Whole clusters", "Only files"], answer: 0, exp: "Correct answer: Batches of values." },
  { id: 'spk-q44', topic: 'spk-l09', q: "The optimizer sees inside a UDF?", options: ["Yes, always", "Only on Sunday", "Only for strings", "No"], answer: 3, exp: "Correct answer: No." },
  { id: 'spk-q45', topic: 'spk-l09', q: "What input must a UDF handle?", options: ["Only positives", "Only English", "Nothing", "NULL"], answer: 3, exp: "Correct answer: NULL." },
];

export const flashcards = [
  { id: 'spk-f33', topic: 'spk-l09', front: "First choice?", back: "Built-in functions." },
  { id: 'spk-f34', topic: 'spk-l09', front: "Pandas UDF?", back: "Vectorised with Arrow." },
  { id: 'spk-f35', topic: 'spk-l09', front: "UDF weakness?", back: "Opaque to the optimizer." },
  { id: 'spk-f36', topic: 'spk-l09', front: "NULLs?", back: "Handle them explicitly." },
];
