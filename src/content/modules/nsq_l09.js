export const note = `
# One table per query

**In simple words:** Write down the queries, then design a table to answer each.

## The ChaiKart example

"Orders of a customer, newest first" and "orders of a day".

## 1. Method

1. List queries.
2. For each choose the partition key from the equality filter.
3. Choose clustering columns for order and range.
4. Check partition size.

## 2. Two tables

~~~sql
CREATE TABLE orders_by_customer (
  cust_id int, placed timestamp, order_id int,
  PRIMARY KEY (cust_id, placed, order_id)
) WITH CLUSTERING ORDER BY (placed DESC, order_id ASC);
~~~

A second table, orders_by_day, repeats the data.

## 3. Duplication

Storage is cheaper than a cross node join. The application, or a batch, writes both.

## 4. Big partitions

Add a time bucket to the key.

## In more depth

**Writes are cheap** because they append to a log and memory, then flush to files that are merged later.

**Tombstones.** A delete writes a marker. Many deletes in one partition slow reads until compaction removes them.

**Consistency** is chosen per request. With three copies, quorum writes and quorum reads overlap, so a read sees the latest successful write.

## Common mistakes

- ALLOW FILTERING to force a bad query.
- One partition for everything.

## Interview tip

Design from two queries aloud.
`;

export const questions = [
  { id: 'nsq-q41', topic: 'nsq-l09', q: "Design starts from?", options: ["Normal forms", "Column names", "Queries", "The ER picture only"], answer: 2, exp: "Tables are built to answer particular queries." },
  { id: 'nsq-q42', topic: 'nsq-l09', q: "The partition key should match?", options: ["The sort order", "The equality filter", "A random value", "Nothing"], answer: 1, exp: "The partition key locates the data, so a query must supply it." },
  { id: 'nsq-q43', topic: 'nsq-l09', q: "Clustering columns give?", options: ["Order within a partition", "Node choice", "Security", "Compression only"], answer: 0, exp: "They sort rows inside a partition." },
  { id: 'nsq-q44', topic: 'nsq-l09', q: "The same data in two tables is?", options: ["Forbidden", "A bug", "Encrypted", "Normal here"], answer: 3, exp: "Duplicating data avoids joins across nodes." },
  { id: 'nsq-q45', topic: 'nsq-l09', q: "ALLOW FILTERING often signals?", options: ["Good design", "Faster reads", "Replication", "A query the table was not made for"], answer: 3, exp: "It makes the database search far more than the result needs." },
];

export const flashcards = [
  { id: 'nsq-f33', topic: 'nsq-l09', front: "Query first?", back: "Table per query." },
  { id: 'nsq-f34', topic: 'nsq-l09', front: "Partition key?", back: "Which node." },
  { id: 'nsq-f35', topic: 'nsq-l09', front: "Clustering?", back: "Sorted within." },
  { id: 'nsq-f36', topic: 'nsq-l09', front: "Bucket?", back: "Limit size." },
];
