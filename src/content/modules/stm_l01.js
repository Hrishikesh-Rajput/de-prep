export const note = `
# Kafka

**In simple words:** A durable log of messages. Producers add to the end; consumers read at their own pace.

## The ChaiKart example

Every checkout publishes an order event to the topic orders.

## 1. The words

| Word | Meaning |
|---|---|
| topic | a named stream |
| partition | one ordered log inside a topic |
| producer, consumer | writer, reader |
| broker | a Kafka server |

## 2. Keys and order

Messages with the same key go to the same partition, so their order is kept. **Order is guaranteed only within a partition.**

## 3. Durability and retention

Partitions are replicated across brokers. Messages stay for the retention time or size, even after being read.

## 4. Going deeper: Choosing the partition count

Partitions set the limit of parallel consumers in a classic group and each one costs broker resources. Estimate peak events per second and what one consumer can process, then leave room to grow.

Adding partitions later changes which partition a key maps to, so ordering across that change is not preserved for keys.

## 5. In more depth: Producers and durability

A producer chooses how sure it wants to be. With acknowledgements set to none it does not wait; with one it waits for the leader copy; with all it waits for the in-sync copies. Safer settings cost a little latency.

Each partition has a **leader** that handles writes and reads by default, and followers that copy it. If the leader fails, an up-to-date follower takes over. Three copies with at least two required in sync is a common arrangement.

Producers can batch and compress messages, trading a few milliseconds for much higher throughput.

**Log compaction** is an alternative to time-based retention: keep at least the latest message for each key. It suits current state, such as each customer's latest address.

ChaiKart keeps order events for seven days and keeps a compacted topic of current stock per product.

## Common mistakes

- Expecting order across the whole topic.
- Treating Kafka as a queue that deletes on read.

## Interview tip

Choose a key and justify it: ordering and balance.
`;

export const questions = [
  { id: 'stm-q1', topic: 'stm-l01', q: "Where is order guaranteed?", options: ["Within a partition", "Across a whole topic", "Across all topics", "Nowhere"], answer: 0, exp: "Correct answer: Within a partition." },
  { id: 'stm-q2', topic: 'stm-l01', q: "Same key goes to?", options: ["A random partition each time", "Every partition", "The consumer only", "The same partition"], answer: 3, exp: "Correct answer: The same partition." },
  { id: 'stm-q3', topic: 'stm-l01', q: "After a message is read it is?", options: ["Deleted at once", "Moved to disk only", "Kept until retention expires", "Encrypted"], answer: 2, exp: "Correct answer: Kept until retention expires." },
  { id: 'stm-q4', topic: 'stm-l01', q: "A broker is?", options: ["A consumer script", "A Kafka server", "A message", "A key"], answer: 1, exp: "Correct answer: A Kafka server." },
  { id: 'stm-q5', topic: 'stm-l01', q: "Messages are added?", options: ["In the middle", "At the end of a partition", "Sorted by value", "Over old ones"], answer: 1, exp: "Correct answer: At the end of a partition." },
];

export const flashcards = [
  { id: 'stm-f1', topic: 'stm-l01', front: "Topic?", back: "Named stream." },
  { id: 'stm-f2', topic: 'stm-l01', front: "Partition?", back: "Ordered log." },
  { id: 'stm-f3', topic: 'stm-l01', front: "Key?", back: "Chooses the partition." },
  { id: 'stm-f4', topic: 'stm-l01', front: "Retention?", back: "How long data is kept." },
];
