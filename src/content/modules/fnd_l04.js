export const note = `
# File formats

**In simple words:** The same rows can be written in different ways. The choice changes size, speed and safety.

## The ChaiKart example

ChaiKart exports millions of sales rows. A report needs only the amount column. With CSV it reads everything. With Parquet it reads just that column.

## 1. Row and column layouts

| Layout | Stores together | Good for |
|---|---|---|
| **Row** | all values of one order | writing and reading whole records |
| **Columnar** | all values of one column | analytics on a few columns |

## 2. The formats

| Format | Layout | Readable by eye | Carries types |
|---|---|---|---|
| **CSV** | row | yes | no |
| **JSON** | row | yes | partly |
| **Avro** | row, binary | no | yes, with a schema |
| **Parquet** | columnar, binary | no | yes |
| **ORC** | columnar, binary | no | yes |

## 3. Which to use

- **CSV:** small exchanges with people and spreadsheets.
- **JSON:** APIs and nested events.
- **Avro:** streaming messages whose schema changes over time.
- **Parquet:** analytics tables in a lake. Delta tables store Parquet files.

## 4. CSV traps

A name containing a comma splits into two columns unless quoted. "98220" may be read as a number and lose leading zeros.

## 5. Going deeper: Compression and splitting

Compression trades processor time for smaller storage and faster transfer. Snappy is quick with moderate size; gzip is smaller but slower; zstd often gives a good balance.

Large files should be **splittable** so several workers can read parts at once. A single gzip CSV file must be read by one worker from start to finish. Parquet is divided into row groups and stays splittable even when compressed, which is one reason it is the usual choice for analytics.

## Common mistakes

- Using CSV for large analytics tables.
- Writing thousands of tiny files.
- Guessing types instead of declaring them.

## Interview tip

"Why Parquet?" Columnar, compressed, typed, and it lets queries skip columns and row groups.
`;

export const questions = [
  { id: 'fnd-q16', topic: 'fnd-l04', q: "ChaiKart's report reads one column from millions of rows. Which format suits best?", options: ["Parquet", "CSV", "JSON", "Plain text log"], answer: 0, exp: "Correct answer: Parquet." },
  { id: 'fnd-q17', topic: 'fnd-l04', q: "Which format is a row-based binary format with a schema, common in streaming?", options: ["CSV", "Parquet", "ORC", "Avro"], answer: 3, exp: "Correct answer: Avro." },
  { id: 'fnd-q18', topic: 'fnd-l04', q: "Why can a CSV file lose ChaiKart's leading zeros?", options: ["CSV is encrypted", "CSV is columnar", "CSV carries no data types", "CSV has too many schemas"], answer: 2, exp: "Correct answer: CSV carries no data types." },
  { id: 'fnd-q19', topic: 'fnd-l04', q: "Delta tables store their data in which files?", options: ["CSV", "Parquet", "Excel", "Avro only"], answer: 1, exp: "Correct answer: Parquet." },
  { id: 'fnd-q20', topic: 'fnd-l04', q: "A columnar format stores together the values of what?", options: ["One column", "One row", "One file name", "One user"], answer: 0, exp: "Correct answer: One column." },
];

export const flashcards = [
  { id: 'fnd-f13', topic: 'fnd-l04', front: "Row vs columnar?", back: "Row keeps a record together. Columnar keeps a column together." },
  { id: 'fnd-f14', topic: 'fnd-l04', front: "Why Parquet?", back: "Compressed, typed, reads only needed columns." },
  { id: 'fnd-f15', topic: 'fnd-l04', front: "When Avro?", back: "Streaming records with an evolving schema." },
  { id: 'fnd-f16', topic: 'fnd-l04', front: "CSV weakness?", back: "No types, and commas or quotes can break columns." },
];
