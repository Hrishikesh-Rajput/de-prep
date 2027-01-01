export const note = `
# From tables to answers

**In simple words:** Give users clear tables and one agreed definition of each measure.

## The ChaiKart example

Two dashboards show different revenue.

## 1. Semantic layer

It defines measures, dimensions and joins once. Every tool asks it for "revenue by city".

## 2. Connection modes

| Mode | Data lives | Trade-off |
|---|---|---|
| live or direct query | in the warehouse | fresh, each view costs a query |
| extract or import | copied into the tool | fast, may be stale |

## 3. Make tables friendly

Star-shaped marts, readable names, descriptions and hidden technical columns.

## 4. Performance

Precompute common totals, limit the default date range and avoid visuals that each run a large query.

## 5. Trust

Show when the data was last refreshed, and mark certified reports.

## Common mistakes

- Defining revenue inside each dashboard.
- Refreshing far more often than anyone looks.

## Interview tip

Explain how two dashboards come to disagree.
`;

export const questions = [
  { id: 'whs-q101', topic: 'whs-l21', q: "A semantic layer gives?", options: ["Faster disks", "One shared definition of measures", "New passwords", "Raw files"], answer: 1, exp: "Correct answer: One shared definition of measures." },
  { id: 'whs-q102', topic: 'whs-l21', q: "Extract mode risks?", options: ["Stale data", "No data", "A query per click", "Schema loss"], answer: 0, exp: "Correct answer: Stale data." },
  { id: 'whs-q103', topic: 'whs-l21', q: "Live mode costs?", options: ["Nothing", "Only storage once", "A new licence per row", "A warehouse query per view"], answer: 3, exp: "Correct answer: A warehouse query per view." },
  { id: 'whs-q104', topic: 'whs-l21', q: "Why do dashboards disagree?", options: ["Different screen sizes", "Alphabetical columns", "Different definitions of a measure", "Too much compression"], answer: 2, exp: "Correct answer: Different definitions of a measure." },
  { id: 'whs-q105', topic: 'whs-l21', q: "A good dashboard shows?", options: ["Server passwords", "Every raw column", "When data was last refreshed", "Nothing about time"], answer: 2, exp: "Correct answer: When data was last refreshed." },
];

export const flashcards = [
  { id: 'whs-f81', topic: 'whs-l21', front: "Semantic layer?", back: "Shared business definitions." },
  { id: 'whs-f82', topic: 'whs-l21', front: "Live?", back: "Query each time." },
  { id: 'whs-f83', topic: 'whs-l21', front: "Extract?", back: "Copy in the tool." },
  { id: 'whs-f84', topic: 'whs-l21', front: "Certified?", back: "Approved source." },
];
