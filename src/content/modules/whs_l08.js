export const note = `
# JSON inside the warehouse

**In simple words:** Store the JSON as it came, then pull out the fields you need.

## The ChaiKart example

The courier sends delivery updates as JSON with a list of scans.

## 1. Column types

| Platform | Type |
|---|---|
| Snowflake | VARIANT |
| BigQuery | JSON, or nested STRUCT and ARRAY |
| Redshift | SUPER |

## 2. Reading fields

~~~sql
SELECT doc:order_id::int        AS order_id,
       scan.value:place::string AS place
FROM courier,
     LATERAL FLATTEN(input => doc:scans) scan;
~~~

This is Snowflake syntax. BigQuery uses UNNEST for arrays.

## 3. Flattening changes the grain

One document with three scans becomes three rows. Counting orders now needs a distinct count.

## 4. When to extract

Fields that are filtered or joined often should become real typed columns. Keep the raw document too.

## 5. Surprises

A missing key gives NULL, and a renamed key silently does the same. Test for it.

## Common mistakes

- Summing an order amount after flattening, which repeats it.
- Leaving everything as text.

## Interview tip

Say what flattening does to the row count.
`;

export const questions = [
  { id: 'whs-q36', topic: 'whs-l08', q: "Snowflake's type for JSON?", options: ["CHAR", "VARIANT", "MONEY", "BLOBTEXT only"], answer: 1, exp: "Correct answer: VARIANT." },
  { id: 'whs-q37', topic: 'whs-l08', q: "Flattening a 3 item array gives?", options: ["1 row", "3 rows", "0 rows", "9 rows"], answer: 1, exp: "Correct answer: 3 rows." },
  { id: 'whs-q38', topic: 'whs-l08', q: "A misspelled JSON key returns?", options: ["NULL", "An error always", "Zero", "The whole document"], answer: 0, exp: "Correct answer: NULL." },
  { id: 'whs-q39', topic: 'whs-l08', q: "Which fields deserve real columns?", options: ["Never used ones", "All passwords", "None ever", "Often filtered or joined ones"], answer: 3, exp: "Correct answer: Often filtered or joined ones." },
  { id: 'whs-q40', topic: 'whs-l08', q: "After flattening, summing an order total?", options: ["Is always right", "Returns NULL", "Repeats the total", "Fails to run"], answer: 2, exp: "Correct answer: Repeats the total." },
];

export const flashcards = [
  { id: 'whs-f29', topic: 'whs-l08', front: "VARIANT?", back: "Semi-structured column." },
  { id: 'whs-f30', topic: 'whs-l08', front: "FLATTEN?", back: "Array to rows." },
  { id: 'whs-f31', topic: 'whs-l08', front: "UNNEST?", back: "BigQuery array to rows." },
  { id: 'whs-f32', topic: 'whs-l08', front: "Keep raw?", back: "Yes, for reprocessing." },
];
