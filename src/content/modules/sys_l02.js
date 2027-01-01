export const note = `
# Batch design

**In simple words:** Move a day's data safely from the shop to a report every night.

## The ChaiKart example

Daily sales by city, ready by 02:00, three years of history.

## 1. The design

| Step | Choice |
|---|---|
| extract | changed rows since the last run |
| raw | store as received, by date |
| clean | deduplicate, validate, quarantine |
| model | star: fact_sales, customer, product, date |
| serve | dashboard on summary tables |

## 2. Failure answers

- Rerun: replace that date's partition.
- Late orders: reprocess the last few days.
- Source schema change: contract check.
- Backfill: run by date from raw.

## 3. Checks

Row counts against the source, unique order lines, totals reconciled.

## 4. Going deeper: Making the deadline

If the report is due at 02:00, work backwards: how long each step takes, when the source is closed and how much time remains for one retry.

Process only what changed, and keep steps small enough to restart from the failed one. Publish the new table in one switch, so readers never see a half-loaded day.

## 5. In more depth: Layers and their promises

Raw data promises completeness: everything received, unchanged. The cleaned layer promises one row per business event with correct types. The model promises agreed meanings. Each promise has a test.

Idempotency is decided per layer: raw files are named by source and date so a re-extract overwrites them; later layers replace the affected dates.

Plan growth: at ten times the volume, the extract may need reading the database's change log instead of querying it, and transformations may move from one machine to a distributed engine.

Security crosses every layer. Personal columns should be limited early, because every copy made afterwards carries the risk with it.

ChaiKart's design note lists the schedule, owner, checks and the command to rerun any date.

## Common mistakes

- Extracting by creation time and missing updates and deletes.
- No raw copy, so nothing can be rebuilt.

## Interview tip

Walk one order from checkout to chart.
`;

export const questions = [
  { id: 'sys-q6', topic: 'sys-l02', q: "Why keep raw data?", options: ["To rebuild after a bug", "It is faster to query", "It replaces the model", "It has no cost"], answer: 0, exp: "Correct answer: To rebuild after a bug." },
  { id: 'sys-q7', topic: 'sys-l02', q: "Safe rerun for a day?", options: ["Append again", "Skip it", "Delete all history", "Overwrite that date"], answer: 3, exp: "Correct answer: Overwrite that date." },
  { id: 'sys-q8', topic: 'sys-l02', q: "Extracting only by created_at misses?", options: ["New orders", "Everything", "Later updates", "Nothing"], answer: 2, exp: "Correct answer: Later updates." },
  { id: 'sys-q9', topic: 'sys-l02', q: "Late orders are handled by?", options: ["Ignoring them", "Deleting the fact table", "Reprocessing recent days", "Adding columns"], answer: 2, exp: "Correct answer: Reprocessing recent days." },
  { id: 'sys-q10', topic: 'sys-l02', q: "Serving dashboards from summaries?", options: ["Removes the need for facts", "Makes them faster and cheaper", "Causes duplicates always", "Stops monitoring"], answer: 1, exp: "Correct answer: Makes them faster and cheaper." },
];

export const flashcards = [
  { id: 'sys-f5', topic: 'sys-l02', front: "Raw layer?", back: "As received." },
  { id: 'sys-f6', topic: 'sys-l02', front: "Incremental extract?", back: "Changes since last run." },
  { id: 'sys-f7', topic: 'sys-l02', front: "Idempotent partition?", back: "Replace by date." },
  { id: 'sys-f8', topic: 'sys-l02', front: "Reconcile?", back: "Match source totals." },
];
