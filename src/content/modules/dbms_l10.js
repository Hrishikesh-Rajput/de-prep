export const note = `
# Concurrency control

**In simple words:** Rules that stop transactions from treading on each other.

## The ChaiKart example

Before changing pen stock, a checkout locks it. Another checkout waits.

## 1. Lock types

| Held \\ Wanted | Shared | Exclusive |
|---|---|---|
| **Shared** | yes | no |
| **Exclusive** | no | no |

## 2. Two-phase locking (2PL)

A transaction first only **acquires** locks (growing), then only **releases** them (shrinking). This guarantees conflict serializability. It does **not** prevent deadlock.

**Strict 2PL** keeps exclusive locks until commit, which avoids cascading rollbacks.

## 3. Other methods

| Method | Idea |
|---|---|
| Timestamp ordering | older goes first, late requests restart; no deadlock |
| Optimistic | work freely, check at commit |
| MVCC | keep row versions so readers do not block writers |

## 4. Deadlock handling

Detect with a wait-for graph, or prevent with wait-die and wound-wait rules based on age.

## 5. Lock granularity

A lock can cover a row, a page or a whole table. Small locks allow more people to work at once but cost more to manage. **Intention locks** on the table warn that a transaction holds locks on rows inside it.

## 6. Lock upgrade

A transaction may turn a shared lock into an exclusive one. Two transactions that both try to upgrade the same item deadlock. SQL Server's **update lock** helps prevent this.

## 7. Wait-die and wound-wait

| Scheme | Older wants a lock held by younger | Younger wants a lock held by older |
|---|---|---|
| **Wait-die** | older waits | younger aborts |
| **Wound-wait** | older forces younger to abort | younger waits |

A restarted transaction keeps its first timestamp, so it grows older and cannot starve.

## 8. Timestamp ordering

Each item remembers the newest timestamps that read and wrote it. A request that arrives too late, such as reading a value a younger transaction already wrote, is rejected and the transaction restarts.

## 9. Starvation and livelock

**Starvation** means one transaction waits for ever while others pass it. Fair queues or age-based priority prevent it.

## 10. Going deeper: Multiversion concurrency in practice

With multiple versions, a reader sees a consistent snapshot while writers create newer versions, so reads and writes rarely block each other. Old versions must be cleaned up, and a very long transaction prevents that.

Snapshot isolation is not the same as serializable: two transactions can each read a consistent state and then make changes that together break a rule, called write skew.

## Common mistakes

- Saying 2PL prevents deadlocks.
- Confusing two-phase locking with two-phase commit.

## Interview tip

State the two phases, then what strict 2PL adds.
`;

export const questions = [
  { id: 'dbms-q46', topic: 'dbms-l10', q: "In 2PL, after ChaiKart's transaction releases a lock, what can it not do?", options: ["Read data it already holds", "Commit", "Acquire a new lock", "Release another lock"], answer: 2, exp: "Correct answer: Acquire a new lock." },
  { id: 'dbms-q47', topic: 'dbms-l10', q: "Two shared locks on the same row are?", options: ["Always a deadlock", "Compatible", "Never allowed", "Converted to DDL"], answer: 1, exp: "Correct answer: Compatible." },
  { id: 'dbms-q48', topic: 'dbms-l10', q: "Does basic 2PL prevent deadlock?", options: ["No", "Yes, always", "Only for reads of one row", "Only without writes"], answer: 0, exp: "Correct answer: No." },
  { id: 'dbms-q49', topic: 'dbms-l10', q: "Strict 2PL holds exclusive locks until?", options: ["The first read", "The shrinking phase starts", "The next query", "Commit or rollback"], answer: 3, exp: "Correct answer: Commit or rollback." },
  { id: 'dbms-q50', topic: 'dbms-l10', q: "Which method keeps old row versions for readers?", options: ["Wait-die", "Sorting", "MVCC", "Hashing"], answer: 2, exp: "Correct answer: MVCC." },
];

export const flashcards = [
  { id: 'dbms-f37', topic: 'dbms-l10', front: "2PL?", back: "Grow then shrink: no new lock after a release." },
  { id: 'dbms-f38', topic: 'dbms-l10', front: "Strict 2PL?", back: "Exclusive locks held to the end." },
  { id: 'dbms-f39', topic: 'dbms-l10', front: "Shared vs exclusive?", back: "Many readers vs one writer." },
  { id: 'dbms-f40', topic: 'dbms-l10', front: "Wait-for graph cycle?", back: "A deadlock." },
];
