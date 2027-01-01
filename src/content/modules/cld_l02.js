export const note = `
# Data Lake Storage

**In simple words:** Cheap, very large storage for files, organised in folders.

## The ChaiKart example

Raw order files, cleaned tables and report tables need a home.

## 1. Layout

~~~text
account -> container -> folder -> file
abfss://sales@chaikart.dfs.core.windows.net/raw/2027/01/01/orders.json
~~~

ADLS Gen2 is Blob Storage with a **hierarchical namespace**, giving real folders and efficient renames.

## 2. Access tiers

| Tier | Storage price | Access price | For |
|---|---|---|---|
| hot | higher | lower | daily use |
| cool, cold | lower | higher | occasional |
| archive | lowest | highest, must rehydrate | long-term |

Lifecycle rules move old files automatically.

## 3. Safety

Copies can be kept in one data centre, across zones or across regions.

## 4. Going deeper: Events and throughput

Storage can raise an event when a file arrives, which starts processing without polling. Handle repeated events safely, because delivery can happen more than once.

Millions of tiny files cost more in operations and slow listing. Network rules, such as private endpoints, limit which networks can reach the account, in addition to identity permissions.

## 5. In more depth: Object storage behaves differently

Object storage is not a normal disk. Files are written and replaced as whole objects, and you cannot change a few bytes in the middle. Table formats exist partly to add safe changes on top.

Cost has several parts: gigabytes stored, number of operations, data retrieved from cool tiers and data leaving the region. Millions of tiny files make operations expensive even when total size is small.

Cool and cold tiers have minimum storage periods, so moving short-lived files there can cost more than leaving them hot.

Protect against mistakes with soft delete or versioning, which keep removed objects for a period. Replication alone does not help, since a deletion is replicated too.

ChaiKart deletes temporary job files after a day instead of tiering them.

## Common mistakes

- Putting frequently read files in archive.
- Giving public access to a container.

## Interview tip

Describe a folder layout by layer and date.
`;

export const questions = [
  { id: 'cld-q6', topic: 'cld-l02', q: "ADLS Gen2 adds what to Blob Storage?", options: ["A hierarchical namespace", "A SQL engine", "A scheduler", "Graph queries"], answer: 0, exp: "Correct answer: A hierarchical namespace." },
  { id: 'cld-q7', topic: 'cld-l02', q: "Which tier must be rehydrated before reading?", options: ["Hot", "Cool", "None", "Archive"], answer: 3, exp: "Correct answer: Archive." },
  { id: 'cld-q8', topic: 'cld-l02', q: "Rarely read old files belong in?", options: ["Hot only", "RAM", "A cooler tier", "The driver"], answer: 2, exp: "Correct answer: A cooler tier." },
  { id: 'cld-q9', topic: 'cld-l02', q: "What moves old files automatically?", options: ["A join", "A trigger in Excel", "Lifecycle rules", "Vacuum of SQL Server"], answer: 2, exp: "Correct answer: Lifecycle rules." },
  { id: 'cld-q10', topic: 'cld-l02', q: "Typical date-based layout helps?", options: ["Making files bigger", "Reading only the needed days", "Removing permissions", "Avoiding costs entirely"], answer: 1, exp: "Correct answer: Reading only the needed days." },
];

export const flashcards = [
  { id: 'cld-f5', topic: 'cld-l02', front: "Container?", back: "Top grouping in an account." },
  { id: 'cld-f6', topic: 'cld-l02', front: "Hot?", back: "Frequent access." },
  { id: 'cld-f7', topic: 'cld-l02', front: "Archive?", back: "Cheapest, slow to read." },
  { id: 'cld-f8', topic: 'cld-l02', front: "Lifecycle rule?", back: "Automatic tiering." },
];
