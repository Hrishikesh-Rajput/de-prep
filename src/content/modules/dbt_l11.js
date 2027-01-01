export const note = `
# When the source changes shape

**In simple words:** Columns get added, renamed or retyped. Decide in advance what happens.

## The ChaiKart example

The app adds a coupon column and renames amount.

## 1. Kinds of change

| Change | Risk |
|---|---|
| new column | usually safe |
| removed column | downstream fails |
| renamed | looks like remove plus add |
| type change | load errors or silent NULLs |

## 2. Policies

Fail and alert, accept and record, or ignore. Choose per layer: permissive in raw, strict in published tables.

## 3. Detect

Compare incoming schema with the expected one before loading.

## 4. Evolve

Add columns as nullable. For breaking changes publish a new version and migrate consumers.

## 5. Prevent

Agree data contracts and test them in the producer's pipeline.

## In more depth

**Why silent changes hurt most.** A loud failure is fixed the same day. A column that quietly becomes NULL can feed reports for weeks. Tests on not null and on the share of empty values catch it.

**Expand then contract.** To rename safely, add the new column, fill both, move readers, and only then remove the old one.

**Who decides.** Agree who approves a breaking change and how much notice consumers get. The technical part is usually the easy one.

## Common mistakes

- SELECT * into a published table.
- Silently turning unreadable values into NULL.

## Interview tip

Say your policy for raw and for reports.
`;

export const questions = [
  { id: 'dbt-q51', topic: 'dbt-l11', q: "Which change usually breaks consumers?", options: ["Adding a nullable column", "Adding a comment", "Removing a column", "Sorting rows"], answer: 2, exp: "Consumers that select the missing column fail." },
  { id: 'dbt-q52', topic: 'dbt-l11', q: "A rename looks like?", options: ["Nothing", "A removal plus an addition", "A type change", "An index"], answer: 1, exp: "The old name disappears and a new one appears, with nothing linking them." },
  { id: 'dbt-q53', topic: 'dbt-l11', q: "Raw layer should be?", options: ["Strict to the point of losing data", "Permissive but recording", "Empty", "Encrypted only"], answer: 1, exp: "Raw keeps what arrived so nothing is lost while you decide how to handle it." },
  { id: 'dbt-q54', topic: 'dbt-l11', q: "Silent NULLs on bad types are?", options: ["Dangerous", "Helpful", "Required", "Free"], answer: 0, exp: "Nothing fails, so wrong reports can go unnoticed for weeks." },
  { id: 'dbt-q55', topic: 'dbt-l11', q: "Best prevention?", options: ["More disks", "Fewer tests", "Later alerts", "Data contracts with the producer"], answer: 3, exp: "A contract tells the producer what they must not change without notice." },
];

export const flashcards = [
  { id: 'dbt-f41', topic: 'dbt-l11', front: "Drift?", back: "Source shape changes." },
  { id: 'dbt-f42', topic: 'dbt-l11', front: "Additive?", back: "Usually safe." },
  { id: 'dbt-f43', topic: 'dbt-l11', front: "Breaking?", back: "Remove, rename, retype." },
  { id: 'dbt-f44', topic: 'dbt-l11', front: "Policy?", back: "Fail, accept or ignore." },
];
