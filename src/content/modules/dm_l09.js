export const note = `
# Bridges and hierarchies

**In simple words:** When one fact relates to several dimension rows, a bridge table holds the pairs.

## The ChaiKart example

Asha and Ravi share a gift order worth 250. Who gets the sales credit?

## 1. The problem

Joining the order to both customers shows 250 twice, and the total becomes 500.

## 2. Bridge with weights

| order_id | cust_id | weight |
|---|---|---|
| 101 | Asha | 0.5 |
| 101 | Ravi | 0.5 |

Multiply amount by weight: 125 and 125, total still 250. The weights of one group add to 1. An unweighted report is also valid when the question is "sales that involved this customer", but its total must not be summed.

## 3. Hierarchies

| Kind | Example | Usual design |
|---|---|---|
| **Fixed depth** | item, category | columns in the dimension |
| **Ragged** | some branches skip a level | columns with repeated parent, or a bridge |
| **Variable depth** | staff reporting lines | parent key, or a closure bridge |

A **closure table** stores every ancestor and descendant pair with the distance, so "everyone under Kabir" is one join.

## 4. Going deeper: Semantic cost of bridges

A bridge makes questions possible and mistakes easy. Users who join it without applying weights will inflate totals.

Where one party is clearly responsible, also store that single key in the fact, such as the paying customer, and use the bridge only for participation questions. Check by query that the weights of every group add to 1.

## Common mistakes

- Summing through a bridge without weights.
- Using a parent key alone when reports need many levels.

## Interview tip

Show how a join fans out, then fix it with weights.
`;

export const questions = [
  { id: 'dm-q41', topic: 'dm-l09', q: "A bridge table is used for?", options: ["Encrypting keys", "Backups", "Many-to-many between facts and dimensions", "Sorting rows"], answer: 2, exp: "It holds the pairs." },
  { id: 'dm-q42', topic: 'dm-l09', q: "An order of 250 shared equally by two customers, weighted, gives each?", options: ["250", "125", "500", "0"], answer: 1, exp: "250 times 0.5." },
  { id: 'dm-q43', topic: 'dm-l09', q: "Joining that order to both customers without weights and summing gives?", options: ["500", "250", "125", "0"], answer: 0, exp: "The row fans out." },
  { id: 'dm-q44', topic: 'dm-l09', q: "Weights within one group should add to?", options: ["100", "0", "The row count", "1"], answer: 3, exp: "So totals are preserved." },
  { id: 'dm-q45', topic: 'dm-l09', q: "'All staff under Kabir at any level' is easy with a?", options: ["Junk dimension", "Heap", "Factless snapshot", "Closure table"], answer: 3, exp: "It lists every ancestor and descendant pair." },
];

export const flashcards = [
  { id: 'dm-f33', topic: 'dm-l09', front: "Fan-out?", back: "A join repeats a fact row and inflates sums." },
  { id: 'dm-f34', topic: 'dm-l09', front: "Weighting factor?", back: "A share that splits a fact across members." },
  { id: 'dm-f35', topic: 'dm-l09', front: "Fixed hierarchy design?", back: "Columns in one dimension." },
  { id: 'dm-f36', topic: 'dm-l09', front: "Closure table?", back: "All ancestor and descendant pairs." },
];
