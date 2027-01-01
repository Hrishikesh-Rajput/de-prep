export const note = `
# Tables in memory

**In simple words:** A DataFrame is a table with named columns. You work on whole columns, not one row at a time.

## The ChaiKart example

Load the orders, keep the paid ones, add tax.

## 1. Load and look

~~~python
import pandas as pd

df = pd.read_csv("orders.csv", dtype={"order_id": "int64"})
df.head()
df.dtypes
df.info()
~~~

Check the types first. A number column with one bad value is read as text.

## 2. Select and filter

~~~python
paid = df.loc[df["status"] == "paid", ["order_id", "amount"]]
~~~

Combine conditions with & and |, each in brackets.

## 3. New columns

~~~python
df["with_tax"] = df["amount"] * 1.18
~~~

This is vectorised: the work happens in fast compiled code. Row by row apply or iterrows is far slower.

## 4. Types

Use pd.to_datetime and pd.to_numeric with errors="coerce" to turn bad values into missing ones, then count them.

## 5. Copies

Assigning into a filtered slice can leave the original unchanged or raise a warning. Use loc on the original, or call copy when you want a separate table.

## 6. Limits

pandas works in one machine's memory. Read in chunks, choose only needed columns with usecols, or move to Spark for data that is far larger.

## 7. Going deeper: The index

Every DataFrame has row labels called the index. Operations between two Series align on those labels rather than on position, which can create unexpected missing values. Call reset_index after filtering or concatenating when you want plain row numbers.

Memory can fall sharply by choosing types, for example the category type for a column with few repeated values such as status.

## Common mistakes

- Looping over rows.
- Using "and" instead of & between conditions.

## Interview tip

Explain vectorised work in one sentence.
`;

export const questions = [
  { id: 'py-q66', topic: 'py-l14', q: "A DataFrame is?", options: ["A single number", "A web server", "A log level", "A table with named columns"], answer: 3, exp: "Correct answer: A table with named columns." },
  { id: 'py-q67', topic: 'py-l14', q: "Fastest way to add tax to a column?", options: ["iterrows", "A while loop", "Multiply the whole column", "Write to CSV first"], answer: 2, exp: "Correct answer: Multiply the whole column." },
  { id: 'py-q68', topic: 'py-l14', q: "To combine two filter conditions use?", options: ["and", "& with brackets", "then", "a comma"], answer: 1, exp: "Correct answer: & with brackets." },
  { id: 'py-q69', topic: 'py-l14', q: "errors='coerce' turns bad values into?", options: ["Zero always", "Missing values", "An exception", "Text"], answer: 1, exp: "Correct answer: Missing values." },
  { id: 'py-q70', topic: 'py-l14', q: "pandas holds data in?", options: ["Memory of one machine", "A cluster by default", "The browser", "Git"], answer: 0, exp: "Correct answer: Memory of one machine." },
];

export const flashcards = [
  { id: 'py-f53', topic: 'py-l14', front: "dtypes?", back: "Column types." },
  { id: 'py-f54', topic: 'py-l14', front: "loc?", back: "Select rows and columns by label." },
  { id: 'py-f55', topic: 'py-l14', front: "Vectorised?", back: "Whole column at once." },
  { id: 'py-f56', topic: 'py-l14', front: "Chunks?", back: "Read a large file in pieces." },
];
