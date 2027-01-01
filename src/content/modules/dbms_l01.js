export const note = `
# DBMS and file systems

**In simple words:** A database management system (DBMS) is software that stores data once and lets many people use it safely.

## The ChaiKart example

At first ChaiKart kept one spreadsheet for delivery and another for billing. Asha moved to Delhi. Delivery updated its file, billing did not. Her parcel and her bill now disagree.

## 1. Problems with plain files

| Problem | Meaning | At ChaiKart |
|---|---|---|
| **Redundancy** | same fact in many files | Asha's city in two sheets |
| **Inconsistency** | copies disagree | Pune in one, Delhi in the other |
| **Hard access** | new question needs new code | "who in Pune bought a pen?" |
| **Concurrency** | two people overwrite each other | two clerks edit stock |
| **Security** | all or nothing access | anyone opening the file sees phones |
| **Recovery** | a crash leaves half a change | order saved, stock not reduced |

## 2. What a DBMS gives

- One shared, organised store.
- A query language.
- Constraints, transactions, access control and recovery.

## 3. Data, database, DBMS

**Data** are facts. A **database** is the organised collection. The **DBMS** is the program managing it, such as SQL Server or PostgreSQL. An **RDBMS** is a DBMS based on tables.

## 4. Parts of a DBMS

| Part | Job | At ChaiKart |
|---|---|---|
| **Query processor** | checks a query and picks a plan | finds Pune customers |
| **Storage manager** | reads and writes pages on disk | keeps the orders file |
| **Transaction manager** | keeps changes complete and isolated | order and stock change together |
| **Data dictionary** | data about the data (metadata) | column names, types, constraints |

## 5. Who uses it

- **Database administrator (DBA):** security, backups, performance.
- **Application developer:** writes programs that query the data.
- **End user:** the clerk or rider using the app.
- **Data engineer:** moves data from this database into pipelines and warehouses.

## 6. Application tiers

| Style | Path | Note |
|---|---|---|
| **2-tier** | app to database | simple, but each app needs database access |
| **3-tier** | app to server to database | the server holds rules and hides the database |

## 7. When a file is enough

A small, single-user, write-once job, such as exporting today's orders to CSV, needs no DBMS. A DBMS adds cost and setup, so use it when data is shared, changing and important.

## 8. Going deeper: Why not just a smarter file?

To add safe concurrent updates, crash recovery, access control and fast search to a file, you would have to write most of a database system yourself, and test it under failure.

A DBMS also gives **data abstraction**: programs name tables and columns, not byte positions. The storage can then be reorganised, indexed or moved without rewriting each program.

## Common mistakes

- Calling the database and the DBMS the same thing.
- Thinking a DBMS removes all redundancy. It lets you control it.

## Interview tip

"Why a DBMS over files?" Name redundancy, inconsistency, concurrency, security and recovery.
`;

export const questions = [
  { id: 'dbms-q1', topic: 'dbms-l01', q: "ChaiKart's two spreadsheets show different cities for Asha. This problem is?", options: ["Encryption", "Inconsistency", "Indexing", "Serialization"], answer: 1, exp: "Correct answer: Inconsistency." },
  { id: 'dbms-q2', topic: 'dbms-l01', q: "Which is the DBMS?", options: ["The software that manages the data, such as SQL Server", "Asha's phone number", "A single order row", "The printed invoice"], answer: 0, exp: "Correct answer: The software that manages the data, such as SQL Server." },
  { id: 'dbms-q3', topic: 'dbms-l01', q: "The same fact stored in many places is called?", options: ["Atomicity", "Durability", "Projection", "Redundancy"], answer: 3, exp: "Correct answer: Redundancy." },
  { id: 'dbms-q4', topic: 'dbms-l01', q: "Two clerks edit ChaiKart stock at once and one change vanishes. What does a DBMS provide here?", options: ["Data compression", "A new font", "Concurrency control", "Normalization only"], answer: 2, exp: "Correct answer: Concurrency control." },
  { id: 'dbms-q5', topic: 'dbms-l01', q: "What is an RDBMS?", options: ["A file folder", "A DBMS based on tables", "A network cable", "A report style"], answer: 1, exp: "Correct answer: A DBMS based on tables." },
];

export const flashcards = [
  { id: 'dbms-f1', topic: 'dbms-l01', front: "DBMS?", back: "Software that stores and manages data for many users. ChaiKart uses one instead of loose spreadsheets." },
  { id: 'dbms-f2', topic: 'dbms-l01', front: "Redundancy vs inconsistency?", back: "Redundancy is copies. Inconsistency is copies that disagree." },
  { id: 'dbms-f3', topic: 'dbms-l01', front: "Database vs DBMS?", back: "The data collection vs the program that manages it." },
  { id: 'dbms-f4', topic: 'dbms-l01', front: "Name four things a DBMS adds.", back: "Queries, constraints, transactions, security." },
];
