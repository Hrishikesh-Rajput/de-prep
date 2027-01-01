export const note = `
# Moving data without writing it all

**In simple words:** Ready made connectors copy data from common sources.

## The ChaiKart example

Orders database, a payment service and a marketing tool.

## 1. Three examples

| Tool | Style |
|---|---|
| Azure Data Factory | pipelines with a copy activity, visual design |
| Airbyte | open source connectors, self hosted or cloud |
| Fivetran | managed connectors, priced by usage |

## 2. What they handle

Authentication, paging, incremental state, retries and often schema changes.

## 3. What you still own

Which tables, how often, who may see them, checking completeness and the cost.

## 4. Build or buy

Buy for common sources. Write your own for unusual ones or when price grows with volume.

## 5. Lock in

Know the format and where state lives before depending on a tool. Vendors also change: Fivetran and dbt Labs merged in June 2026.

## In more depth

**Incremental state.** Tools remember a cursor, such as the last updated time or log position, and ask only for newer data. If the source updates rows without moving that cursor, changes are missed.

**Full resync.** Every tool sometimes needs to reload a table. Know how long it takes and what it costs before it happens at night.

**Deletes.** Many API connectors cannot see deleted records. Check this for each source, and compare counts periodically.

## Common mistakes

- Syncing every table and column.
- No check that the sync was complete.

## Interview tip

Give one reason to build and one to buy.
`;

export const questions = [
  { id: 'dbt-q41', topic: 'dbt-l09', q: "Which is a managed connector service?", options: ["pytest", "Docker", "Fivetran", "Spark UI"], answer: 2, exp: "Fivetran runs and maintains the connectors for you." },
  { id: 'dbt-q42', topic: 'dbt-l09', q: "Ready connectors handle?", options: ["Business definitions", "Paging and incremental state", "Your privacy law advice", "Dashboard design"], answer: 1, exp: "Connectors deal with the mechanics of reading the source repeatedly." },
  { id: 'dbt-q43', topic: 'dbt-l09', q: "You still own?", options: ["Which data and checking it", "Nothing", "The vendor's servers", "The source's code"], answer: 0, exp: "A tool copies data but cannot know which data you need or whether it is complete." },
  { id: 'dbt-q44', topic: 'dbt-l09', q: "Write your own connector when?", options: ["Always", "Never", "The tool exists and is cheap", "The source is unusual"], answer: 3, exp: "Custom code is worth it when no connector fits." },
  { id: 'dbt-q45', topic: 'dbt-l09', q: "A risk of syncing everything?", options: ["Less data", "No storage", "Fewer tables", "Cost and exposed data"], answer: 3, exp: "You pay to move and store data you do not need, including sensitive columns." },
];

export const flashcards = [
  { id: 'dbt-f33', topic: 'dbt-l09', front: "ADF?", back: "Azure pipelines." },
  { id: 'dbt-f34', topic: 'dbt-l09', front: "Airbyte?", back: "Open source connectors." },
  { id: 'dbt-f35', topic: 'dbt-l09', front: "Fivetran?", back: "Managed connectors." },
  { id: 'dbt-f36', topic: 'dbt-l09', front: "Your job?", back: "Scope, checks, cost." },
];
