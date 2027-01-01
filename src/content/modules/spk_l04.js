export const note = `
# Working with DataFrames

**In simple words:** A DataFrame is a distributed table with named, typed columns. You transform it into new DataFrames.

## The ChaiKart example

Keep paid orders, add tax, total by city.

## 1. Common operations

~~~python
from pyspark.sql import functions as F

report = (orders
    .filter(F.col("status") == "paid")
    .withColumn("with_tax", F.col("amount") * 1.18)
    .join(customers, "cust_id")
    .groupBy("city")
    .agg(F.sum("with_tax").alias("total")))
~~~

## 2. Immutability

Each call returns a new DataFrame. The original does not change, so assign the result.

## 3. Schema

Give an explicit schema for production reads. Guessing it costs a pass over the data and can choose the wrong type.

## 4. SQL is the same engine

A temporary view lets you write SQL instead; both produce the same kind of plan.

## 5. Going deeper: NULL and ambiguous columns

Comparisons with NULL are unknown, as in SQL, so filter out rows with isNull or isNotNull explicitly. NULL keys do not match in an ordinary join.

Joining on an expression keeps both key columns, which later causes an ambiguous reference. Joining on the column name keeps one. Use select at the end to fix the column order of a published table.

## Common mistakes

- Writing df.filter(...) without keeping the result.
- Using Python loops over rows.

## Interview tip

Write one aggregation in DataFrame code and in SQL.
`;

export const questions = [
  { id: 'spk-q16', topic: 'spk-l04', q: "What does withColumn return?", options: ["A new DataFrame", "Nothing", "The same object changed", "A Python list"], answer: 0, exp: "Correct answer: A new DataFrame." },
  { id: 'spk-q17', topic: 'spk-l04', q: "Which groups rows?", options: ["groupBy", "withColumn", "select", "alias"], answer: 0, exp: "Correct answer: groupBy." },
  { id: 'spk-q18', topic: 'spk-l04', q: "Why give an explicit schema?", options: ["Smaller cluster", "No columns needed", "Automatic joins", "Correct types without guessing"], answer: 3, exp: "Correct answer: Correct types without guessing." },
  { id: 'spk-q19', topic: 'spk-l04', q: "DataFrame and Spark SQL queries use?", options: ["Different engines", "No optimizer", "The same optimizer", "Only Python"], answer: 2, exp: "Correct answer: The same optimizer." },
  { id: 'spk-q20', topic: 'spk-l04', q: "Better than looping over rows?", options: ["More loops", "Column expressions", "collect then loop", "Printing"], answer: 1, exp: "Correct answer: Column expressions." },
];

export const flashcards = [
  { id: 'spk-f13', topic: 'spk-l04', front: "DataFrame?", back: "Distributed table." },
  { id: 'spk-f14', topic: 'spk-l04', front: "Immutable?", back: "Transformations return new ones." },
  { id: 'spk-f15', topic: 'spk-l04', front: "agg?", back: "Aggregate after groupBy." },
  { id: 'spk-f16', topic: 'spk-l04', front: "Temp view?", back: "Query a DataFrame with SQL." },
];
