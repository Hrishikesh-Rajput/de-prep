export const note = `
# Moving safely

**In simple words:** Move in slices, run old and new together, and switch only when the numbers match.

## The ChaiKart example

Reports move from the app database to a warehouse.

## 1. Steps

1. Inventory tables, jobs, reports and users.
2. Choose what not to move.
3. Map data types and rewrite SQL.
4. Load history, then keep it updated.
5. Run both in parallel and reconcile.
6. Switch consumers, then retire the old.

## 2. Lift or redesign

Copying the schema is fast but carries old problems. Redesigning into stars takes longer and usually performs better.

## 3. Differences that bite

Date functions, text comparison and case, time zones, NULL ordering, procedures and triggers.

## 4. Cutover

Move one subject area at a time. Keep a way back until the new results have been trusted for a full business cycle.

## 5. People

Train users and name an owner for each report.

## Common mistakes

- One big weekend switch.
- Migrating tables nobody reads.

## Interview tip

Describe the parallel run and the exit criteria.
`;

export const questions = [
  { id: 'whs-q111', topic: 'whs-l23', q: "Why run old and new in parallel?", options: ["To double the cost for ever", "To compare results before switching", "To avoid loading", "To delete history"], answer: 1, exp: "Correct answer: To compare results before switching." },
  { id: 'whs-q112', topic: 'whs-l23', q: "Best cutover style?", options: ["One area at a time", "Everything at once", "No testing", "Delete the old first"], answer: 0, exp: "Correct answer: One area at a time." },
  { id: 'whs-q113', topic: 'whs-l23', q: "Which often differs between systems?", options: ["Date functions", "The meaning of 1 plus 1", "The alphabet", "Nothing"], answer: 0, exp: "Correct answer: Date functions." },
  { id: 'whs-q114', topic: 'whs-l23', q: "First migration step?", options: ["Delete old tables", "Buy more nodes", "Retrain models", "Take an inventory"], answer: 3, exp: "Correct answer: Take an inventory." },
  { id: 'whs-q115', topic: 'whs-l23', q: "When to retire the old system?", options: ["Before loading", "On day one", "After results are trusted", "Never check"], answer: 2, exp: "Correct answer: After results are trusted." },
];

export const flashcards = [
  { id: 'whs-f89', topic: 'whs-l23', front: "Inventory?", back: "What exists and who uses it." },
  { id: 'whs-f90', topic: 'whs-l23', front: "Parallel run?", back: "Both systems compared." },
  { id: 'whs-f91', topic: 'whs-l23', front: "Cutover?", back: "Switch consumers." },
  { id: 'whs-f92', topic: 'whs-l23', front: "Rollback?", back: "A way back." },
];
