export const note = `
# Common shapes

**In simple words:** Most pipelines are a few patterns combined.

## The ChaiKart example

Orders, stock and courier data each need a different shape.

## 1. Loading patterns

| Pattern | Does | Fits |
|---|---|---|
| full refresh | replace everything | small tables |
| append | add new rows | events that never change |
| upsert | insert or update by key | changing records |
| partition overwrite | replace one period | daily facts |

## 2. Flow patterns

**Fan out**: one source feeds several outputs. **Fan in**: several sources join into one. **Write, audit, publish**: build aside, check, then expose.

## 3. Push or pull

Either the source sends, or you ask. Pulling is easier to control; pushing is fresher.

## 4. Principles

Every step idempotent, raw data kept, configuration outside code, and counts logged.

## In more depth

**Combining patterns.** A daily sales pipeline may append raw events, upsert current orders, and overwrite the day's partition of the summary. Each layer has the pattern that fits it.

**Choosing.** Ask whether rows change after arrival, whether deletes happen, how large the table is and how fresh it must be. The answers pick the pattern more reliably than habit.

**Configuration driven.** When fifty tables share a pattern, keep one piece of code and a list describing each table: source, key, watermark column and target.

## Common mistakes

- Appending data that changes.
- Full refresh of a very large table each hour.

## Interview tip

Name the pattern before naming the tool.
`;

export const questions = [
  { id: 'dbt-q21', topic: 'dbt-l05', q: "For a tiny lookup table use?", options: ["Streaming cluster", "Full refresh", "Change capture only", "Sharding"], answer: 1, exp: "A small table is cheap to replace, and replacing it cannot drift from the source." },
  { id: 'dbt-q22', topic: 'dbt-l05', q: "Records that change need?", options: ["Upsert by key", "Append only", "No key", "A new table daily"], answer: 0, exp: "Upsert updates the existing row, so each key appears once." },
  { id: 'dbt-q23', topic: 'dbt-l05', q: "Write, audit, publish means?", options: ["Publish then check", "Never check", "Delete after writing", "Check before readers see it"], answer: 3, exp: "The data is checked in a staging place before readers can see it." },
  { id: 'dbt-q24', topic: 'dbt-l05', q: "Daily facts rerun safely with?", options: ["Blind append", "Manual delete sometimes", "Partition overwrite", "Random insert"], answer: 2, exp: "Replacing a day's partition gives the same result however often it runs." },
  { id: 'dbt-q25', topic: 'dbt-l05', q: "Fan out means?", options: ["Several sources, one output", "No output", "One source, several outputs", "A cooling system"], answer: 2, exp: "Fan out splits one source into several destinations." },
];

export const flashcards = [
  { id: 'dbt-f17', topic: 'dbt-l05', front: "Full refresh?", back: "Replace all." },
  { id: 'dbt-f18', topic: 'dbt-l05', front: "Upsert?", back: "Insert or update." },
  { id: 'dbt-f19', topic: 'dbt-l05', front: "Fan in?", back: "Many to one." },
  { id: 'dbt-f20', topic: 'dbt-l05', front: "WAP?", back: "Write, audit, publish." },
];
