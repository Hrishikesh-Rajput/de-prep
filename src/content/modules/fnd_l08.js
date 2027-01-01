export const note = `
# ETL and ELT

**In simple words:** Extract, Transform and Load. The difference is where the cleaning happens.

## The ChaiKart example

The raw feed has "pune ", "PUNE" and a duplicate order. ETL cleans it on the way in. ELT loads it as it is and cleans it inside the warehouse.

## 1. Compare

| | ETL | ELT |
|---|---|---|
| Order | extract, transform, load | extract, load, transform |
| Transform runs in | a separate engine | the warehouse or lakehouse |
| Raw data kept | often not | usually yes |
| Common with | on-premises warehouses | cloud platforms, dbt |

## 2. The three steps

- **Extract:** read only what is needed, without hurting the source.
- **Transform:** fix types, remove duplicates, join, aggregate.
- **Load:** write so that a rerun does not duplicate rows.

## 3. Which to choose

Cloud warehouses have plenty of compute, so ELT is common. ETL still fits when sensitive data must be removed before it is stored.

## 4. Going deeper: Where the logic lives

In ETL the transformation runs before loading, so the warehouse only sees cleaned data, and changing a rule means re-extracting unless raw files were kept. In ELT the raw data is loaded first and transformed with SQL, so a rule can be changed and rebuilt at any time.

ELT has a duty attached: raw tables may contain personal data, so restrict who can read them.

## Common mistakes

- Transforming with no copy of the raw data.
- Loading by appending, then rerunning and doubling the rows.

## Interview tip

Say where the transform runs, then give a reason for choosing each.
`;

export const questions = [
  { id: 'fnd-q36', topic: 'fnd-l08', q: "In ELT, where does ChaiKart's data get transformed?", options: ["Inside the warehouse or lakehouse", "On the customer's phone", "Before it is extracted", "In the dashboard colours"], answer: 0, exp: "Correct answer: Inside the warehouse or lakehouse." },
  { id: 'fnd-q37', topic: 'fnd-l08', q: "Card numbers must never be stored in the warehouse. Which approach helps?", options: ["ELT: load everything first", "Skip extraction", "Add an index", "ETL: remove them before loading"], answer: 3, exp: "Correct answer: ETL: remove them before loading." },
  { id: 'fnd-q38', topic: 'fnd-l08', q: "What does the E in ETL stand for?", options: ["Encrypt", "Export only", "Extract", "Evaluate"], answer: 2, exp: "Correct answer: Extract." },
  { id: 'fnd-q39', topic: 'fnd-l08', q: "A rerun doubles ChaiKart's rows. Which step is designed badly?", options: ["Extract", "Load", "Serving", "Naming"], answer: 1, exp: "Correct answer: Load." },
  { id: 'fnd-q40', topic: 'fnd-l08', q: "Which tool is strongly associated with ELT transforms?", options: ["dbt", "Photoshop", "Excel macros only", "SSH"], answer: 0, exp: "Correct answer: dbt." },
];

export const flashcards = [
  { id: 'fnd-f29', topic: 'fnd-l08', front: "ETL vs ELT?", back: "ETL cleans before loading. ELT loads raw and cleans inside the platform." },
  { id: 'fnd-f30', topic: 'fnd-l08', front: "Why is ELT common in the cloud?", back: "Compute is plentiful and raw data stays available." },
  { id: 'fnd-f31', topic: 'fnd-l08', front: "When ETL?", back: "When data must be removed or masked before storage." },
  { id: 'fnd-f32', topic: 'fnd-l08', front: "Safe load rule?", back: "A rerun must not duplicate rows." },
];
