export const note = `
# Reading and writing files

**In simple words:** Open files safely, read them a piece at a time, and know what types you get back.

## The ChaiKart example

The shop exports orders.csv each night. A payment service sends JSON. The warehouse wants Parquet.

## 1. Safe reading

~~~python
import csv
with open("orders.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        amount = int(row["amount"])
~~~

The with block closes the file even after an error. Looping reads one row at a time, so a large file does not fill memory.

## 2. Formats

| Format | Types kept | Read with |
|---|---|---|
| CSV | no, everything is text | csv |
| JSON | basic types | json |
| Parquet | yes, with a schema | pyarrow or pandas |

## 3. Writing safely

Write to a temporary file, then rename it. A reader then never sees half a file.

## 4. JSON in practice

JSON has objects, arrays, strings, numbers, true, false and null. It has no date type, so dates travel as text. **JSON Lines** puts one object per line, which can be read a line at a time.

## 5. Parquet in practice

Parquet stores values column by column with a schema and compression. Reading only the needed columns saves time. It is binary, so it is not for editing by hand.

## 6. Paths and encodings

Use pathlib to build paths that work on Windows and Linux. A wrong encoding shows as strange characters or a decode error; agree UTF-8 with the source.

## 7. Going deeper: Large and messy files

A CSV field may contain commas or line breaks inside quotes, so splitting lines by hand is wrong; use the csv module. A byte order mark at the start of a file can corrupt the first column name; encoding utf-8-sig removes it.

Compressed files can be read as streams with gzip.open, without unpacking them to disk first.

## Common mistakes

- Forgetting encoding, so names break on another machine.
- Adding CSV values without converting them: "250" + "500" gives "250500".

## Interview tip

Explain how you would process a file larger than memory.
`;

export const questions = [
  { id: 'py-q6', topic: 'py-l02', q: "What type are values from csv.DictReader?", options: ["Strings", "Integers", "Dates", "Booleans"], answer: 0, exp: "Correct answer: Strings." },
  { id: 'py-q7', topic: 'py-l02', q: "Why use a with block?", options: ["It compresses data", "It sorts rows", "It adds a schema", "It closes the file even on errors"], answer: 3, exp: "Correct answer: It closes the file even on errors." },
  { id: 'py-q8', topic: 'py-l02', q: "How to handle a file larger than memory?", options: ["Read it all first", "Rename it", "Process it row by row or in chunks", "Convert it to a list"], answer: 2, exp: "Correct answer: Process it row by row or in chunks." },
  { id: 'py-q9', topic: 'py-l02', q: "Which keeps a schema?", options: ["CSV", "Plain text", "Parquet", "A log line"], answer: 2, exp: "Correct answer: Parquet." },
  { id: 'py-q10', topic: 'py-l02', q: "Why write to a temporary file then rename?", options: ["It is smaller", "Readers never see a partial file", "It encrypts it", "It adds types"], answer: 1, exp: "Correct answer: Readers never see a partial file." },
];

export const flashcards = [
  { id: 'py-f5', topic: 'py-l02', front: "CSV gotcha?", back: "All values arrive as text." },
  { id: 'py-f6', topic: 'py-l02', front: "Safe open?", back: "with open(..., encoding='utf-8')" },
  { id: 'py-f7', topic: 'py-l02', front: "Streaming read?", back: "Iterate the file, do not call read()." },
  { id: 'py-f8', topic: 'py-l02', front: "Atomic publish?", back: "Write temp, then rename." },
];
