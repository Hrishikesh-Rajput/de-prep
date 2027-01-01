export const note = `
# Dimensions

**In simple words:** Dimensions are the words you filter and group by: who, what, when and where.

## The ChaiKart example

"Pen sales in Pune on Monday" uses the product, customer and date dimensions around the sales numbers.

## 1. A date dimension

A table with one row per day, holding weekday, month, quarter and holiday flags. The business defines these once instead of every query computing them.

## 2. Special kinds

| Kind | Meaning | ChaiKart |
|---|---|---|
| **Conformed** | same dimension shared by several facts | customer used by sales and returns |
| **Role-playing** | one table used in several roles | date as order date and ship date |
| **Degenerate** | an identifier kept in the fact, no table | order_id |
| **Junk** | small flags grouped into one dimension | gift wrap, payment type |

## 3. Wide and descriptive

A good dimension has many readable columns: city, state, region. It is normally **denormalized**, so a report needs one join.

## 4. Why conformed matters

If sales and returns use different customer lists, return rate per city cannot be trusted. Conformed dimensions let two fact tables be compared.

## 5. Going deeper: NULLs in dimensions

A missing attribute shown as NULL disappears from many filters and confuses report users. Use a readable value such as "Unknown" or "Not applicable", and keep those two meanings apart.

Dimension tables are small compared with facts, so generous descriptive columns are cheap and save analysts from decoding codes in every query.

## Common mistakes

- Putting measures such as amount in a dimension.
- Making a separate table just to hold order_id.

## Interview tip

Explain conformed and degenerate dimensions with examples.
`;

export const questions = [
  { id: 'dm-q26', topic: 'dm-l06', q: "order_id kept inside the fact table with no dimension table is?", options: ["A junk dimension", "A degenerate dimension", "A bridge table", "A snapshot"], answer: 1, exp: "Only the identifier is useful." },
  { id: 'dm-q27', topic: 'dm-l06', q: "Date used as order date and ship date is?", options: ["Role-playing", "Degenerate", "Factless", "Semi-additive"], answer: 0, exp: "One table plays two roles." },
  { id: 'dm-q28', topic: 'dm-l06', q: "Gift wrap and payment type flags grouped together form a?", options: ["Conformed fact", "Hub", "Partition", "Junk dimension"], answer: 3, exp: "It tidies small flags." },
  { id: 'dm-q29', topic: 'dm-l06', q: "A conformed dimension is?", options: ["Always one column", "Deleted nightly", "A kind of index", "Shared with the same meaning by several facts"], answer: 3, exp: "It lets facts be compared." },
  { id: 'dm-q30', topic: 'dm-l06', q: "Why build a date dimension?", options: ["To encrypt dates", "To avoid keys", "To define calendar attributes once", "To store sales amounts"], answer: 2, exp: "Holidays and fiscal periods are business rules." },
];

export const flashcards = [
  { id: 'dm-f21', topic: 'dm-l06', front: "Dimension?", back: "Descriptive context used to filter and group." },
  { id: 'dm-f22', topic: 'dm-l06', front: "Conformed?", back: "Shared across fact tables." },
  { id: 'dm-f23', topic: 'dm-l06', front: "Degenerate?", back: "An id stored in the fact itself." },
  { id: 'dm-f24', topic: 'dm-l06', front: "Junk?", back: "A table of combinations of small flags." },
];
