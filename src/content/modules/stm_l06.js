export const note = `
# Sending well

**In simple words:** Producers choose the partition, batch messages and decide how sure to be.

## The ChaiKart example

Checkout must not lose an order event.

## 1. Partition choice

With a key, a hash picks the partition. Without one, messages are spread across partitions.

## 2. Acknowledgements

| acks | Meaning |
|---|---|
| 0 | do not wait |
| 1 | leader stored it |
| all | in-sync replicas stored it |

## 3. Retries and idempotence

A retry after a lost reply can duplicate. The idempotent producer prevents duplicates from its own retries.

## 4. Batching

Waiting a few milliseconds gathers more messages per request, raising throughput. Compression helps more.

## 5. Errors

Handle send failures. A fire and forget call can drop data silently.

## In more depth

**Keys and skew.** One very busy key sends most traffic to one partition, which then limits the whole topic. Choose a key with many values that still keeps the order you need.

**Ordering with retries.** The idempotent producer also keeps order when it retries. Without it, a retried batch can land after a later one.

**Closing.** Flush before a program exits, or messages still waiting in the buffer are lost.

## Common mistakes

- acks=0 for money.
- Ignoring the delivery callback.

## Interview tip

Trade latency against safety aloud.
`;

export const questions = [
  { id: 'stm-q26', topic: 'stm-l06', q: "Safest acks setting?", options: ["0", "all", "none of them", "1 only"], answer: 1, exp: "All in-sync replicas must have the message before it counts as sent." },
  { id: 'stm-q27', topic: 'stm-l06', q: "Same key goes to?", options: ["The same partition", "Every partition", "A random one always", "No partition"], answer: 0, exp: "The key is hashed to choose the partition." },
  { id: 'stm-q28', topic: 'stm-l06', q: "Idempotent producer prevents?", options: ["All duplicates everywhere", "Slow networks", "Consumer lag", "Duplicates from its retries"], answer: 3, exp: "The broker drops repeats caused by the producer retrying." },
  { id: 'stm-q29', topic: 'stm-l06', q: "Batching improves?", options: ["Ordering across topics", "Schema safety", "Retention", "Throughput"], answer: 3, exp: "Fewer, larger requests carry more data per round trip." },
  { id: 'stm-q30', topic: 'stm-l06', q: "Ignoring send errors risks?", options: ["Extra safety", "Faster consumers", "Silent data loss", "More partitions"], answer: 2, exp: "A failed send is lost unless the code notices it." },
];

export const flashcards = [
  { id: 'stm-f21', topic: 'stm-l06', front: "acks=all?", back: "Wait for in-sync copies." },
  { id: 'stm-f22', topic: 'stm-l06', front: "Idempotence?", back: "No retry duplicates." },
  { id: 'stm-f23', topic: 'stm-l06', front: "linger?", back: "Wait to batch." },
  { id: 'stm-f24', topic: 'stm-l06', front: "Callback?", back: "Learn of failures." },
];
