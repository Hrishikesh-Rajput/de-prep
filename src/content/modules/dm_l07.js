export const note = `
# Schema shapes

**In simple words:** A star has facts in the middle and flat dimensions around them. A snowflake splits those dimensions further.

## The ChaiKart example

In a star, dim_product holds item and category together. In a snowflake, category moves to its own table.

## 1. Compare

| | Star | Snowflake |
|---|---|---|
| Dimensions | flat, repeated text | normalized into more tables |
| Joins | fewer | more |
| Easy to read | yes | less so |
| Update a category name | many rows | one row |

## 2. Galaxy

A **galaxy**, or fact constellation, has several fact tables that share dimensions: sales and stock both use product and date.

## 3. Which to choose

Start with a star. Analytics engines handle repeated text well, and analysts find it easier. Snowflake a large hierarchy only when there is a clear reason, such as it being maintained separately.

## 4. Querying two facts

Do not join two fact tables row to row: the rows multiply. Summarize each to the same grain first, then join the summaries. This is called **drilling across**.

## 5. Going deeper: Aggregate tables

A summary fact at a coarser grain, such as sales per day and product, can answer common dashboards far faster. It must be built from the detail fact and use conformed, possibly shrunken, dimensions.

Keep it optional: if the summary is wrong or late, the detail is still the truth. Two summaries maintained by different logic will eventually disagree.

## Common mistakes

- Normalizing the warehouse like a transaction system by habit.
- Joining sales directly to stock and doubling the totals.

## Interview tip

Draw a star for a shop, then show what would snowflake it.
`;

export const questions = [
  { id: 'dm-q31', topic: 'dm-l07', q: "What makes a schema a snowflake?", options: ["It has no fact table", "Dimensions are split into related tables", "It uses only one table", "It has no keys"], answer: 1, exp: "Category leaving dim_product is an example." },
  { id: 'dm-q32', topic: 'dm-l07', q: "Main advantage of a star?", options: ["Fewer joins and easier reading", "No repeated text", "No need for keys", "Automatic history"], answer: 0, exp: "Dimensions are flat." },
  { id: 'dm-q33', topic: 'dm-l07', q: "Several fact tables sharing dimensions form a?", options: ["Galaxy", "Heap", "Hub", "Queue"], answer: 0, exp: "Also called a fact constellation." },
  { id: 'dm-q34', topic: 'dm-l07', q: "How should sales and stock facts be combined?", options: ["Join them row to row", "Union the columns", "Delete one", "Summarize each to a common grain, then join"], answer: 3, exp: "Otherwise rows multiply." },
  { id: 'dm-q35', topic: 'dm-l07', q: "In a snowflake, renaming a category changes?", options: ["Every sales row", "Every customer", "One row", "The date dimension"], answer: 2, exp: "The category is stored once." },
];

export const flashcards = [
  { id: 'dm-f25', topic: 'dm-l07', front: "Star?", back: "A fact table with flat dimensions around it." },
  { id: 'dm-f26', topic: 'dm-l07', front: "Snowflake?", back: "A star with normalized dimensions." },
  { id: 'dm-f27', topic: 'dm-l07', front: "Galaxy?", back: "Facts sharing dimensions." },
  { id: 'dm-f28', topic: 'dm-l07', front: "Drill across?", back: "Aggregate each fact separately, then join." },
];
