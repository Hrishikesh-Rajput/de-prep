export const note = `
# Keys decide everything

**In simple words:** Items are found by partition key, optionally narrowed by sort key.

## The ChaiKart example

Get a customer's orders and look up one order by its id.

## 1. Keys

| Key | Role |
|---|---|
| partition key | places the item |
| sort key | orders items sharing it |

Example: PK = CUST#1, SK = ORDER#2027-03-02#103.

## 2. Reading

**Query** uses the partition key and is efficient. **Scan** reads the whole table.

## 3. Secondary indexes

A **global** index has different keys and is usually eventually consistent. A **local** index keeps the partition key with another sort key and is set at table creation.

## 4. Capacity

On demand or provisioned. A hot partition key can be throttled.

## 5. Single table design

Several item types share a table so one query fetches related data. Powerful, but harder to read.

## In more depth

**Item collections.** Items sharing a partition key can be read together in one query, which replaces a join.

**Strong reads** can be requested on the table but not on a global index.

**Conditional writes** succeed only if a condition holds, such as stock above zero, which prevents overselling without a lock.

**Cost** follows item size and request count, so keep large blobs in object storage and store a link.

## Common mistakes

- Scan for everyday queries.
- A partition key with few values.

## Interview tip

Give keys for two access patterns.
`;

export const questions = [
  { id: 'nsq-q46', topic: 'nsq-l10', q: "Which operation is efficient?", options: ["Scan", "Reading all then filtering", "Query by partition key", "Exporting"], answer: 2, exp: "It goes straight to the items for that key." },
  { id: 'nsq-q47', topic: 'nsq-l10', q: "A global secondary index?", options: ["Must share the key", "Has its own partition key", "Is a backup", "Stores users"], answer: 1, exp: "It is a second way in, with a different partition key." },
  { id: 'nsq-q48', topic: 'nsq-l10', q: "Global index reads are usually?", options: ["Eventually consistent", "Always strongly consistent", "Impossible", "Encrypted only"], answer: 0, exp: "The index is updated shortly after the table." },
  { id: 'nsq-q49', topic: 'nsq-l10', q: "A key with few values causes?", options: ["Hot partitions", "Even load", "Free storage", "No reads"], answer: 0, exp: "Traffic concentrates on a few partitions." },
  { id: 'nsq-q50', topic: 'nsq-l10', q: "A sort key allows?", options: ["Joins", "Foreign keys", "Triggers only", "Range queries within a partition"], answer: 3, exp: "Items are stored in sort key order, so a range is contiguous." },
];

export const flashcards = [
  { id: 'nsq-f37', topic: 'nsq-l10', front: "PK?", back: "Partition key." },
  { id: 'nsq-f38', topic: 'nsq-l10', front: "SK?", back: "Sort key." },
  { id: 'nsq-f39', topic: 'nsq-l10', front: "GSI?", back: "Other access path." },
  { id: 'nsq-f40', topic: 'nsq-l10', front: "Scan?", back: "Reads everything." },
];
