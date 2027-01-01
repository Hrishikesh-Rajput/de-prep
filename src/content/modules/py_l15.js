export const note = `
# Combining and summarising

**In simple words:** merge combines tables, groupby summarises them, and missing values must be handled on purpose.

## The ChaiKart example

Sales by city needs the orders and the customers together.

## 1. merge

~~~python
full = orders.merge(customers, on="cust_id", how="left", validate="many_to_one")
~~~

| how | Keeps |
|---|---|
| inner | matches only |
| left | all left rows |
| outer | everything |

validate raises an error if the customer table has duplicate keys, before your totals double.

## 2. Check the result

Compare row counts before and after. indicator=True adds a column saying which side each row came from.

## 3. groupby

~~~python
report = (full.groupby("city", as_index=False)
              .agg(total=("amount", "sum"), orders=("order_id", "count")))
~~~

## 4. Missing values

| Call | Does |
|---|---|
| isna() | finds them |
| fillna() | replaces them |
| dropna() | removes rows |

groupby leaves out rows with a missing group key unless you pass dropna=False. That silently loses sales.

## 5. A pandas difference from SQL

In merge, missing keys on both sides match each other. In SQL, NULL never equals NULL. Remove missing keys first.

## 6. Going deeper: Join sizes

If a key appears three times on the left and four times on the right, merge produces twelve rows for it. Check key uniqueness before joining, not after the totals look strange.

concat stacks tables with the same columns, while merge matches them by key. After either, compare the row count and one total with the inputs; that single habit catches most mistakes.

## Common mistakes

- Inner join that drops unknown customers.
- Filling a missing amount with 0 without recording it.

## Interview tip

Always say how you would check row counts after a join.
`;

export const questions = [
  { id: 'py-q71', topic: 'py-l15', q: "Which join keeps all orders even without a customer?", options: ["inner", "cross with no key", "none", "left from orders"], answer: 3, exp: "Correct answer: left from orders." },
  { id: 'py-q72', topic: 'py-l15', q: "validate='many_to_one' protects against?", options: ["Missing files", "Slow disks", "Duplicate keys on the customer side", "Wrong column order"], answer: 2, exp: "Correct answer: Duplicate keys on the customer side." },
  { id: 'py-q73', topic: 'py-l15', q: "groupby by default treats a missing key how?", options: ["Makes it zero", "Raises an error", "Leaves the row out", "Puts it first"], answer: 2, exp: "Correct answer: Leaves the row out." },
  { id: 'py-q74', topic: 'py-l15', q: "isna() is used to?", options: ["Sort rows", "Find missing values", "Join tables", "Rename columns"], answer: 1, exp: "Correct answer: Find missing values." },
  { id: 'py-q75', topic: 'py-l15', q: "In pandas merge, missing keys on both sides?", options: ["Match each other", "Never match", "Raise an error", "Become zero"], answer: 0, exp: "Correct answer: Match each other." },
];

export const flashcards = [
  { id: 'py-f57', topic: 'py-l15', front: "merge?", back: "pandas join." },
  { id: 'py-f58', topic: 'py-l15', front: "validate?", back: "Check key uniqueness." },
  { id: 'py-f59', topic: 'py-l15', front: "agg?", back: "Summaries per group." },
  { id: 'py-f60', topic: 'py-l15', front: "dropna=False?", back: "Keep missing group keys." },
];
