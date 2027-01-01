export const note = `
# Asking a document database

**In simple words:** Filter with a pattern, and process with a pipeline of stages.

## The ChaiKart example

Total quantity sold per item.

## 1. Find

~~~javascript
db.orders.find({ status: "paid" }, { customer: 1, _id: 0 })
~~~

The first object filters, the second chooses fields.

## 2. Update

~~~javascript
db.orders.updateOne({ _id: 102 }, { $set: { status: "paid" } })
~~~

## 3. Aggregation

~~~javascript
db.orders.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.item", qty: { $sum: "$items.qty" } } }
])
~~~

$unwind makes one document per array element, then $group sums.

## 4. Speed

Put $match early and index the fields it uses.

## 5. Joins

$lookup joins collections; frequent need for it may suggest another model.

## In more depth

**Embed or reference.** Items belong to their order and are read with it, so they are embedded. A customer is shared by many orders and changes, so orders usually reference them.

**Array growth.** A document has a size limit, and an ever growing array eventually breaks it.

**Explain.** Running explain on a query shows whether an index was used or every document was read.

## Common mistakes

- Updating without $set and replacing the document.
- Filtering after grouping when it could be before.

## Interview tip

Map find, match, unwind and group to SQL.
`;

export const questions = [
  { id: 'nsq-q31', topic: 'nsq-l07', q: "$unwind does what?", options: ["Deletes arrays", "One document per array element", "Sorts documents", "Creates indexes"], answer: 1, exp: "A document with three items becomes three, one per item." },
  { id: 'nsq-q32', topic: 'nsq-l07', q: "$group is like SQL?", options: ["GROUP BY", "ORDER BY", "GRANT", "COMMIT"], answer: 0, exp: "Both collect rows by a key and aggregate them." },
  { id: 'nsq-q33', topic: 'nsq-l07', q: "$set in an update?", options: ["Changes only named fields", "Replaces the collection", "Deletes the document", "Creates a database"], answer: 0, exp: "Without it an update document would replace the fields." },
  { id: 'nsq-q34', topic: 'nsq-l07', q: "Where should $match go?", options: ["Last", "Never", "In the index name", "Early"], answer: 3, exp: "Filtering first means later stages handle fewer documents." },
  { id: 'nsq-q35', topic: 'nsq-l07', q: "$lookup performs?", options: ["A backup", "A delete", "A join", "A restart"], answer: 2, exp: "It brings in matching documents from another collection." },
];

export const flashcards = [
  { id: 'nsq-f25', topic: 'nsq-l07', front: "find?", back: "Query documents." },
  { id: 'nsq-f26', topic: 'nsq-l07', front: "$match?", back: "Filter stage." },
  { id: 'nsq-f27', topic: 'nsq-l07', front: "$unwind?", back: "Flatten array." },
  { id: 'nsq-f28', topic: 'nsq-l07', front: "$group?", back: "Aggregate." },
];
