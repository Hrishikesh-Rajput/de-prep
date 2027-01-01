export const note = `
# Trustworthy rows

**In simple words:** Standardise values, then keep one row per real thing.

## The ChaiKart example

The same order arrives three times with small differences.

## 1. Standardise first

Trim spaces, fix case, convert types and time zones, map code values. Duplicates often appear only after this.

## 2. Choose the key

What identifies one real order? Use it, not the whole row.

## 3. Keep one

~~~sql
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM stg_orders
) x WHERE rn = 1;
~~~

Add a tie breaker so the choice is repeatable.

## 4. Fuzzy matches

People with similar names may or may not be the same. Record a match score and let uncertain ones be reviewed.

## 5. Record what you did

Count rows removed and keep the rejected ones.

## In more depth

**Missing values.** Decide what an empty value means: unknown, not applicable or not yet provided. Replacing all of them with zero or 'unknown' without thought changes sums and averages.

**Check types early.** A text column holding numbers hides bad values until a total is wrong. Convert in the cleaning step and set aside rows that fail.

**Keep the raw value** beside the cleaned one where a rule is uncertain, so a wrong rule can be found and undone.

## Common mistakes

- DISTINCT to hide duplicates with differing columns.
- Dropping rows with no trace.

## Interview tip

State the key and the rule for which row wins.
`;

export const questions = [
  { id: 'dbt-q36', topic: 'dbt-l08', q: "First step?", options: ["Delete at random", "Standardise values", "Publish", "Add an index"], answer: 1, exp: "Values that mean the same only match once their format is the same." },
  { id: 'dbt-q37', topic: 'dbt-l08', q: "To keep the latest row per order?", options: ["DISTINCT", "ROW_NUMBER ordered newest first", "LIMIT 1", "UNION"], answer: 1, exp: "Numbering rows per order, newest first, lets you keep number one." },
  { id: 'dbt-q38', topic: 'dbt-l08', q: "DISTINCT fails when?", options: ["Duplicates differ in any column", "Rows are identical", "There is one row", "Keys exist"], answer: 0, exp: "DISTINCT compares whole rows, so a small difference keeps both." },
  { id: 'dbt-q39', topic: 'dbt-l08', q: "Why a tie breaker?", options: ["It is faster", "It adds rows", "It removes keys", "The result is repeatable"], answer: 3, exp: "Without it, two rows with equal timestamps could win in either order." },
  { id: 'dbt-q40', topic: 'dbt-l08', q: "Similar names should be?", options: ["Merged blindly", "Deleted", "Scored and reviewed", "Ignored"], answer: 2, exp: "Two similar names may be two people, so uncertain cases need a person." },
];

export const flashcards = [
  { id: 'dbt-f29', topic: 'dbt-l08', front: "Standardise?", back: "Make formats alike." },
  { id: 'dbt-f30', topic: 'dbt-l08', front: "Dedup key?", back: "Identifies the real thing." },
  { id: 'dbt-f31', topic: 'dbt-l08', front: "rn = 1?", back: "The winner." },
  { id: 'dbt-f32', topic: 'dbt-l08', front: "Audit?", back: "Count what was removed." },
];
