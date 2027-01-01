export const note = `
# Querying files where they are

**In simple words:** The warehouse can read files in the lake without copying them in.

## The ChaiKart example

Five years of old order files are rarely read.

## 1. External table

The catalog stores the schema and location; the data stays in your storage.

## 2. Compare

| | Loaded table | External table |
|---|---|---|
| speed | faster | slower |
| storage | in the warehouse | in the lake |
| freshness | after loading | as files change |
| changes | full SQL | often read-only |

## 3. Open table formats

With Iceberg or Delta, several engines can share one copy with transactions and better pruning than bare files.

## 4. Make them fast

Use Parquet, partition folders by date and avoid tiny files.

## 5. Good uses

Rarely read history, exploring new data, and sharing with other tools. Data queried all day is usually better loaded.

## Common mistakes

- Dashboards on raw CSV external tables.
- Someone deleting files the table depends on.

## Interview tip

Name one case to load and one to leave outside.
`;

export const questions = [
  { id: 'whs-q41', topic: 'whs-l09', q: "An external table keeps data?", options: ["Only in memory", "In the SQL text", "In your storage outside the warehouse", "In the dashboard"], answer: 2, exp: "Correct answer: In your storage outside the warehouse." },
  { id: 'whs-q42', topic: 'whs-l09', q: "Compared with loaded tables they are usually?", options: ["Faster", "Slower", "The same always", "Not queryable"], answer: 1, exp: "Correct answer: Slower." },
  { id: 'whs-q43', topic: 'whs-l09', q: "Best file format for external queries?", options: ["Parquet", "Screenshots", "Word documents", "Zipped CSV in one file"], answer: 0, exp: "Correct answer: Parquet." },
  { id: 'whs-q44', topic: 'whs-l09', q: "Good use case?", options: ["Data queried every second", "App checkouts", "Password storage", "Rarely read history"], answer: 3, exp: "Correct answer: Rarely read history." },
  { id: 'whs-q45', topic: 'whs-l09', q: "What lets several engines share one copy safely?", options: ["A bigger node", "A view name", "A cron job", "An open table format"], answer: 3, exp: "Correct answer: An open table format." },
];

export const flashcards = [
  { id: 'whs-f33', topic: 'whs-l09', front: "External table?", back: "Schema over files." },
  { id: 'whs-f34', topic: 'whs-l09', front: "Trade-off?", back: "Less storage copying, slower reads." },
  { id: 'whs-f35', topic: 'whs-l09', front: "Iceberg or Delta?", back: "Shared transactional tables." },
  { id: 'whs-f36', topic: 'whs-l09', front: "Partition folders?", back: "Skip files by date." },
];
