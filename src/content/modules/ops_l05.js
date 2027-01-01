export const note = `
# Data catalog

**In simple words:** A searchable list of your data: what it is, who owns it and how to get it.

## The ChaiKart example

A new analyst finds tables named sales, sales_new and sales_final.

## 1. What it holds

| Item | Example |
|---|---|
| description | one row per order line |
| owner | data team |
| schema and types | columns |
| classification | personal, internal |
| freshness | updated 01:20 |

## 2. Keeping it true

Collect technical metadata automatically; people add meaning. A stale catalog is worse than none.

Examples: Microsoft Purview, Unity Catalog, DataHub, OpenMetadata.

## 3. Going deeper: Making people use it

A catalog is used when it answers a question faster than asking a colleague. Put descriptions where engineers already work, such as model files, and publish them into the catalog automatically.

Mark certified and deprecated datasets clearly, and show usage, so that owners can find who to tell before removing a table.

## Common mistakes

- Filling it once and never again.
- Tables with no owner.

## Interview tip

Say what you would record for one table.
`;

export const questions = [
  { id: 'ops-q21', topic: 'ops-l05', q: "A catalog helps users?", options: ["Run faster CPUs", "Find and understand data", "Encrypt disks only", "Write Git commits"], answer: 1, exp: "Correct answer: Find and understand data." },
  { id: 'ops-q22', topic: 'ops-l05', q: "Which is business metadata?", options: ["The meaning of a column", "Bytes on disk", "Block size", "A thread id"], answer: 0, exp: "Correct answer: The meaning of a column." },
  { id: 'ops-q23', topic: 'ops-l05', q: "Why name an owner?", options: ["To bill the analyst", "To stop queries", "To rename files", "Someone answers questions and fixes issues"], answer: 3, exp: "Correct answer: Someone answers questions and fixes issues." },
  { id: 'ops-q24', topic: 'ops-l05', q: "Best way to keep schemas current?", options: ["Type once a year", "Guess", "Harvest automatically", "Use screenshots"], answer: 2, exp: "Correct answer: Harvest automatically." },
  { id: 'ops-q25', topic: 'ops-l05', q: "Which is a catalog tool?", options: ["Kafka", "pytest", "DataHub", "Docker"], answer: 2, exp: "Correct answer: DataHub." },
];

export const flashcards = [
  { id: 'ops-f17', topic: 'ops-l05', front: "Catalog?", back: "Inventory of data." },
  { id: 'ops-f18', topic: 'ops-l05', front: "Owner?", back: "Accountable person or team." },
  { id: 'ops-f19', topic: 'ops-l05', front: "Technical metadata?", back: "Schema, size, freshness." },
  { id: 'ops-f20', topic: 'ops-l05', front: "Business metadata?", back: "Meaning and use." },
];
