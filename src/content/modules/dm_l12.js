export const note = `
# Beyond stars

**In simple words:** Model for how the data is read. Sometimes that means one wide table or nested records.

## The ChaiKart example

The sales dashboard always needs item, city and amount together. One wide table answers it with no joins.

## 1. One Big Table

| Gain | Cost |
|---|---|
| no joins, simple for users | values repeat in every row |
| fast in columnar storage | a changed city means rewriting rows |
| good for one dashboard or ML features | grain mistakes are harder to see |

Columnar engines compress repeated values well and read only the needed columns, which is why wide tables are practical there.

## 2. Nested data

A document or nested column can keep the items inside the order. Reading one order is easy. Asking about all pens means flattening first.

## 3. Choosing

| Need | Model |
|---|---|
| record transactions safely | normalized, 3NF |
| flexible analytics | star schema |
| integrate many sources with audit | Data Vault |
| serve one fast dashboard | wide table built from the above |
| read and write a whole object | document |

These work together. A wide table is usually **derived** from a well-modeled layer and rebuilt by the pipeline, not maintained by hand.

## 4. Going deeper: Rebuild cost

A wide table pays for a correction by rewriting many rows. Decide whether to update in place, rebuild affected partitions or rebuild everything, based on size and how often corrections happen.

Also note which time the attributes represent. If the wide table holds the city at the time of sale, a later move must not change old rows; if it holds the current city, it will.

## Common mistakes

- Using a wide table as the only copy of the truth.
- Choosing a model before listing the queries.

## Interview tip

State the access pattern, then the model, then what you give up.
`;

export const questions = [
  { id: 'dm-q56', topic: 'dm-l12', q: "Main benefit of One Big Table?", options: ["No repeated values", "Easier updates", "No joins for its readers", "Stronger constraints"], answer: 2, exp: "Everything is in one place." },
  { id: 'dm-q57', topic: 'dm-l12', q: "Main cost of a wide table?", options: ["It cannot be queried", "It has no columns", "Repeated values and costly rewrites", "It forbids sums"], answer: 2, exp: "A change touches many rows." },
  { id: 'dm-q58', topic: 'dm-l12', q: "Why do columnar engines suit wide tables?", options: ["They store rows as text", "They read only the needed columns", "They forbid NULL", "They need no disk"], answer: 1, exp: "Unused columns cost little to skip." },
  { id: 'dm-q59', topic: 'dm-l12', q: "Best model for recording checkouts safely?", options: ["Normalized tables", "One Big Table", "A wide dashboard extract", "A spreadsheet per day"], answer: 0, exp: "Each fact is updated in one place." },
  { id: 'dm-q60', topic: 'dm-l12', q: "How should a wide table usually be kept?", options: ["Edited by hand", "As the only copy", "Without a grain", "Derived and rebuilt by the pipeline"], answer: 3, exp: "The source of truth stays modeled." },
];

export const flashcards = [
  { id: 'dm-f45', topic: 'dm-l12', front: "One Big Table?", back: "A denormalized table for easy reading." },
  { id: 'dm-f46', topic: 'dm-l12', front: "Nested data cost?", back: "Flatten before analysing across parents." },
  { id: 'dm-f47', topic: 'dm-l12', front: "First question when modeling?", back: "How will it be read and written?" },
  { id: 'dm-f48', topic: 'dm-l12', front: "Wide table's source?", back: "A well-modeled layer underneath." },
];
