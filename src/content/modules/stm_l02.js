export const note = `
# Offsets

**In simple words:** The offset is a bookmark. When you save it decides whether a crash loses or repeats messages.

## The ChaiKart example

A consumer reads orders and updates stock, then crashes.

## 1. Guarantees

| Guarantee | Commit offset | After a crash |
|---|---|---|
| at most once | before processing | may lose |
| at least once | after processing | may repeat |
| exactly once | offset and result committed together, or duplicates made harmless | counted once |

## 2. In practice

At-least-once with **idempotent processing** is common: use a unique id and ignore repeats. Kafka also offers idempotent producers and transactions for Kafka-to-Kafka flows. External systems still need their own care.

## 3. Going deeper: Poison messages

A message that always fails can block its partition if the consumer keeps retrying it. After a few attempts, write it with the error to a dead-letter topic and continue.

That breaks ordering for that key, so decide whether later events for the same order may proceed. Watch the dead-letter topic; it is a queue of unfinished work, not a bin.

## 4. In more depth: Where exactly-once applies

Kafka's transactions let a program read from one topic, write to another and commit its offsets as one unit. Readers set to see only committed data never see a half-finished result.

That guarantee ends at Kafka's border. Sending an email or calling a payment API is not part of the transaction, so such actions need their own protection, usually an idempotency key the other system remembers.

A common database pattern is to store the event id in the same transaction as the effect. A repeat then violates the unique key and is ignored.

The **outbox** pattern solves the producer side: the app writes the order and an outgoing event to the same database, and a separate process publishes the events. Neither can be lost without the other.

ChaiKart uses the event id to make stock updates safe.

## Common mistakes

- Relying on auto commit without understanding it.
- Saying exactly once is automatic.

## Interview tip

Place the commit before and after processing and describe each crash.
`;

export const questions = [
  { id: 'stm-q6', topic: 'stm-l02', q: "Commit before processing gives?", options: ["At most once", "At least once", "Exactly once always", "No offsets"], answer: 0, exp: "Correct answer: At most once." },
  { id: 'stm-q7', topic: 'stm-l02', q: "Commit after processing gives?", options: ["At most once", "No delivery", "Sorting", "At least once"], answer: 3, exp: "Correct answer: At least once." },
  { id: 'stm-q8', topic: 'stm-l02', q: "How to make repeats harmless?", options: ["Delete the topic", "Use more consumers", "Idempotent processing with a unique id", "Disable commits forever"], answer: 2, exp: "Correct answer: Idempotent processing with a unique id." },
  { id: 'stm-q9', topic: 'stm-l02', q: "An offset is?", options: ["A server name", "A key", "A message's position in a partition", "A topic count"], answer: 2, exp: "Correct answer: A message's position in a partition." },
  { id: 'stm-q10', topic: 'stm-l02', q: "Exactly once to an external database?", options: ["Is automatic", "Needs transactional or idempotent writes", "Is impossible to approximate", "Needs no keys"], answer: 1, exp: "Correct answer: Needs transactional or idempotent writes." },
];

export const flashcards = [
  { id: 'stm-f5', topic: 'stm-l02', front: "Offset?", back: "Position in a partition." },
  { id: 'stm-f6', topic: 'stm-l02', front: "At most once?", back: "Commit first." },
  { id: 'stm-f7', topic: 'stm-l02', front: "At least once?", back: "Process first." },
  { id: 'stm-f8', topic: 'stm-l02', front: "Idempotent?", back: "Repeat has no extra effect." },
];
