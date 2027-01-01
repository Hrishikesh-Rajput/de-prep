export const note = `
# Distributed systems basics

**In simple words:** When one machine is not enough, many machines share the work. That adds speed and new ways to fail.

## The ChaiKart example

On sale day ChaiKart splits orders across servers by customer. It also keeps copies, so one broken server does not lose Asha's orders.

## 1. Scaling

| | Meaning | Limit |
|---|---|---|
| **Vertical** | a bigger machine | there is a largest size |
| **Horizontal** | more machines | more coordination |

## 2. Partitioning and replication

| Idea | Does | Gives |
|---|---|---|
| **Partitioning (sharding)** | splits rows across machines | capacity and parallel work |
| **Replication** | copies the same rows | safety and more reads |

## 3. Failure is normal

Messages get lost, machines restart. So work is retried, and operations should be safe to repeat.

## 4. CAP in one line

During a network split, a system must choose between staying consistent and staying available.

## 5. Skew

If one customer has far more rows than the rest, one machine does most of the work while others wait.

## 6. Going deeper: Moving data is the expensive part

Reading from memory is far faster than reading from disk, and sending data across a network is slower still. Distributed engines therefore try to run the computation where the data already is.

When rows must be regrouped by a new key, they are **shuffled** between machines. Reducing data before that step, by filtering and choosing columns early, usually helps more than adding machines.

## Common mistakes

- Treating replicas as backups. A delete is copied too.
- Partitioning on a key that sends everything to one machine.

## Interview tip

Separate partitioning from replication with one sentence each.
`;

export const questions = [
  { id: 'fnd-q46', topic: 'fnd-l10', q: "ChaiKart puts different customers' orders on different servers. What is this?", options: ["Replication", "Normalization", "Partitioning", "Encryption"], answer: 2, exp: "Correct answer: Partitioning." },
  { id: 'fnd-q47', topic: 'fnd-l10', q: "ChaiKart keeps the same orders on two servers. What is this?", options: ["Partitioning", "Replication", "Indexing", "Pivoting"], answer: 1, exp: "Correct answer: Replication." },
  { id: 'fnd-q48', topic: 'fnd-l10', q: "Buying one much bigger server is which scaling?", options: ["Vertical", "Horizontal", "Diagonal", "Streaming"], answer: 0, exp: "Correct answer: Vertical." },
  { id: 'fnd-q49', topic: 'fnd-l10', q: "One customer has most of the rows, so one machine is overloaded. This is?", options: ["Schema drift", "Deadlock", "Caching", "Data skew"], answer: 3, exp: "Correct answer: Data skew." },
  { id: 'fnd-q50', topic: 'fnd-l10', q: "Why is a replica not a backup?", options: ["It cannot be read", "It is always older by a year", "A wrong delete is copied to it too", "It holds no rows"], answer: 2, exp: "Correct answer: A wrong delete is copied to it too." },
];

export const flashcards = [
  { id: 'fnd-f37', topic: 'fnd-l10', front: "Vertical vs horizontal scaling?", back: "Bigger machine vs more machines." },
  { id: 'fnd-f38', topic: 'fnd-l10', front: "Partitioning vs replication?", back: "Split different rows vs copy the same rows." },
  { id: 'fnd-f39', topic: 'fnd-l10', front: "Data skew?", back: "One partition gets far more work than the others." },
  { id: 'fnd-f40', topic: 'fnd-l10', front: "CAP during a split?", back: "Choose consistency or availability." },
];
