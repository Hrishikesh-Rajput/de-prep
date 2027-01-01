export const note = `
# Data models

**In simple words:** A data model is the shape you give to data: a tree, a web, tables or documents.

## The ChaiKart example

Order 101 belongs to Asha and holds 5 pens and a book. The same facts can be drawn in four ways.

## 1. The main models

| Model | Shape | Strength | Weakness |
|---|---|---|---|
| **Hierarchical** | tree, one parent each | fast along the tree | many-to-many is awkward |
| **Network** | records linked by pointers | many parents | code follows paths |
| **Relational** | tables joined by values | flexible queries | joins cost work |
| **Document** | nested records | whole object in one read | copies can drift |

Others include key-value, wide-column and graph.

## 2. The ER model

The entity-relationship model is used to **design**. The relational model is used to **store**.

## 3. Choosing

Pick by how the data is read and written, not by fashion.

## 4. ER building blocks

| Idea | Meaning | ChaiKart |
|---|---|---|
| **Entity** | a thing we keep facts about | customer |
| **Attribute** | a fact about it | city |
| **Relationship** | a link between entities | customer places order |
| **Weak entity** | needs an owner to be identified | order line inside an order |

## 5. Mapping cardinality

| Kind | Example | As tables |
|---|---|---|
| one-to-one | customer and wallet | foreign key with a unique rule |
| one-to-many | customer and orders | foreign key on the many side |
| many-to-many | orders and products | a junction table, items |

## 6. Schema-on-write and schema-on-read

A relational database checks the shape when data is **written**. A data lake often keeps raw files and applies the shape when data is **read**. The first catches errors early; the second is more flexible at loading time.

## 7. Other models

- **Key-value:** look up a value by one key, such as a shopping cart.
- **Wide-column:** rows can have very many, differing columns.
- **Graph:** nodes and edges, good for "who bought what others bought".

## 8. Going deeper: The impedance mismatch

Programs often work with nested objects, while relational storage splits them into tables. Translating between the two takes code, sometimes done by an object-relational mapper. Document databases reduce that translation for one access path, and make other paths harder.

Many relational products now store JSON in a column, which is useful for optional details, while the fields you join and filter on are better kept as real columns.

## Common mistakes

- Thinking document databases have no structure at all.
- Forcing many-to-many into a tree and copying data.

## Interview tip

"Why did relational win?" You can ask new questions without knowing the access path in advance.
`;

export const questions = [
  { id: 'dbms-q11', topic: 'dbms-l03', q: "In which model does each child have exactly one parent?", options: ["Relational", "Network", "Graph", "Hierarchical"], answer: 3, exp: "Correct answer: Hierarchical." },
  { id: 'dbms-q12', topic: 'dbms-l03', q: "ChaiKart joins orders to customers by cust_id. Which model is that?", options: ["Hierarchical", "Flat file", "Relational", "Network pointers"], answer: 2, exp: "Correct answer: Relational." },
  { id: 'dbms-q13', topic: 'dbms-l03', q: "Keeping an order with its items nested in one record is which model?", options: ["Relational", "Document", "Network", "ER"], answer: 1, exp: "Correct answer: Document." },
  { id: 'dbms-q14', topic: 'dbms-l03', q: "Which model is mainly used for designing on paper?", options: ["Entity-relationship", "Hierarchical", "Key-value", "Wide-column"], answer: 0, exp: "Correct answer: Entity-relationship." },
  { id: 'dbms-q15', topic: 'dbms-l03', q: "A weakness of the tree model is?", options: ["It cannot store names", "It has no root", "It needs no storage", "Many-to-many relationships are awkward"], answer: 3, exp: "Correct answer: Many-to-many relationships are awkward." },
];

export const flashcards = [
  { id: 'dbms-f9', topic: 'dbms-l03', front: "Relational model?", back: "Data in tables, linked by values." },
  { id: 'dbms-f10', topic: 'dbms-l03', front: "Document model?", back: "Nested records read in one go." },
  { id: 'dbms-f11', topic: 'dbms-l03', front: "ER model use?", back: "Designing entities and relationships." },
  { id: 'dbms-f12', topic: 'dbms-l03', front: "Hierarchical limit?", back: "One parent per child, so many-to-many is awkward." },
];
