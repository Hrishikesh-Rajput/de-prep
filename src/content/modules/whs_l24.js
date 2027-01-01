export const note = `
# Your warehouse project

**In simple words:** Build a small warehouse from raw files to a dashboard, and show it can be rerun and checked.

## The brief

Daily sales by city and product for ChaiKart.

## 1. Build

1. Create sample CSV files for customers, products, orders and items.
2. Load them into raw tables.
3. Build staging models: types and deduplication.
4. Build a star: fact_sales at order line grain, three dimensions.
5. Add a daily summary.
6. Add tests and a reconciliation.
7. Grant a read-only role.
8. Connect one chart.

## 2. Tools

Any warehouse free tier, or DuckDB on your own machine to practise the SQL.

## 3. Done means

- Running twice changes nothing.
- Totals match the source files.
- A late order is picked up.
- Someone else can run it from your notes.

## 4. Stretch

Make one dimension keep history, schedule the run, and measure scan or time before and after clustering.

## Common mistakes

- Starting with the dashboard.
- No stated grain.

## Interview tip

Present the grain, one trade-off and one bug you found.
`;

export const questions = [
  { id: 'whs-q116', topic: 'whs-l24', q: "What should be declared for the fact table first?", options: ["Its colour", "Its grain", "Its owner's phone", "Its file size"], answer: 1, exp: "Correct answer: Its grain." },
  { id: 'whs-q117', topic: 'whs-l24', q: "Good local tool for SQL practice?", options: ["A photo editor", "DuckDB", "A mail client", "A router"], answer: 1, exp: "Correct answer: DuckDB." },
  { id: 'whs-q118', topic: 'whs-l24', q: "Done means a rerun?", options: ["Changes nothing", "Doubles rows", "Fails", "Deletes sources"], answer: 0, exp: "Correct answer: Changes nothing." },
  { id: 'whs-q119', topic: 'whs-l24', q: "Reconciliation proves?", options: ["The chart is pretty", "The cluster is large", "Roles are long", "Totals match the source"], answer: 3, exp: "Correct answer: Totals match the source." },
  { id: 'whs-q120', topic: 'whs-l24', q: "Which access should the dashboard have?", options: ["Owner", "Delete rights", "Read-only", "None at all"], answer: 2, exp: "Correct answer: Read-only." },
];

export const flashcards = [
  { id: 'whs-f93', topic: 'whs-l24', front: "Grain here?", back: "One row per order line." },
  { id: 'whs-f94', topic: 'whs-l24', front: "Layers?", back: "Raw, staging, star, summary." },
  { id: 'whs-f95', topic: 'whs-l24', front: "Done test?", back: "Rerun and reconcile." },
  { id: 'whs-f96', topic: 'whs-l24', front: "Stretch?", back: "History and scheduling." },
];
