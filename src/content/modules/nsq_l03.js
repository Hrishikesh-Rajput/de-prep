export const note = `
# Documents

**In simple words:** Store a whole object as one JSON-like record.

## The ChaiKart example

An order with its items is read and written together.

## 1. Shape

~~~json
{"_id": 101, "customer": "Asha", "status": "paid",
 "items": [{"item": "Pen", "qty": 5}, {"item": "Book", "qty": 1}]}
~~~

Examples: MongoDB, Azure Cosmos DB.

## 2. Embed or reference

Embed what is read together and stays small. Reference what is shared, large or changes often.

## 3. Schema

Flexible does not mean none: the application still expects fields. Databases can validate them.

## 4. Scaling

Data is split by a **shard key**. A poor key sends most traffic to one shard.

## 5. Going deeper: Indexes and transactions

Without an index on a queried field, the database reads every document. Indexes speed reads and slow writes, as elsewhere.

A change within one document is atomic. Several documents can be updated in a transaction in some products, at higher cost, which is one more reason to place data that changes together in the same document.

## 6. In more depth: Designing documents

List the screens and queries first, then shape documents so the common read needs one lookup. This is the opposite order from relational design, which starts from facts.

Record a copy deliberately when history requires it: the item price inside an order should stay as it was on the day. Record a reference when the current value is wanted.

Add a schema version field, because documents written years apart will differ and code must read them all, or a migration must rewrite them.

Aggregation features can group and join, but heavy analytics is usually better done after copying the data to a warehouse.

ChaiKart copies orders nightly from documents into tables, turning the items array into order lines.

## Common mistakes

- Copying customer details into thousands of orders and updating none.
- Arrays that grow without limit.

## Interview tip

Justify embed versus reference for one case.
`;

export const questions = [
  { id: 'nsq-q11', topic: 'nsq-l03', q: "A document database stores?", options: ["Nested JSON-like records", "Only fixed columns", "Only key strings", "Graph edges only"], answer: 0, exp: "Correct answer: Nested JSON-like records." },
  { id: 'nsq-q12', topic: 'nsq-l03', q: "When to embed?", options: ["Data shared by millions and changing", "Unlimited growing lists", "Never", "Data read together and bounded"], answer: 3, exp: "Correct answer: Data read together and bounded." },
  { id: 'nsq-q13', topic: 'nsq-l03', q: "A bad shard key causes?", options: ["Faster queries always", "No storage", "Automatic joins", "A hot shard"], answer: 3, exp: "Correct answer: A hot shard." },
  { id: 'nsq-q14', topic: 'nsq-l03', q: "Flexible schema means?", options: ["No rules are ever needed", "Data has no types", "Fields can vary, the app must cope", "No queries"], answer: 2, exp: "Correct answer: Fields can vary, the app must cope." },
  { id: 'nsq-q15', topic: 'nsq-l03', q: "Which is a document database?", options: ["Apache Kafka", "MongoDB", "Apache Airflow", "dbt"], answer: 1, exp: "Correct answer: MongoDB." },
];

export const flashcards = [
  { id: 'nsq-f9', topic: 'nsq-l03', front: "Document?", back: "Nested record." },
  { id: 'nsq-f10', topic: 'nsq-l03', front: "Embed?", back: "Store inside." },
  { id: 'nsq-f11', topic: 'nsq-l03', front: "Reference?", back: "Store an id." },
  { id: 'nsq-f12', topic: 'nsq-l03', front: "Shard key?", back: "Decides placement." },
];
