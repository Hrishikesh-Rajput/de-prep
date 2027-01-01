export const note = `
# Grain

**In simple words:** Before choosing columns, say in one sentence what a single row stands for.

## The ChaiKart example

"One row per order" and "one row per product on an order" are different tables. Only the second can answer how many pens were sold.

## 1. Possible grains

| Grain | Rows for our sales | Can it show pens sold? |
|---|---|---|
| one per order line | 4 | yes |
| one per order | 3 | no |
| one per day | 2 | no |

## 2. The design steps

1. Pick the business process: selling.
2. Declare the grain: one product on one order.
3. Choose the dimensions: date, customer, product.
4. Choose the facts: quantity, amount.

Grain comes **before** dimensions and facts. It decides which of them fit.

## 3. Prefer the finest grain

Detail can always be added up. A summary cannot be split again. Build summary tables on top when speed needs them.

## 4. Never mix grains

Putting the order's delivery fee on every order line repeats it. Adding the column then counts the fee twice for order 101. Either allocate the fee across lines or keep it in a separate fact table.

## 5. Going deeper: Checking the grain with a key

Every fact table should have a set of columns that is unique at its grain, such as order id with product id. Declare or test it. Duplicate rows at that level mean the grain is wrong or the load repeated.

If the same product can appear twice in one order, add a line number; do not silently merge lines whose prices differ.

## Common mistakes

- Naming a grain vaguely, such as "sales data".
- Storing a total row inside a detail table.

## Interview tip

Always state the grain out loud first.
`;

export const questions = [
  { id: 'dm-q16', topic: 'dm-l04', q: "What is the grain?", options: ["What one row of a fact table represents", "The number of columns", "The database size", "The index type"], answer: 0, exp: "It is the meaning of a row." },
  { id: 'dm-q17', topic: 'dm-l04', q: "Which grain can tell how many pens were sold?", options: ["One row per order line", "One row per day", "One row per order total", "One row per customer"], answer: 0, exp: "The product is only visible at line level." },
  { id: 'dm-q18', topic: 'dm-l04', q: "When is the grain chosen?", options: ["After building reports", "After indexing", "Never", "Before dimensions and facts"], answer: 3, exp: "It decides which columns fit." },
  { id: 'dm-q19', topic: 'dm-l04', q: "A delivery fee per order is copied on each line and summed. Result?", options: ["The sum is correct", "Rows are deleted", "The fee is counted more than once", "The key changes"], answer: 2, exp: "Mixed grains cause double counting." },
  { id: 'dm-q20', topic: 'dm-l04', q: "Why prefer the finest grain?", options: ["It uses the least space", "Summaries can be built from detail, not the reverse", "It needs no dimensions", "It avoids all joins"], answer: 1, exp: "Detail keeps every question open." },
];

export const flashcards = [
  { id: 'dm-f13', topic: 'dm-l04', front: "Grain?", back: "The one-sentence meaning of a row." },
  { id: 'dm-f14', topic: 'dm-l04', front: "Four design steps?", back: "Process, grain, dimensions, facts." },
  { id: 'dm-f15', topic: 'dm-l04', front: "Mixed grain danger?", back: "Double counting." },
  { id: 'dm-f16', topic: 'dm-l04', front: "Finest grain benefit?", back: "Any summary can be rebuilt." },
];
