export const note = `
# Splitting data across machines

**In simple words:** Each machine holds part of the data; a rule says which.

## The ChaiKart example

Customers no longer fit on one server.

## 1. Ways to split

| Method | Rule | Risk |
|---|---|---|
| range | key ranges | hot ranges |
| hash | hash of key | ranges scatter |
| directory | lookup table | the table must be available |

## 2. The modulo problem

With hash mod N, adding a server moves most keys.

## 3. Consistent hashing

Servers and keys sit on a ring; a key belongs to the next server clockwise. Adding a server moves only a share. **Virtual nodes** spread load evenly.

## 4. Rebalancing

Moving data costs network and time; do it before you are full.

## 5. Cross shard work

Queries touching all shards, and transactions across them, are expensive.

## In more depth

**Choosing the shard key** is the main decision. It should have many values, spread traffic evenly and appear in most queries. Customer id often works for a shop.

**Hot keys** remain even with good hashing: one famous product is one key. Cache it, or split it into several.

**Resharding live** usually means writing to both layouts, copying old data, checking, then switching reads.

## Common mistakes

- Sharding by a low variety column.
- Sharding before it is needed.

## Interview tip

Show why modulo is painful.
`;

export const questions = [
  { id: 'nsq-q51', topic: 'nsq-l11', q: "With hash mod N, adding a server?", options: ["Moves nothing", "Moves one key", "Moves most keys", "Deletes data"], answer: 2, exp: "Correct answer: Moves most keys." },
  { id: 'nsq-q52', topic: 'nsq-l11', q: "Consistent hashing moves?", options: ["All keys", "Only a share of keys", "No keys ever", "Only names"], answer: 1, exp: "Correct answer: Only a share of keys." },
  { id: 'nsq-q53', topic: 'nsq-l11', q: "Virtual nodes help?", options: ["Encryption", "Even load", "Joins", "Backups"], answer: 1, exp: "Correct answer: Even load." },
  { id: 'nsq-q54', topic: 'nsq-l11', q: "Range sharding risks?", options: ["Hot ranges", "No range queries", "Random order", "No keys"], answer: 0, exp: "Correct answer: Hot ranges." },
  { id: 'nsq-q55', topic: 'nsq-l11', q: "Cross shard queries are?", options: ["Free", "Forbidden by math", "Faster", "Expensive"], answer: 3, exp: "Correct answer: Expensive." },
];

export const flashcards = [
  { id: 'nsq-f41', topic: 'nsq-l11', front: "Shard?", back: "A part of the data." },
  { id: 'nsq-f42', topic: 'nsq-l11', front: "Ring?", back: "Consistent hashing." },
  { id: 'nsq-f43', topic: 'nsq-l11', front: "Virtual node?", back: "Many points per server." },
  { id: 'nsq-f44', topic: 'nsq-l11', front: "Directory?", back: "Lookup of placement." },
];
