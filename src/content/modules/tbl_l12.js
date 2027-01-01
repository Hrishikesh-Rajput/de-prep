export const note = `
# Bronze, silver, gold

**In simple words:** Keep data in layers that get cleaner at each step.

## The ChaiKart example

Raw order events become a daily sales table.

## 1. The layers

| Layer | Holds | Readers |
|---|---|---|
| bronze | data as received, plus load time and source | engineers |
| silver | cleaned, typed, deduplicated | engineers and analysts |
| gold | business tables and summaries | reports |

## 2. Why layers

If a cleaning rule is wrong, rebuild silver and gold from bronze. The source is not asked again.

## 3. Moving between layers

Use streaming or incremental merges so only new data is processed. Each step should be safe to rerun.

## 4. Quality gates

Check keys and required values on the way into silver; reconcile totals on the way into gold.

## 5. It is a convention

Names and the number of layers may differ. What matters is a clear promise for each.

## Common mistakes

- Cleaning in bronze and losing the original.
- Reports reading bronze.

## Interview tip

State what each layer promises.
`;

export const questions = [
  { id: 'tbl-q56', topic: 'tbl-l12', q: "Bronze holds?", options: ["Only totals", "Dashboards", "Data as received", "Passwords"], answer: 2, exp: "Bronze preserves what arrived, so later layers can be rebuilt." },
  { id: 'tbl-q57', topic: 'tbl-l12', q: "Silver is?", options: ["Raw files only", "A backup", "Cleaned and deduplicated", "A chart"], answer: 2, exp: "Silver applies types, rules and deduplication." },
  { id: 'tbl-q58', topic: 'tbl-l12', q: "Reports should normally read?", options: ["Bronze", "Gold", "The landing folder", "The checkpoint"], answer: 1, exp: "Gold is shaped for the questions reports ask." },
  { id: 'tbl-q59', topic: 'tbl-l12', q: "Why keep bronze?", options: ["To rebuild after a fix", "To make reports slower", "To store secrets", "To replace tests"], answer: 0, exp: "If a rule was wrong, you recompute from the original data without asking the source again." },
  { id: 'tbl-q60', topic: 'tbl-l12', q: "Where is deduplication usually done?", options: ["In the dashboard", "Never", "In the cluster policy", "Into silver"], answer: 3, exp: "Duplicates are removed on the way into silver so every later table benefits." },
];

export const flashcards = [
  { id: 'tbl-f45', topic: 'tbl-l12', front: "Bronze?", back: "Raw." },
  { id: 'tbl-f46', topic: 'tbl-l12', front: "Silver?", back: "Clean." },
  { id: 'tbl-f47', topic: 'tbl-l12', front: "Gold?", back: "Business ready." },
  { id: 'tbl-f48', topic: 'tbl-l12', front: "Rebuild from?", back: "Bronze." },
];
