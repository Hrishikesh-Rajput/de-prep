export const note = `
# SQL on the lakehouse

**In simple words:** Compute made for SQL users and dashboards, with a faster engine.

## The ChaiKart example

Analysts query gold tables and a dashboard refreshes each hour.

## 1. SQL warehouse

Compute that you size and that stops when idle. Serverless warehouses start quickly.

## 2. Scaling

Size helps a heavy query. The number of clusters helps many users at once.

## 3. Photon

A vectorised engine written in C++ that runs many SQL and DataFrame operations faster. Code does not change, and unsupported operations fall back to Spark. Python UDFs do not benefit.

## 4. Caching

Results and recently read data are cached, so repeats are quicker.

## 5. Connect tools

BI tools connect with standard drivers. Permissions come from Unity Catalog, so a dashboard user sees only what is granted.

## Common mistakes

- Using a large warehouse for tiny dashboards.
- Measuring a cached run and calling it tuned.

## Interview tip

Say when to raise size and when to raise cluster count.
`;

export const questions = [
  { id: 'tbl-q76', topic: 'tbl-l16', q: "Many users are queuing. Raise?", options: ["Only column count", "Log level", "Nothing", "Number of clusters"], answer: 3, exp: "More clusters serve more queries at once; a bigger size helps a single heavy query." },
  { id: 'tbl-q77', topic: 'tbl-l16', q: "Photon is?", options: ["A storage format", "A catalog", "A scheduler", "A faster vectorised engine"], answer: 3, exp: "Photon is the engine that processes data in batches of values for speed." },
  { id: 'tbl-q78', topic: 'tbl-l16', q: "Do you need to rewrite SQL for Photon?", options: ["Yes, completely", "Only joins", "No", "Only names"], answer: 2, exp: "Supported operations use Photon automatically." },
  { id: 'tbl-q79', topic: 'tbl-l16', q: "Which gains little from Photon?", options: ["Scans", "Python UDFs", "Joins", "Aggregations"], answer: 1, exp: "Python UDFs run outside the engine, so it cannot speed them up." },
  { id: 'tbl-q80', topic: 'tbl-l16', q: "Permissions for BI users come from?", options: ["Unity Catalog", "The dashboard colour", "The driver name", "Nothing"], answer: 0, exp: "The catalog holds the grants, and they apply to BI connections too." },
];

export const flashcards = [
  { id: 'tbl-f61', topic: 'tbl-l16', front: "SQL warehouse?", back: "Compute for SQL." },
  { id: 'tbl-f62', topic: 'tbl-l16', front: "Size?", back: "Helps heavy queries." },
  { id: 'tbl-f63', topic: 'tbl-l16', front: "Clusters?", back: "Help concurrency." },
  { id: 'tbl-f64', topic: 'tbl-l16', front: "Photon?", back: "Vectorised engine." },
];
