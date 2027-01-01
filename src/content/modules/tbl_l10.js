export const note = `
# One place for permissions

**In simple words:** A central catalog of data and who may use it, across workspaces.

## The ChaiKart example

Analysts may read sales but not customer phone numbers.

## 1. Three level names

~~~sql
SELECT * FROM prod.sales.orders;   -- catalog.schema.table
~~~

## 2. Objects

Tables, views, volumes for files, functions and models.

## 3. Permissions

~~~sql
GRANT USE CATALOG ON CATALOG prod TO analysts;
GRANT USE SCHEMA ON SCHEMA prod.sales TO analysts;
GRANT SELECT ON TABLE prod.sales.orders TO analysts;
~~~

All three are needed to read the table.

## 4. Managed and external

For a **managed** table the catalog controls the files; dropping it eventually removes them. An **external** table's files stay where you put them.

## 5. Extras

Lineage between tables and columns, audit logs, row filters, column masks and search.

## In more depth

**Warehouse or cluster.** Analysts writing SQL want quick start, high concurrency and simple sizing. Engineers building pipelines want libraries and several languages. Using one for the other job is usually slower or costlier.

**Read the query profile.** It shows time per step, files and rows read, and spill to disk. A query reading the whole table to return one day points to layout or a missing filter.

**Serve from gold.** Dashboards that repeat large joins are better served by a prepared summary table than by a bigger warehouse.

## Common mistakes

- Granting to individuals rather than groups.
- Forgetting USE permissions and blaming the table grant.

## Interview tip

Name the three levels and one managed against external difference.
`;

export const questions = [
  { id: 'tbl-q46', topic: 'tbl-l10', q: "Unity Catalog table names have?", options: ["One level", "Five levels", "Three levels", "No levels"], answer: 2, exp: "Names are catalog.schema.table." },
  { id: 'tbl-q47', topic: 'tbl-l10', q: "To read a table you also need?", options: ["Owner of the cloud", "USE CATALOG and USE SCHEMA", "A new cluster", "Nothing else"], answer: 1, exp: "Without permission to use the parent catalog and schema, a table grant cannot take effect." },
  { id: 'tbl-q48', topic: 'tbl-l10', q: "Dropping an external table?", options: ["Leaves the files", "Deletes the files at once", "Deletes the catalog", "Deletes users"], answer: 0, exp: "Databricks does not own the files of an external table, so they stay." },
  { id: 'tbl-q49', topic: 'tbl-l10', q: "Best grantee?", options: ["A group", "Each person separately", "Everyone", "Nobody"], answer: 0, exp: "Granting to a group means joining and leaving are handled in one place." },
  { id: 'tbl-q50', topic: 'tbl-l10', q: "A volume is for?", options: ["Rows", "Passwords", "Clusters", "Files that are not tables"], answer: 3, exp: "Volumes govern access to files such as images, CSV or JSON." },
];

export const flashcards = [
  { id: 'tbl-f37', topic: 'tbl-l10', front: "Levels?", back: "Catalog, schema, table." },
  { id: 'tbl-f38', topic: 'tbl-l10', front: "Managed?", back: "Catalog controls files." },
  { id: 'tbl-f39', topic: 'tbl-l10', front: "External?", back: "You control files." },
  { id: 'tbl-f40', topic: 'tbl-l10', front: "Lineage?", back: "Data flow record." },
];
