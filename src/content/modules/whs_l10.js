export const note = `
# Layers built with SQL

**In simple words:** Keep the raw data, then build cleaner tables from it step by step.

## The ChaiKart example

Raw orders become a sales mart.

## 1. Layers

| Layer | Holds |
|---|---|
| raw | as loaded |
| staging | typed, renamed, deduplicated |
| core | modeled facts and dimensions |
| mart | tables for one team or question |

## 2. Full or incremental

A full rebuild is simple and always consistent. Incremental processing touches only new or changed rows and needs care with late data and deletes.

## 3. Publish atomically

Build into a new table, check it, then swap names or use a transaction. Readers never see a half-built result.

## 4. Orchestrate

Tools such as dbt order the steps from their references and run tests between them.

## 5. One definition

Put a rule such as "a sale is a paid order" in one model. Copies in ten reports drift apart.

## Common mistakes

- Reports reading raw tables.
- Incremental logic with no way to rebuild from scratch.

## Interview tip

Explain when you would give up incremental and rebuild.
`;

export const questions = [
  { id: 'whs-q46', topic: 'whs-l10', q: "The raw layer should hold?", options: ["Only totals", "Charts", "Data as loaded", "Passwords"], answer: 2, exp: "Correct answer: Data as loaded." },
  { id: 'whs-q47', topic: 'whs-l10', q: "Advantage of full rebuild?", options: ["Always cheapest", "Simple and consistent", "Needs no compute", "Keeps duplicates"], answer: 1, exp: "Correct answer: Simple and consistent." },
  { id: 'whs-q48', topic: 'whs-l10', q: "Why swap tables after building?", options: ["Readers never see partial data", "It compresses files", "It deletes history", "It removes keys"], answer: 0, exp: "Correct answer: Readers never see partial data." },
  { id: 'whs-q49', topic: 'whs-l10', q: "Where should the definition of a sale live?", options: ["In one shared model", "In each report", "In chat", "In file names"], answer: 0, exp: "Correct answer: In one shared model." },
  { id: 'whs-q50', topic: 'whs-l10', q: "Incremental models must handle?", options: ["Only screen size", "Fonts", "Nothing", "Late and changed rows"], answer: 3, exp: "Correct answer: Late and changed rows." },
];

export const flashcards = [
  { id: 'whs-f37', topic: 'whs-l10', front: "Staging?", back: "Clean and typed." },
  { id: 'whs-f38', topic: 'whs-l10', front: "Mart?", back: "Ready for a team." },
  { id: 'whs-f39', topic: 'whs-l10', front: "Atomic publish?", back: "All or nothing." },
  { id: 'whs-f40', topic: 'whs-l10', front: "Rebuild path?", back: "Always keep one." },
];
