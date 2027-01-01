export const note = `
# Who sees what

**In simple words:** Grant access to roles, filter rows and hide columns, and share without copying.

## The ChaiKart example

The Pune manager sees Pune sales only, and nobody sees full phone numbers.

## 1. Role-based access

Grant permissions to roles, then give roles to people. Read access to marts, not raw data.

## 2. Finer control

| Control | Does |
|---|---|
| row access policy | limits which rows a role sees |
| column masking | hides or scrambles values |
| secure view | exposes only chosen data |

## 3. Classify

Tag personal and sensitive columns so policies can follow the tags.

## 4. Data sharing

Some platforms let another account query your tables live without a copy. Access can be withdrawn, and you should still decide carefully what is shared.

## 5. Audit

Keep query and access history, and review it.

## Common mistakes

- Emailing exports, which escape every control.
- Granting to individuals one by one.

## Interview tip

Show how one table serves two managers safely.
`;

export const questions = [
  { id: 'whs-q81', topic: 'whs-l17', q: "Grant permissions to?", options: ["Roles", "Each person separately forever", "Nobody", "Files"], answer: 0, exp: "Correct answer: Roles." },
  { id: 'whs-q82', topic: 'whs-l17', q: "A row access policy?", options: ["Compresses rows", "Deletes rows", "Sorts rows", "Limits which rows are visible"], answer: 3, exp: "Correct answer: Limits which rows are visible." },
  { id: 'whs-q83', topic: 'whs-l17', q: "Masking a column?", options: ["Removes the table", "Adds a partition", "Hides its real values from some roles", "Speeds joins"], answer: 2, exp: "Correct answer: Hides its real values from some roles." },
  { id: 'whs-q84', topic: 'whs-l17', q: "Data sharing without copying means?", options: ["Files are emailed", "Consumers query the live data", "Data is printed", "A new database is typed"], answer: 1, exp: "Correct answer: Consumers query the live data." },
  { id: 'whs-q85', topic: 'whs-l17', q: "Why are exports risky?", options: ["They are slow only", "They escape access controls", "They cost nothing", "They add keys"], answer: 1, exp: "Correct answer: They escape access controls." },
];

export const flashcards = [
  { id: 'whs-f65', topic: 'whs-l17', front: "RBAC?", back: "Role-based access control." },
  { id: 'whs-f66', topic: 'whs-l17', front: "Row policy?", back: "Filter per role." },
  { id: 'whs-f67', topic: 'whs-l17', front: "Masking?", back: "Hide values." },
  { id: 'whs-f68', topic: 'whs-l17', front: "Share?", back: "Live access without copy." },
];
