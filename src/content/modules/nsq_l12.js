export const note = `
# Agreeing across copies

**In simple words:** Copies must agree on what happened, even when some fail.

## The ChaiKart example

Three database copies; one loses contact.

## 1. Replication styles

| Style | Writes go to |
|---|---|
| single leader | one node |
| multi leader | several, conflicts possible |
| leaderless | any, using quorums |

## 2. Lag

Asynchronous followers can serve old data.

## 3. Consensus

Algorithms such as **Raft** elect a leader and accept a write once a majority has it.

## 4. Majority

With 3 nodes, 1 may fail; with 5, 2 may fail. An even number adds little.

## 5. Split brain

Two leaders at once would corrupt data. Majorities prevent it, since two majorities cannot both exist without overlap.

## In more depth

**Quorum arithmetic.** With N copies, writing to W and reading from R overlap when W plus R is greater than N. With N = 3, W = 2 and R = 2 overlap.

**Failure or slowness** cannot be told apart from outside, so systems use timeouts and may elect a new leader while the old one still runs. Term numbers let others reject the old one.

**CAP** applies here: during a partition, choose to refuse or to risk stale answers.

## Common mistakes

- Reading your own write from a lagging copy.
- Two node clusters expecting failover.

## Interview tip

Explain why five nodes tolerate two failures.
`;

export const questions = [
  { id: 'nsq-q56', topic: 'nsq-l12', q: "With 5 nodes how many may fail and keep a majority?", options: ["3", "4", "2", "1"], answer: 2, exp: "Three of five still form a majority." },
  { id: 'nsq-q57', topic: 'nsq-l12', q: "Raft accepts a write when?", options: ["One node has it", "All clients agree", "A majority has it", "A day passes"], answer: 2, exp: "A majority makes sure the write survives a leader change." },
  { id: 'nsq-q58', topic: 'nsq-l12', q: "Multi leader risks?", options: ["No writes", "Write conflicts", "No reads", "Single point only"], answer: 1, exp: "Two leaders may change the same record differently." },
  { id: 'nsq-q59', topic: 'nsq-l12', q: "Split brain means?", options: ["Two leaders at once", "A small cache", "A fast disk", "No replicas"], answer: 0, exp: "Both sides accept writes and the histories diverge." },
  { id: 'nsq-q60', topic: 'nsq-l12', q: "A 2 node cluster after losing one?", options: ["Is fine", "Has two majorities", "Doubles speed", "Has no majority"], answer: 3, exp: "One of two is not more than half." },
];

export const flashcards = [
  { id: 'nsq-f45', topic: 'nsq-l12', front: "Leader?", back: "Orders writes." },
  { id: 'nsq-f46', topic: 'nsq-l12', front: "Quorum?", back: "Majority." },
  { id: 'nsq-f47', topic: 'nsq-l12', front: "Raft?", back: "Consensus algorithm." },
  { id: 'nsq-f48', topic: 'nsq-l12', front: "Lag?", back: "Followers behind." },
];
