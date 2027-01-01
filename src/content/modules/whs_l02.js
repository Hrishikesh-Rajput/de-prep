export const note = `
# Store by column

**In simple words:** Keep each column together, so a query reads only what it asks for.

## The ChaiKart example

"Total sales amount" needs one column, not names and addresses.

## 1. Rows against columns

| | Row store | Column store |
|---|---|---|
| good at | reading and changing one record | scanning few columns of many rows |
| compression | modest | strong |

## 2. Why columns compress well

Values of one kind sit together. A status column repeats three words; **dictionary encoding** stores each once and keeps small codes. Sorted values can be stored as runs.

## 3. Blocks and statistics

Data is split into blocks or micro-partitions. For each, the warehouse keeps minimum and maximum values. A filter on March skips blocks whose range is outside March.

## 4. What helps skipping

Data loaded in date order keeps dates together. Random order makes every block's range wide, and nothing is skipped.

## 5. Habits that follow

- Select only needed columns.
- Filter on columns that match the data's order.
- Avoid wrapping filter columns in functions.

## Common mistakes

- SELECT * on a wide table.
- Expecting an index; most warehouses rely on skipping instead.

## Interview tip

Explain compression and skipping with the status and date columns.
`;

export const questions = [
  { id: 'whs-q6', topic: 'whs-l02', q: "A column store is best at?", options: ["Scanning a few columns of many rows", "Changing one record often", "Sending email", "Storing sessions"], answer: 0, exp: "Correct answer: Scanning a few columns of many rows." },
  { id: 'whs-q7', topic: 'whs-l02', q: "Data skipping relies on?", options: ["User passwords", "Random sampling", "Row locks", "Minimum and maximum per block"], answer: 3, exp: "Correct answer: Minimum and maximum per block." },
  { id: 'whs-q8', topic: 'whs-l02', q: "Dictionary encoding stores?", options: ["Every value twice", "Only numbers", "Each distinct value once with codes", "Nothing"], answer: 2, exp: "Correct answer: Each distinct value once with codes." },
  { id: 'whs-q9', topic: 'whs-l02', q: "Which hurts skipping?", options: ["Data sorted by date", "Selecting one column", "Data stored in random order", "A date filter"], answer: 2, exp: "Correct answer: Data stored in random order." },
  { id: 'whs-q10', topic: 'whs-l02', q: "SELECT * on a wide columnar table?", options: ["Reads one column", "Reads every column", "Is free", "Skips all blocks"], answer: 1, exp: "Correct answer: Reads every column." },
];

export const flashcards = [
  { id: 'whs-f5', topic: 'whs-l02', front: "Columnar?", back: "Column values stored together." },
  { id: 'whs-f6', topic: 'whs-l02', front: "Skipping?", back: "Ignore blocks by min and max." },
  { id: 'whs-f7', topic: 'whs-l02', front: "Dictionary?", back: "Codes for repeated values." },
  { id: 'whs-f8', topic: 'whs-l02', front: "Rule?", back: "Select only what you need." },
];
