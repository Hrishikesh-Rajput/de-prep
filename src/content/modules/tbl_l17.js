export const note = `
# Making jobs faster

**In simple words:** Read less, shuffle less, and keep the layout healthy.

## The ChaiKart example

The nightly job grew from 10 to 40 minutes.

## 1. Look first

Open the Spark UI or query profile: which stage, how much data, any skew or spill.

## 2. Layout

Compact small files, cluster on filter columns, and let table statistics guide skipping.

## 3. Joins

Broadcast small tables, fix skew, and filter before joining. Adaptive execution helps automatically.

## 4. Process only new data

Incremental loads with checkpoints or change feeds usually beat any tuning of a full rebuild.

## 5. Compute

Then try a larger or different cluster, and Photon. Compare cost, not only time.

## 6. Maintenance

OPTIMIZE and VACUUM on a schedule; predictive optimization can do some of this for managed tables.

## Common mistakes

- Adding workers to a skewed job.
- Changing five things at once.

## Interview tip

Tell it as symptom, evidence, change, result.
`;

export const questions = [
  { id: 'tbl-q81', topic: 'tbl-l17', q: "First step?", options: ["Read the Spark UI or query profile", "Double the cluster", "Delete data", "Rewrite in Scala"], answer: 0, exp: "Evidence shows which stage is slow before you change anything." },
  { id: 'tbl-q82', topic: 'tbl-l17', q: "Biggest win for a daily full rebuild?", options: ["More columns", "Longer names", "More dashboards", "Process only new data"], answer: 3, exp: "Rereading all history daily is usually the largest waste." },
  { id: 'tbl-q83', topic: 'tbl-l17', q: "Skewed job, add workers?", options: ["Fixes everything", "Removes skew", "Helps little", "Lowers data"], answer: 2, exp: "One oversized task still runs on one core, however many workers wait." },
  { id: 'tbl-q84', topic: 'tbl-l17', q: "Many small files are fixed by?", options: ["GRANT", "OPTIMIZE", "A widget", "A new region"], answer: 1, exp: "OPTIMIZE combines small files into larger ones." },
  { id: 'tbl-q85', topic: 'tbl-l17', q: "Compare changes by?", options: ["Feelings", "Time and cost, one change at a time", "Five changes at once", "Cluster name"], answer: 1, exp: "One change at a time shows what helped, and cost matters as much as speed." },
];

export const flashcards = [
  { id: 'tbl-f65', topic: 'tbl-l17', front: "Evidence?", back: "UI and profile." },
  { id: 'tbl-f66', topic: 'tbl-l17', front: "Layout?", back: "Compaction and clustering." },
  { id: 'tbl-f67', topic: 'tbl-l17', front: "Incremental?", back: "Only new data." },
  { id: 'tbl-f68', topic: 'tbl-l17', front: "One change?", back: "Then measure." },
];
