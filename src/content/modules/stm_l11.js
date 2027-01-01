export const note = `
# Remembering across events

**In simple words:** Counts and joins need memory, and that memory must survive failure.

## The ChaiKart example

Sales per city since midnight.

## 1. State

Values kept by key, held in memory or an embedded store on the worker.

## 2. Checkpoint

A periodic saved copy of state together with the input positions. After failure, restore both and continue.

## 3. Why together

State without position would count some events twice or miss them.

## 4. Size

Limit with windows and expiry. Large state slows checkpoints and recovery.

## 5. Exactly once results

Replayable input, checkpoints and an idempotent or transactional output together give one effect per event.

## 6. Upgrades

Changing the query or types may make old state unreadable. Plan a replay.

## In more depth

**Keyed state** belongs to one key, and all events for that key reach the same worker. That is why a shuffle by key comes before counting.

**Checkpoint interval.** Frequent checkpoints shorten replay after a failure but add overhead. Rare ones do the reverse.

**Outside effects.** State can be restored, but an email already sent cannot be unsent. Use an idempotency key for such actions.

## Common mistakes

- Unbounded state.
- Checkpoints on a local disk that disappears.

## Interview tip

Explain what is restored after a crash.
`;

export const questions = [
  { id: 'stm-q51', topic: 'stm-l11', q: "A checkpoint saves?", options: ["Only code", "Only logs", "State and input positions", "The dashboard"], answer: 2, exp: "Restoring both together continues from a consistent point." },
  { id: 'stm-q52', topic: 'stm-l11', q: "Why save both together?", options: ["To use more disk", "To avoid double counting or loss", "To speed brokers", "To remove keys"], answer: 1, exp: "Otherwise the state and the replayed input disagree." },
  { id: 'stm-q53', topic: 'stm-l11', q: "How to limit state?", options: ["More topics", "Windows and expiry", "Longer keys", "Never clearing"], answer: 1, exp: "Old keys are forgotten, so memory stays bounded." },
  { id: 'stm-q54', topic: 'stm-l11', q: "Checkpoints should be stored?", options: ["In durable shared storage", "On a temporary disk", "In the browser", "In the message key"], answer: 0, exp: "A checkpoint must outlive the machine that wrote it." },
  { id: 'stm-q55', topic: 'stm-l11', q: "Changing the query may?", options: ["Never matter", "Improve state always", "Delete topics", "Make old state unusable"], answer: 3, exp: "Saved state is laid out for the old operators and types." },
];

export const flashcards = [
  { id: 'stm-f41', topic: 'stm-l11', front: "State?", back: "Memory by key." },
  { id: 'stm-f42', topic: 'stm-l11', front: "Checkpoint?", back: "State plus offsets." },
  { id: 'stm-f43', topic: 'stm-l11', front: "Expiry?", back: "Forget old keys." },
  { id: 'stm-f44', topic: 'stm-l11', front: "Replay?", back: "Reprocess input." },
];
