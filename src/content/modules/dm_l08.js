export const note = `
# Keeping history

**In simple words:** When a description changes, decide whether to overwrite it, keep the old version, or both.

## The ChaiKart example

Asha lived in Pune when order 101 was placed and then moved to Delhi. Is order 101 a Pune sale or a Delhi sale?

## 1. The types

| Type | On change | History |
|---|---|---|
| **0** | ignore it | original kept |
| **1** | overwrite | none |
| **2** | add a new row | full |
| **3** | move old value to a "previous" column | one step |
| **4** | move changing attributes to a separate table | full, kept apart |
| **6** | combine 1, 2 and 3 | full, plus current value |

## 2. Type 2 rows

| cust_key | cust_id | city | valid_from | valid_to | is_current |
|---|---|---|---|---|---|
| 1 | 1 | Pune | 1 Jan | 10 Mar | no |
| 4 | 1 | Delhi | 10 Mar | open | yes |

A fact row stores the cust_key that was valid **on the sale date**. Old sales stay in Pune without any special query.

## 3. Loading type 2

1. Find the current row and compare attributes.
2. If changed, close it: set valid_to and is_current.
3. Insert the new version.

Both steps belong in one transaction, and a rerun must not create another version.

## 4. Choosing

Use type 1 for spelling fixes. Use type 2 when reports must show what was true at the time. The choice can differ column by column.

## 5. Going deeper: Late changes

Sometimes a change is learned after it happened: Asha moved on 1 March but told ChaiKart on 10 March. A type 2 dimension must then split an existing period, and facts between those dates may need their keys corrected.

Decide whether history reflects when things happened or when you learned them, and state that in the documentation.

## Common mistakes

- Overwriting the city and rewriting history.
- Two current rows for one business key.

## Interview tip

Show the two rows and say which one old facts point to.
`;

export const questions = [
  { id: 'dm-q36', topic: 'dm-l08', q: "Which type overwrites the old value?", options: ["Type 2", "Type 1", "Type 0", "Type 3"], answer: 1, exp: "No history is kept." },
  { id: 'dm-q37', topic: 'dm-l08', q: "Which type adds a new row for each change?", options: ["Type 1", "Type 2", "Type 0", "Type 3"], answer: 1, exp: "Full history is kept." },
  { id: 'dm-q38', topic: 'dm-l08', q: "Asha moved. With type 2, where does order 101 count?", options: ["Pune, the city at the time of sale", "Delhi", "Both", "Neither"], answer: 0, exp: "The fact keeps the old surrogate key." },
  { id: 'dm-q39', topic: 'dm-l08', q: "Type 3 keeps?", options: ["Every version", "Nothing", "Only deleted rows", "One previous value in an extra column"], answer: 3, exp: "Limited history." },
  { id: 'dm-q40', topic: 'dm-l08', q: "What must be true after a type 2 load?", options: ["Every row is current", "Old rows are deleted", "Only one current row per business key", "Keys are reused"], answer: 2, exp: "Otherwise joins duplicate rows." },
];

export const flashcards = [
  { id: 'dm-f29', topic: 'dm-l08', front: "Type 1?", back: "Overwrite." },
  { id: 'dm-f30', topic: 'dm-l08', front: "Type 2?", back: "New row with validity dates." },
  { id: 'dm-f31', topic: 'dm-l08', front: "Type 3?", back: "Previous-value column." },
  { id: 'dm-f32', topic: 'dm-l08', front: "Which key does a fact store?", back: "The surrogate key of the version valid then." },
];
