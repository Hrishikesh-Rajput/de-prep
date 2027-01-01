export const note = `
# Lineage

**In simple words:** A map of where data came from and what depends on it.

## The ChaiKart example

The app team wants to rename amount in orders.

## 1. Two directions

| Direction | Answers |
|---|---|
| upstream | why is this number wrong? |
| downstream | what breaks if I change this? |

## 2. Levels

Table level shows which tables feed which. Column level follows each field.

## 3. How it is captured

From SQL and job metadata automatically, for example dbt's graph, catalog tools, or the OpenLineage standard. Manual diagrams go stale.

## 4. Going deeper: Lineage for deletion and audit

Lineage shows every place personal data flows, which is needed to answer a deletion request completely. It also shows an auditor how a reported figure was produced.

Record the code version and run id with each output. Then lineage answers not only which tables were used, but which logic and which run produced a particular number.

## Common mistakes

- Changing a source without checking consumers.
- Forgetting dashboards and exports at the end of the chain.

## Interview tip

Use lineage to describe a root cause search.
`;

export const questions = [
  { id: 'ops-q26', topic: 'ops-l06', q: "Downstream lineage answers?", options: ["Where it came from", "What depends on this", "Who wrote Python", "Disk size"], answer: 1, exp: "Correct answer: What depends on this." },
  { id: 'ops-q27', topic: 'ops-l06', q: "A wrong number is traced using?", options: ["Upstream lineage", "Random guessing", "Compression", "A new index"], answer: 0, exp: "Correct answer: Upstream lineage." },
  { id: 'ops-q28', topic: 'ops-l06', q: "Column lineage shows?", options: ["Only server names", "Only users", "File colours", "How individual fields flow"], answer: 3, exp: "Correct answer: How individual fields flow." },
  { id: 'ops-q29', topic: 'ops-l06', q: "Why automate capture?", options: ["Humans cannot draw", "It deletes tables", "It is required by SQL", "Manual diagrams go stale"], answer: 3, exp: "Correct answer: Manual diagrams go stale." },
  { id: 'ops-q30', topic: 'ops-l06', q: "Before renaming a column you should?", options: ["Just rename", "Drop the table", "Check what consumes it", "Delete the dashboard"], answer: 2, exp: "Correct answer: Check what consumes it." },
];

export const flashcards = [
  { id: 'ops-f21', topic: 'ops-l06', front: "Lineage?", back: "Data's path." },
  { id: 'ops-f22', topic: 'ops-l06', front: "Upstream?", back: "Sources." },
  { id: 'ops-f23', topic: 'ops-l06', front: "Downstream?", back: "Consumers." },
  { id: 'ops-f24', topic: 'ops-l06', front: "Impact analysis?", back: "What a change breaks." },
];
