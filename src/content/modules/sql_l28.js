export const note = `
# Scalability and distributed design

**In simple words:** One cashier cannot serve a stadium. Either hire a faster cashier, or **open more counters**.

## The ChaiKart example

On sale day one server cannot take ChaiKart's traffic. A read copy takes the reads, and sharding by customer splits Asha's, Ravi's and Meera's rows across servers.

## 1. Up and out

| | Scale up | Scale out |
|---|---|---|
| How | bigger server | more servers |
| Limit | largest machine | complexity |

{{diagram:scale-compare}}

## 2. Replicas, caches and queues

**In simple words:** Copies answer questions, a notepad remembers common answers, and a waiting line absorbs the rush.

{{diagram:scale-route}}

With **cache-aside**, the app reads the cache, and on a miss reads the database and stores the answer. Decide when cached values expire.

## 3. Sharding

**Technically:** splitting rows across separate databases by a **shard key**. Partitioning (Lesson 18) splits within one database.

{{diagram:scale-shard}}

A good key spreads traffic evenly and appears in most queries.

## 4. CAP in simple words

When the network between copies breaks, a system must choose: answer with possibly stale data (**availability**) or refuse until it is sure (**consistency**).

## 5. Transactions across services

Two-phase commit locks and waits. A **saga** runs local steps with compensating steps to undo them. Make each step idempotent.

## 6. Going deeper: Choosing a shard key

A good shard key spreads both data and traffic evenly and appears in most queries. Customer id often works; order date sends all new writes to one shard.

Cross-shard joins and transactions become the application's problem, and changing the key later means moving data. Try indexes, caching, read replicas and a bigger machine first.

## Common mistakes

- Sharding before tuning and indexing.
- A shard key with hot spots.
- Reading your own write from a lagging replica.
- A cache that never expires.

## Interview tip

Scale in order: tune, scale up, cache, replicas, then shard.

## Recap in simple words

1. **Up** is simple, **out** goes further.
2. **Replicas** for reads.
3. **Cache** hot data.
4. **Shard** by a good key.
5. Partitions force a **consistency or availability** choice.

## Why: where this is used in production

| Where | How |
|---|---|
| **E-commerce sales** | Caches and queues absorb spikes. |
| **SaaS** | Shard by tenant. |
| **Global apps** | Replicas near users. |

**Real scenario:** ChaiKart sharded orders by date, so every new order hit one shard. Changing the key to customer id spread the writes.
`;

export const questions = [
  { id: 'sql-q136', topic: 'sql-l28', q: 'What do ChaiKart\'s read replicas mainly scale?', options: ['Writes', 'Reads', 'Schema changes', 'Storage deletion'], answer: 1, exp: 'All writes still go to the primary.' },
  { id: 'sql-q137', topic: 'sql-l28', q: 'ChaiKart shards by customer. What is sharding?', options: ['Copying backups', 'Adding one index', 'Compressing pages', 'Splitting rows across separate databases'], answer: 3, exp: 'Each shard holds part of the data.' },
  { id: 'sql-q138', topic: 'sql-l28', q: 'ChaiKart picks a poor shard key. What does it cause?', options: ['Fewer queries', 'Automatic backups', 'A hot shard', 'Perfect balance'], answer: 2, exp: 'Most traffic lands on one server.' },
  { id: 'sql-q139', topic: 'sql-l28', q: 'During a network partition between ChaiKart\'s servers, CAP says you trade between what?', options: ['Consistency and availability', 'Cost and colour', 'Rows and columns', 'Reads and indexes'], answer: 0, exp: 'You cannot guarantee both while nodes cannot talk.' },
  { id: 'sql-q140', topic: 'sql-l28', q: 'ChaiKart\'s payment succeeded but stock failed. What does a saga use to undo the completed step?', options: ['A rollback of all databases at once', 'A dirty read', 'A view', 'A compensating action'], answer: 3, exp: 'Each local transaction has a matching undo step.' },
];

export const flashcards = [
  { id: 'sql-f109', topic: 'sql-l28', front: 'Scale up vs out?', back: 'Bigger server vs more servers. (ChaiKart: sale-day traffic.)' },
  { id: 'sql-f110', topic: 'sql-l28', front: 'Sharding vs partitioning?', back: 'Across databases vs within one table in one database. (ChaiKart: sale-day traffic.)' },
  { id: 'sql-f111', topic: 'sql-l28', front: 'Cache-aside?', back: 'Read cache, on miss read database and fill the cache. (ChaiKart: sale-day traffic.)' },
  { id: 'sql-f112', topic: 'sql-l28', front: 'What is replication lag?', back: 'The delay before a replica shows a write. (ChaiKart: sale-day traffic.)' },
];
