export const note = `
# OLTP and OLAP

**In simple words:** One system runs the shop, another studies it.

## The ChaiKart example

Checkout writes one order quickly while Asha waits. Kabir's report adds up a whole year of orders. Doing both on one database makes checkout slow.

## 1. Compare

| | OLTP | OLAP |
|---|---|---|
| Purpose | run the business | analyse the business |
| Work | many tiny reads and writes | few huge reads |
| Design | normalized | star schema |
| History | current state | years of history |
| Example | ChaiKart checkout | sales by city report |

## 2. Why separate them

A heavy report competes for memory, disk and locks. So data is copied from the OLTP database into a warehouse, and reports run there.

## 3. How data gets across

A nightly batch, or change data capture that reads changes as they happen.

## 4. Going deeper: Why the same query behaves differently

A transaction system finds a few rows by an index and changes them, so it stores whole rows together. An analytics system reads a few columns from millions of rows, so it stores columns together.

Running "total sales this year" on the checkout database reads every column of every order and competes with customers for memory and disk. That is why ChaiKart copies data out instead of reporting on the live system.

## Common mistakes

- Running large reports on the production database.
- Normalizing a warehouse as heavily as the app.
- Expecting the warehouse to be up to the second without saying how fresh it is.

## Interview tip

"OLTP vs OLAP?" Transactions against analytics: many small writes against large scans, normalized against dimensional.
`;

export const questions = [
  { id: 'fnd-q21', topic: 'fnd-l05', q: "Saving Asha's order at checkout is which kind of work?", options: ["OLAP", "OLTP", "Archiving", "Data science"], answer: 1, exp: "Correct answer: OLTP." },
  { id: 'fnd-q22', topic: 'fnd-l05', q: "Adding up a year of ChaiKart sales is which kind of work?", options: ["OLAP", "OLTP", "Replication", "Indexing"], answer: 0, exp: "Correct answer: OLAP." },
  { id: 'fnd-q23', topic: 'fnd-l05', q: "Why copy data to a warehouse for reports?", options: ["So data becomes unstructured", "So backups are not needed", "So no one needs access rules", "So heavy reports do not slow checkout"], answer: 3, exp: "Correct answer: So heavy reports do not slow checkout." },
  { id: 'fnd-q24', topic: 'fnd-l05', q: "Which design is usual for OLTP?", options: ["Star schema", "One giant sheet", "Normalized", "No keys"], answer: 2, exp: "Correct answer: Normalized." },
  { id: 'fnd-q25', topic: 'fnd-l05', q: "Which design is usual for OLAP?", options: ["Third normal form only", "Star schema", "A single log file", "Key-value only"], answer: 1, exp: "Correct answer: Star schema." },
];

export const flashcards = [
  { id: 'fnd-f17', topic: 'fnd-l05', front: "OLTP in one line?", back: "Many small transactions that run the business, like ChaiKart checkout." },
  { id: 'fnd-f18', topic: 'fnd-l05', front: "OLAP in one line?", back: "Large reads that analyse history, like sales by city." },
  { id: 'fnd-f19', topic: 'fnd-l05', front: "Why separate them?", back: "Reports would compete with checkout." },
  { id: 'fnd-f20', topic: 'fnd-l05', front: "How is data moved across?", back: "Batch loads or change data capture." },
];
