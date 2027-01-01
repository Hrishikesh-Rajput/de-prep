export const note = `
# Types of data

**In simple words:** Some data fits neatly in a table, some has its own labels but no fixed shape, and some is just a file.

## The ChaiKart example

The orders table is structured. The delivery app sends JSON, which is semi-structured. The photo of a pen and a customer's voice message are unstructured.

## 1. The three types

| Type | Shape | ChaiKart | Typical store |
|---|---|---|---|
| **Structured** | fixed rows and columns | orders table | relational database |
| **Semi-structured** | keys and nesting, may vary | delivery JSON | document store, lake |
| **Unstructured** | no fields to query | photos, audio, PDFs | object storage |

## 2. JSON example

~~~json
{"order_id": 101, "name": "Asha",
 "items": [{"item": "Pen", "qty": 5}, {"item": "Book", "qty": 1}]}
~~~

The list under "items" can be any length. A table needs one row per item, so pipelines **flatten** it.

## 3. Schema on write or on read

| | Meaning | Example |
|---|---|---|
| **Schema on write** | check the shape before saving | SQL table |
| **Schema on read** | save anything, decide the shape when reading | files in a lake |

## 4. Going deeper: What the shape costs you

Structured data is cheap to query and strict to change. Semi-structured data accepts new fields easily but moves the work to the reader, who must handle missing and unexpected keys. Unstructured data, such as a photo of a damaged parcel, cannot be filtered until something extracts facts from it.

A common pipeline keeps all three: the photo in object storage, the courier's JSON as received, and a table row that links the order id to both.

## Common mistakes

- Calling JSON unstructured. It has keys, so it is semi-structured.
- Assuming every JSON record has the same fields.
- Storing large photos inside database rows when a file link would do.

## Interview tip

Give one example of each type and say where you would store it.
`;

export const questions = [
  { id: 'fnd-q11', topic: 'fnd-l03', q: "ChaiKart's delivery app sends JSON. What type of data is it?", options: ["Structured", "Unstructured", "Not data", "Semi-structured"], answer: 3, exp: "Correct answer: Semi-structured." },
  { id: 'fnd-q12', topic: 'fnd-l03', q: "A photo of a ChaiKart product is which type?", options: ["Structured", "Semi-structured", "Unstructured", "Relational"], answer: 2, exp: "Correct answer: Unstructured." },
  { id: 'fnd-q13', topic: 'fnd-l03', q: "Turning a nested item list into one row per item is called?", options: ["Encrypting", "Flattening", "Indexing", "Sharding"], answer: 1, exp: "Correct answer: Flattening." },
  { id: 'fnd-q14', topic: 'fnd-l03', q: "A SQL table that rejects wrong types uses which approach?", options: ["Schema on write", "Schema on read", "No schema", "Late binding of files"], answer: 0, exp: "Correct answer: Schema on write." },
  { id: 'fnd-q15', topic: 'fnd-l03', q: "Where do large product photos usually go?", options: ["A primary key", "A CHECK constraint", "The transaction log", "Object storage"], answer: 3, exp: "Correct answer: Object storage." },
];

export const flashcards = [
  { id: 'fnd-f9', topic: 'fnd-l03', front: "Three types of data?", back: "Structured, semi-structured, unstructured. ChaiKart: orders, delivery JSON, product photos." },
  { id: 'fnd-f10', topic: 'fnd-l03', front: "Is JSON unstructured?", back: "No. It has keys, so it is semi-structured." },
  { id: 'fnd-f11', topic: 'fnd-l03', front: "Schema on write vs read?", back: "Write: checked before saving. Read: shape applied when queried." },
  { id: 'fnd-f12', topic: 'fnd-l03', front: "What is flattening?", back: "Turning nested data into rows and columns." },
];
