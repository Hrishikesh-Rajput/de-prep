export const note = `
# Facts

**In simple words:** Facts are the numbers you measure. Not all of them can be added in every direction.

## The ChaiKart example

Sales amounts add up across anything. Stock does not: 40 pens on Monday and 38 on Tuesday do not make 78 pens.

## 1. Additivity

| Kind | Add across | Example |
|---|---|---|
| **Additive** | every dimension | amount, quantity |
| **Semi-additive** | some, usually not time | stock level, wallet balance |
| **Non-additive** | none | unit price, discount percent |

For a ratio, add the parts first and divide afterwards.

## 2. Types of fact table

| Type | One row per | ChaiKart |
|---|---|---|
| **Transaction** | event | a product sold |
| **Periodic snapshot** | item per period | pen stock at end of each day |
| **Accumulating snapshot** | process instance | an order: ordered, paid, shipped dates |
| **Factless** | event with no measure | a customer viewed a product |

An accumulating snapshot row is **updated** as the order moves. Transaction rows are normally only inserted.

## 3. Factless facts

They are counted. They also answer "what did not happen": products viewed but never bought.

## 4. Going deeper: Measures and currency

Store the additive parts: quantity, gross amount, discount and tax. Derive ratios in queries or the semantic layer so they are computed consistently.

For money, record the currency and use exact numeric types. If amounts are converted, keep both the original amount and the rate used, so that a report can be reproduced after rates change.

## Common mistakes

- Summing a balance over days.
- Averaging percentages that come from different sizes of sale.

## Interview tip

Give one example of each fact table type.
`;

export const questions = [
  { id: 'dm-q21', topic: 'dm-l05', q: "Which measure is semi-additive?", options: ["Quantity sold", "Daily stock level", "Sales amount", "Units shipped"], answer: 1, exp: "Stock adds across products, not across days." },
  { id: 'dm-q22', topic: 'dm-l05', q: "Which is non-additive?", options: ["Discount percent", "Order amount", "Quantity", "Delivery fee"], answer: 0, exp: "Percentages cannot be summed." },
  { id: 'dm-q23', topic: 'dm-l05', q: "One row per order, updated as it is paid and shipped?", options: ["Transaction fact", "Periodic snapshot", "Factless fact", "Accumulating snapshot"], answer: 3, exp: "It tracks milestones." },
  { id: 'dm-q24', topic: 'dm-l05', q: "Customers viewing products, with no numbers, is a?", options: ["Dimension", "Junk column", "Factless fact table", "Snapshot of stock"], answer: 2, exp: "The event itself is the information." },
  { id: 'dm-q25', topic: 'dm-l05', q: "How should a margin percentage be totalled?", options: ["Sum the percentages", "Take the largest", "Sum the parts, then divide", "Average every row equally"], answer: 2, exp: "Ratios must be recomputed." },
];

export const flashcards = [
  { id: 'dm-f17', topic: 'dm-l05', front: "Additive?", back: "Can be summed across all dimensions." },
  { id: 'dm-f18', topic: 'dm-l05', front: "Semi-additive?", back: "Summable across some, usually not time." },
  { id: 'dm-f19', topic: 'dm-l05', front: "Periodic snapshot?", back: "State at regular intervals, such as daily stock." },
  { id: 'dm-f20', topic: 'dm-l05', front: "Accumulating snapshot?", back: "One row per process, updated at milestones." },
];
