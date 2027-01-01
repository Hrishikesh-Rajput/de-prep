export const note = `
# Consumer groups

**In simple words:** Consumers in one group share the partitions; each partition has one reader in the group.

## The ChaiKart example

The stock service runs three copies. The email service also reads the same orders.

## 1. Rules

- Within a group, a partition goes to only one consumer.
- Different groups each get every message.
- More consumers than partitions leaves some idle (for classic consumer groups).

## 2. Rebalancing

When a consumer joins or leaves, partitions are reassigned. Processing may pause and some messages may be read again.

## 3. Lag

**Lag** is how far the consumer is behind the newest offset. It is the main health number.

## 4. Going deeper: Slow processing and heartbeats

A consumer that takes too long between polls is considered dead, its partitions move, and another consumer repeats the work. This can loop endlessly.

Reduce the records taken per poll, process faster or raise the allowed interval. Cooperative rebalancing moves only the partitions that must move, so others keep processing during a change.

## 5. In more depth: Committing and scaling

Offsets are stored by Kafka for each group and partition. A new group has none, and a setting decides whether it starts from the oldest retained message or only new ones. Choosing wrongly either replays history or skips it.

Automatic commit saves offsets on a timer, which may mark messages as done before your processing finished. Commit manually when loss matters.

To scale, first check whether consumers are limited by processing or by partition count. Adding consumers helps only up to the number of partitions in a classic group.

A stateful consumer, holding totals in memory, must rebuild that state when partitions move, which is why stream processing frameworks checkpoint it.

ChaiKart watches lag for the stock group and alerts when it keeps rising for five minutes.

## Common mistakes

- Adding consumers beyond the partition count to go faster.
- Two services sharing one group name by accident.

## Interview tip

Explain scaling limit and lag.
`;

export const questions = [
  { id: 'stm-q11', topic: 'stm-l03', q: "Two groups reading one topic?", options: ["Each gets every message", "They split the messages", "Only one may read", "Messages are deleted"], answer: 0, exp: "Correct answer: Each gets every message." },
  { id: 'stm-q12', topic: 'stm-l03', q: "3 partitions, 5 consumers in a group?", options: ["All share every partition", "The topic grows", "Errors delete data", "2 sit idle"], answer: 3, exp: "Correct answer: 2 sit idle." },
  { id: 'stm-q13', topic: 'stm-l03', q: "Consumer lag means?", options: ["Network speed of the producer", "Number of brokers", "Message size", "How far behind the consumer is"], answer: 3, exp: "Correct answer: How far behind the consumer is." },
  { id: 'stm-q14', topic: 'stm-l03', q: "A rebalance happens when?", options: ["A key is long", "A day ends", "Group membership changes", "Data is read"], answer: 2, exp: "Correct answer: Group membership changes." },
  { id: 'stm-q15', topic: 'stm-l03', q: "Maximum useful consumers in a group?", options: ["Unlimited", "The number of partitions", "One", "The number of keys"], answer: 1, exp: "Correct answer: The number of partitions." },
];

export const flashcards = [
  { id: 'stm-f9', topic: 'stm-l03', front: "Group?", back: "Shares partitions." },
  { id: 'stm-f10', topic: 'stm-l03', front: "Rebalance?", back: "Reassignment." },
  { id: 'stm-f11', topic: 'stm-l03', front: "Lag?", back: "Backlog." },
  { id: 'stm-f12', topic: 'stm-l03', front: "Scale limit?", back: "Partition count." },
];
