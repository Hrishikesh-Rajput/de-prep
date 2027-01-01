export const note = `
# Schedules and serializability

**In simple words:** When two transactions mix their steps, the result is fine only if it equals running them one after another.

## The ChaiKart example

Stock of pens is 40. Two checkouts each read it and subtract 1. If both read 40 first, both write 39, and one sale is lost.

## 1. Schedules

A **serial** schedule runs one transaction fully, then the next. A **serializable** schedule mixes steps but gives the same result as some serial one.

## 2. Conflicting operations

Two operations conflict if they are from different transactions, use the same item, and at least one writes.

## 3. Precedence graph

Draw an arrow T1 → T2 when a T1 operation conflicts with and comes before a T2 operation. **No cycle** means conflict serializable.

## 4. Transaction states

active, partially committed, committed, or failed then aborted.

## 5. ACID

| Property | Meaning |
|---|---|
| **Atomicity** | all steps happen or none do |
| **Consistency** | rules hold before and after |
| **Isolation** | transactions do not see each other's half work |
| **Durability** | committed changes survive a crash |

## 6. Read problems

| Problem | What happens |
|---|---|
| Dirty read | you read data not yet committed |
| Non-repeatable read | the same row changes between two reads |
| Phantom | new rows appear when you repeat a query |

## 7. Isolation levels in the SQL standard

| Level | Dirty | Non-repeatable | Phantom |
|---|---|---|---|
| Read uncommitted | possible | possible | possible |
| Read committed | no | possible | possible |
| Repeatable read | no | no | possible |
| Serializable | no | no | no |

Real products can be stricter than the standard.

## 8. Safe to recover

- **Recoverable:** a reader commits only after the writer it read from commits.
- **Cascadeless:** only committed data is read, so one abort does not force others.
- **Strict:** no read or overwrite of an item until its writer finishes.

## 9. View serializability

A wider test than conflict serializability. It is costly to check, so systems rely on conflict rules.

## 10. Going deeper: Testing serializability by hand

List the conflicting pairs in order, draw one arrow for each, and look for a cycle. If there is none, any topological order of the graph is an equivalent serial schedule.

Serializability allows many different correct results, because either serial order is acceptable. If the business requires a particular order, such as payment before shipping, the application must enforce it.

## Common mistakes

- Thinking two reads conflict. They do not.
- Thinking serializable means transactions never overlap.

## Interview tip

Draw the graph for the lost update: it has a cycle.
`;

export const questions = [
  { id: 'dbms-q41', topic: 'dbms-l09', q: "Two ChaiKart checkouts read stock 40 and both write 39. This is?", options: ["A dirty read of a view", "A lost update", "A phantom key", "A deadlock"], answer: 1, exp: "Correct answer: A lost update." },
  { id: 'dbms-q42', topic: 'dbms-l09', q: "Which pair never conflicts?", options: ["Two reads", "Read then write", "Write then read", "Two writes"], answer: 0, exp: "Correct answer: Two reads." },
  { id: 'dbms-q43', topic: 'dbms-l09', q: "A precedence graph with a cycle means?", options: ["It is serial", "It is faster", "It has no writes", "The schedule is not conflict serializable"], answer: 3, exp: "Correct answer: The schedule is not conflict serializable." },
  { id: 'dbms-q44', topic: 'dbms-l09', q: "A serial schedule is one where?", options: ["Steps are fully mixed", "Nothing commits", "Transactions run one after another", "Only reads happen"], answer: 2, exp: "Correct answer: Transactions run one after another." },
  { id: 'dbms-q45', topic: 'dbms-l09', q: "Serializable means the result equals?", options: ["The largest value", "Some serial order of the transactions", "The first write only", "An empty table"], answer: 1, exp: "Correct answer: Some serial order of the transactions." },
];

export const flashcards = [
  { id: 'dbms-f33', topic: 'dbms-l09', front: "Serial vs serializable?", back: "One after another vs mixed but equivalent." },
  { id: 'dbms-f34', topic: 'dbms-l09', front: "Conflict?", back: "Different transactions, same item, at least one write." },
  { id: 'dbms-f35', topic: 'dbms-l09', front: "Cycle test?", back: "Acyclic precedence graph means conflict serializable." },
  { id: 'dbms-f36', topic: 'dbms-l09', front: "Lost update?", back: "One write silently overwrites another, like two pen sales." },
];
