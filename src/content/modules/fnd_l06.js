export const note = `
# Where data lives

**In simple words:** A database runs the app, a warehouse answers questions, a lake keeps everything, and a lakehouse tries to do both of the last two.

## The ChaiKart example

Orders live in the app database. Photos and raw JSON go to a lake. Clean sales tables sit in a warehouse, or in lakehouse tables on top of the lake.

## 1. Compare

| | Holds | Best at | Schema |
|---|---|---|---|
| **Database** | current app data | transactions | on write |
| **Warehouse** | clean history | SQL analytics | on write |
| **Data lake** | any file | cheap storage | on read |
| **Lakehouse** | files plus table rules | both analytics and data science | enforced on tables |

## 2. Examples

- Database: SQL Server, PostgreSQL, MySQL.
- Warehouse: Snowflake, BigQuery, Synapse dedicated pools.
- Lake: ADLS, Amazon S3, Google Cloud Storage.
- Lakehouse: Delta Lake on Databricks, Apache Iceberg.

## 3. What makes a lakehouse different

A table format adds transactions, schema checks and time travel to plain files.

## 4. Going deeper: Who owns the truth

Having a lake, a warehouse and a database means the same fact exists in several places. Decide which one is the **system of record**. For an order it is the application database; the lake and warehouse are copies that must be rebuildable from it.

Also separate zones in the lake: raw as received, cleaned, and ready to use. Without that discipline a lake becomes a pile of files nobody trusts, often called a data swamp.

## Common mistakes

- Dumping files into a lake with no folders, owners or catalog, which becomes a data swamp.
- Using a lake to serve checkout.
- Keeping only cleaned data and throwing raw away.

## Interview tip

Say what each is best at, then add that many companies use more than one together.
`;

export const questions = [
  { id: 'fnd-q26', topic: 'fnd-l06', q: "Where should ChaiKart checkout write orders?", options: ["A data lake folder", "A spreadsheet", "A transactional database", "A dashboard"], answer: 2, exp: "Correct answer: A transactional database." },
  { id: 'fnd-q27', topic: 'fnd-l06', q: "Where can ChaiKart cheaply keep photos and raw JSON?", options: ["An index", "A data lake", "A view", "A primary key"], answer: 1, exp: "Correct answer: A data lake." },
  { id: 'fnd-q28', topic: 'fnd-l06', q: "What does a lakehouse add to plain files?", options: ["Transactions and schema rules through a table format", "A new keyboard", "Only compression", "Only a web page"], answer: 0, exp: "Correct answer: Transactions and schema rules through a table format." },
  { id: 'fnd-q29', topic: 'fnd-l06', q: "A lake with no catalog or owners is often called?", options: ["A data mart", "A star schema", "A replica", "A data swamp"], answer: 3, exp: "Correct answer: A data swamp." },
  { id: 'fnd-q30', topic: 'fnd-l06', q: "Which is mainly a warehouse?", options: ["Amazon S3", "MySQL binlog", "Snowflake", "Apache Kafka"], answer: 2, exp: "Correct answer: Snowflake." },
];

export const flashcards = [
  { id: 'fnd-f21', topic: 'fnd-l06', front: "Warehouse vs lake?", back: "Warehouse: clean tables for SQL. Lake: any file, cheap, shape decided later." },
  { id: 'fnd-f22', topic: 'fnd-l06', front: "What is a lakehouse?", back: "Lake storage with table features such as transactions." },
  { id: 'fnd-f23', topic: 'fnd-l06', front: "Data swamp?", back: "A lake nobody can find or trust data in." },
  { id: 'fnd-f24', topic: 'fnd-l06', front: "ChaiKart split?", back: "Orders in a database, raw files in a lake, reports from warehouse tables." },
];
