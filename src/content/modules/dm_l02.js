export const note = `
# Finding entities and rules

**In simple words:** Nouns are candidates for tables, verbs for relationships, and "must" sentences for constraints.

## The ChaiKart example

"A customer places many orders. Every order belongs to exactly one customer. An order must contain at least one product."

## 1. Reading a sentence

| In the sentence | Becomes | Example |
|---|---|---|
| noun | entity or attribute | customer, city |
| verb | relationship | places |
| "many" or "one" | cardinality | one customer, many orders |
| "must" or "may" | optionality | an order must have a customer |

## 2. Entity or attribute?

Make it an **entity** when it has facts of its own or repeats across rows. City is an attribute today. If ChaiKart adds delivery fees per city, city becomes an entity.

## 3. Associative entities

Orders and products are many-to-many. The link has its own fact, the quantity, so it becomes a table: items.

## 4. Questions worth asking

- Can an order exist without a customer, such as a walk-in sale?
- Can a customer have two addresses?
- Does a price change affect old orders?

The answers change the model. The last one is why the price paid is often copied onto the order line.

## 5. Going deeper: Rules that change over time

Ask not only what is true now but whether it was ever different and may change. "One address per customer" often becomes several addresses; "one rider per order" becomes two after a handover.

Modeling every future possibility is wasteful, but a rule that would require rebuilding the table if wrong deserves a direct question to the business before you commit to it.

## Common mistakes

- Modeling today's sample data instead of the rule.
- Forgetting to ask about exceptions.

## Interview tip

Think aloud: ask about cardinality and history before drawing.
`;

export const questions = [
  { id: 'dm-q6', topic: 'dm-l02', q: "In 'a customer places orders', what is 'places'?", options: ["A relationship", "An entity", "A data type", "A primary key"], answer: 0, exp: "Verbs link entities." },
  { id: 'dm-q7', topic: 'dm-l02', q: "Quantity belongs to which table?", options: ["customers", "products", "A table of cities", "items, linking order and product"], answer: 3, exp: "It depends on both the order and the product." },
  { id: 'dm-q8', topic: 'dm-l02', q: "'Every order must have a customer' gives?", options: ["An optional column", "A new index type", "A mandatory relationship", "A view"], answer: 2, exp: "Must means it cannot be missing." },
  { id: 'dm-q9', topic: 'dm-l02', q: "When should city become an entity?", options: ["Whenever it is text", "Never", "When it has facts of its own", "Only in NoSQL"], answer: 2, exp: "For example a delivery fee per city." },
  { id: 'dm-q10', topic: 'dm-l02', q: "Why store the price paid on the order line?", options: ["To save space", "Later price changes must not alter old orders", "To avoid a primary key", "Because SQL requires it"], answer: 1, exp: "The product price is current; the line records history." },
];

export const flashcards = [
  { id: 'dm-f5', topic: 'dm-l02', front: "Noun, verb, must?", back: "Entity, relationship, mandatory rule." },
  { id: 'dm-f6', topic: 'dm-l02', front: "Associative entity?", back: "A table that resolves many-to-many and holds its facts, such as items." },
  { id: 'dm-f7', topic: 'dm-l02', front: "Entity or attribute test?", back: "Does it have its own facts or repeat?" },
  { id: 'dm-f8', topic: 'dm-l02', front: "Question about history?", back: "When this value changes, must old rows keep the old one?" },
];
