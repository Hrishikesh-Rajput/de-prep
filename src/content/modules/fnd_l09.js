export const note = `
# Data ingestion

**In simple words:** Ingestion is how data gets in. You can take everything each time, or only what changed.

## The ChaiKart example

The supplier sends a CSV file. The delivery partner offers an API. The app database gives changes through change data capture (CDC).

## 1. Source types

| Source | How you read it | Watch out for |
|---|---|---|
| Files | pick them up from a folder | late or half-written files |
| API | HTTP requests, page by page | rate limits, errors |
| Database | queries or CDC | load on the source |
| Events | subscribe to a queue | duplicates and order |

## 2. Full and incremental

| | Full load | Incremental load |
|---|---|---|
| Takes | everything | new or changed rows |
| Simple | yes | needs a marker |
| Cost on big tables | high | low |

A **watermark** remembers how far you got.

## 3. Change data capture

CDC reads the database log, so it also sees deletes, which a "modified date" query misses.

## 4. Calling an API politely

Read page by page, respect the rate limit, retry with a growing delay, and save where you stopped.

## 5. Going deeper: Landing safely

Treat ingestion as copying, not cleaning. Save what arrived, with the source name, load time and batch id. Then a bug in later steps never requires asking the source again.

Sources disagree about deletes. An extract by "updated since yesterday" never sees a deleted row. Change data capture reads the database's log and reports inserts, updates and deletes, at the price of more setup and permissions.

## Common mistakes

- Reloading huge tables in full every hour.
- Moving the watermark before the load has succeeded.
- Ignoring HTTP error codes.

## Interview tip

Mention how you handle reruns, late data and deletes.
`;

export const questions = [
  { id: 'fnd-q41', topic: 'fnd-l09', q: "ChaiKart copies only orders changed since last night. What is this?", options: ["Full load", "Incremental load", "Backup", "Sharding"], answer: 1, exp: "Correct answer: Incremental load." },
  { id: 'fnd-q42', topic: 'fnd-l09', q: "Which method can also capture deleted orders?", options: ["Change data capture from the log", "Filtering on a modified date", "Counting rows", "Reading the dashboard"], answer: 0, exp: "Correct answer: Change data capture from the log." },
  { id: 'fnd-q43', topic: 'fnd-l09', q: "An API returns 1,000 orders in pages of 100. How many pages?", options: ["1", "100", "1,000", "10"], answer: 3, exp: "Correct answer: 10." },
  { id: 'fnd-q44', topic: 'fnd-l09', q: "An API answers \"too many requests\". What should the job do?", options: ["Call faster", "Delete the data", "Wait and retry with a growing delay", "Ignore and mark success"], answer: 2, exp: "Correct answer: Wait and retry with a growing delay." },
  { id: 'fnd-q45', topic: 'fnd-l09', q: "When should the watermark move forward?", options: ["Before extracting", "After the load succeeds", "Every second", "Never"], answer: 1, exp: "Correct answer: After the load succeeds." },
];

export const flashcards = [
  { id: 'fnd-f33', topic: 'fnd-l09', front: "Full vs incremental?", back: "Full takes everything. Incremental takes what changed." },
  { id: 'fnd-f34', topic: 'fnd-l09', front: "What is CDC?", back: "Reading inserts, updates and deletes from the database log." },
  { id: 'fnd-f35', topic: 'fnd-l09', front: "Polite API use?", back: "Page, respect limits, retry with backoff." },
  { id: 'fnd-f36', topic: 'fnd-l09', front: "Watermark?", back: "The marker of how far the last load reached." },
];
