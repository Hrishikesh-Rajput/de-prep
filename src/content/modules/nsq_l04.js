export const note = `
# Wide-column

**In simple words:** Design the table for one query. Rows are spread by a partition key and sorted inside it.

## The ChaiKart example

Millions of delivery GPS pings, read as "today's pings for rider 7".

## 1. Keys

~~~sql
CREATE TABLE pings (
  rider int, day date, at timestamp, place text,
  PRIMARY KEY ((rider, day), at)
);
~~~

Cassandra syntax. (rider, day) is the **partition key**; at is the **clustering column**.

## 2. Why

Writes are very fast and scale by adding nodes. Reading one partition is fast.

## 3. Limits

No general joins. A query that does not give the partition key is expensive or refused. Another question often means another table holding the same data.

## 4. Going deeper: Writes, deletes and repair

Writes go to a log and an in-memory table, later flushed to immutable files that are merged in the background. A delete writes a marker called a tombstone, and many tombstones slow reads.

Consistency is chosen per request, such as one replica or a quorum. Regular repair brings replicas that missed writes back into agreement.

## 5. In more depth: Why writes are fast

A write is appended to a log and placed in memory; nothing on disk is searched or changed. Background merging later combines files and drops overwritten values.

A read may have to check memory and several files, helped by filters that say quickly which files cannot contain the key.

Replication is set per keyspace: each partition is stored on several nodes, and the cluster has no single leader, so it keeps accepting writes when a node fails.

Partition size is a design number. Estimate rows per key per time bucket before choosing the bucket: one rider sending a position every five seconds makes 17,280 rows a day.

ChaiKart buckets by rider and day, and expires positions after 30 days.

## Common mistakes

- Modeling it like a relational database.
- Partitions that grow without bound.

## Interview tip

Start from the query, then choose the key.
`;

export const questions = [
  { id: 'nsq-q16', topic: 'nsq-l04', q: "Which key decides the node?", options: ["Partition key", "Clustering column", "Foreign key", "Surrogate date"], answer: 0, exp: "Correct answer: Partition key." },
  { id: 'nsq-q17', topic: 'nsq-l04', q: "Rows within a partition are sorted by?", options: ["Clustering columns", "Insert colour", "Random order", "Node name"], answer: 0, exp: "Correct answer: Clustering columns." },
  { id: 'nsq-q18', topic: 'nsq-l04', q: "Designing starts from?", options: ["The ER diagram only", "File size", "User names", "The queries"], answer: 3, exp: "Correct answer: The queries." },
  { id: 'nsq-q19', topic: 'nsq-l04', q: "A second query pattern often means?", options: ["A join", "A view that is free", "Another table with the same data", "Nothing new ever"], answer: 2, exp: "Correct answer: Another table with the same data." },
  { id: 'nsq-q20', topic: 'nsq-l04', q: "Why add day to the partition key?", options: ["To encrypt data", "To stop partitions growing for ever", "To allow joins", "To remove sorting"], answer: 1, exp: "Correct answer: To stop partitions growing for ever." },
];

export const flashcards = [
  { id: 'nsq-f13', topic: 'nsq-l04', front: "Partition key?", back: "Placement." },
  { id: 'nsq-f14', topic: 'nsq-l04', front: "Clustering column?", back: "Order inside." },
  { id: 'nsq-f15', topic: 'nsq-l04', front: "Query-first?", back: "One table per access pattern." },
  { id: 'nsq-f16', topic: 'nsq-l04', front: "Strength?", back: "Heavy writes." },
];
