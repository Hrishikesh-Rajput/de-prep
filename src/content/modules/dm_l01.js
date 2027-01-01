export const note = `
# Three stages of a model

**In simple words:** First agree what the business talks about, then shape the tables, then decide how they are stored.

## The ChaiKart example

Kabir says: "Customers place orders, and an order has products." That sentence becomes a sketch, then tables with columns, then SQL with data types and indexes.

## 1. The three stages

| Model | Answers | Contains | Audience |
|---|---|---|---|
| **Conceptual** | what things matter? | entities and relationships | business people |
| **Logical** | what exactly do we keep? | attributes, keys, rules | analysts and engineers |
| **Physical** | how is it built? | data types, indexes, partitions | engineers |

## 2. The same order, three times

| Stage | ChaiKart |
|---|---|
| Conceptual | Customer places Order |
| Logical | order(order_id, cust_id, day, status), cust_id refers to customer |
| Physical | order_id INT NOT NULL, an index on cust_id |

## 3. Why not start with CREATE TABLE

A wrong word in the business sketch is cheap to fix. A wrong table with a year of data in it is not. Each stage is a checkpoint where someone can say "that is not how we work".

## 4. Models are not schemas in the three-schema sense

The DBMS lesson on three levels describes one running database. These three stages describe the **design process**.

## 5. Going deeper: Keeping models alive

A model is useful only while it matches the system. Store it as text or code beside the schema, and update both in one change.

Use a short glossary: what exactly counts as a customer, an order and revenue. Two teams can have identical tables and still report different numbers because one counts cancelled orders. Definitions are part of the model.

## Common mistakes

- Putting data types in a conceptual model.
- Skipping the conversation with the business and modeling the source files as they are.

## Interview tip

Take one sentence from a business and walk it through all three stages.
`;

export const questions = [
  { id: 'dm-q1', topic: 'dm-l01', q: "Which model would you show Kabir first?", options: ["Conceptual", "Physical", "Index design", "Execution plan"], answer: 0, exp: "It uses business words, not data types." },
  { id: 'dm-q2', topic: 'dm-l01', q: "Where do data types and indexes belong?", options: ["Conceptual model", "Business glossary", "Requirements interview", "Physical model"], answer: 3, exp: "They are implementation choices." },
  { id: 'dm-q3', topic: 'dm-l01', q: "'Customer places Order' is an example of?", options: ["A physical index", "A data type", "A conceptual relationship", "A partition"], answer: 2, exp: "Two entities and how they relate." },
  { id: 'dm-q4', topic: 'dm-l01', q: "Which model lists attributes and keys without fixing a storage engine?", options: ["Conceptual", "Logical", "Physical", "Network"], answer: 1, exp: "Logical models are detailed but product neutral." },
  { id: 'dm-q5', topic: 'dm-l01', q: "Why design in stages?", options: ["It removes the need for testing", "Mistakes are cheaper to fix early", "It makes queries run in parallel", "It replaces backups"], answer: 1, exp: "Changing a sketch costs far less than migrating data." },
];

export const flashcards = [
  { id: 'dm-f1', topic: 'dm-l01', front: "Conceptual model?", back: "Entities and relationships in business words." },
  { id: 'dm-f2', topic: 'dm-l01', front: "Logical model?", back: "Attributes, keys and rules, independent of a product." },
  { id: 'dm-f3', topic: 'dm-l01', front: "Physical model?", back: "Data types, indexes, partitions in a chosen database." },
  { id: 'dm-f4', topic: 'dm-l01', front: "Order of design?", back: "Conceptual, then logical, then physical." },
];
