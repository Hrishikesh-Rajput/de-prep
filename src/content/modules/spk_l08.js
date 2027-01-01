export const note = `
# Out of memory

**In simple words:** Find out whether the driver or an executor ran out, then reduce what it must hold.

## The ChaiKart example

The job died with an OutOfMemoryError after someone added one line.

## 1. Which side

| Driver OOM | Executor OOM |
|---|---|
| collect() or toPandas() on big data | partitions too large |
| broadcasting a large table | skewed keys |
| very large plans | exploding joins, large caches |

## 2. Fixes

- Write results instead of collecting them.
- Use more, smaller partitions.
- Fix skew and check the join keys for duplicates.
- Only then raise executor memory, or memory overhead for Python work.

## 3. Going deeper: Anatomy of executor memory

An executor's heap is shared between execution, such as shuffles and joins, and storage for cached data; each can borrow from the other. Python workers use memory outside that heap, covered by the overhead setting.

More cores per executor means more tasks sharing the same memory. Reducing cores per executor can be enough to stop failures without adding memory.

## Common mistakes

- Raising memory before finding the cause.
- Confusing spill, which is slow, with failure.

## Interview tip

Ask "driver or executor?" first.
`;

export const questions = [
  { id: 'spk-q36', topic: 'spk-l08', q: "toPandas() on a huge DataFrame risks?", options: ["Faster output", "Driver out of memory", "A smaller file", "No effect"], answer: 1, exp: "Correct answer: Driver out of memory." },
  { id: 'spk-q37', topic: 'spk-l08', q: "Too-large partitions cause?", options: ["A syntax error", "Executor out of memory", "Better speed", "Lower cost"], answer: 1, exp: "Correct answer: Executor out of memory." },
  { id: 'spk-q38', topic: 'spk-l08', q: "First question for an OOM?", options: ["Did the driver or an executor fail?", "What colour is the UI?", "Who wrote it?", "Is it Monday?"], answer: 0, exp: "Correct answer: Did the driver or an executor fail?." },
  { id: 'spk-q39', topic: 'spk-l08', q: "A join that multiplies rows is usually caused by?", options: ["Too few columns", "A cache", "Short names", "Duplicate keys"], answer: 3, exp: "Correct answer: Duplicate keys." },
  { id: 'spk-q40', topic: 'spk-l08', q: "Python worker memory is covered by?", options: ["Column names", "The broadcast hint", "Memory overhead settings", "The log level"], answer: 2, exp: "Correct answer: Memory overhead settings." },
];

export const flashcards = [
  { id: 'spk-f29', topic: 'spk-l08', front: "Driver OOM cause?", back: "collect, toPandas, big broadcast." },
  { id: 'spk-f30', topic: 'spk-l08', front: "Executor OOM cause?", back: "Big or skewed partitions." },
  { id: 'spk-f31', topic: 'spk-l08', front: "Spill?", back: "Slow, not fatal." },
  { id: 'spk-f32', topic: 'spk-l08', front: "Exploding join?", back: "Duplicate keys on both sides." },
];
