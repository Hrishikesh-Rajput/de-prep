export const note = `
# Arrange data for your filters

**In simple words:** Put rows that are read together close together.

## The ChaiKart example

Most reports ask for a date range and sometimes one city.

## 1. Three ideas

| Idea | Effect |
|---|---|
| partition | separate sections, often by date |
| cluster or sort | order within the data |
| distribution | which node holds a row |

The first two help skip data; the third helps join it.

## 2. By platform

~~~sql
-- BigQuery
CREATE TABLE sales (day DATE, city STRING, amount INT64)
PARTITION BY day CLUSTER BY city;
~~~

Redshift uses SORTKEY. Snowflake builds micro-partitions automatically and lets you declare a clustering key on very large tables.

## 3. Choosing

Partition on the column almost every query filters, usually a date. Cluster on one to a few others, most often filtered first.

## 4. Upkeep

New data arrives out of order. Reclustering or sorting restores the layout and costs compute.

## 5. Small tables

Do none of this. The overhead outweighs the saving.

## Common mistakes

- Partitioning by a unique id.
- Choosing keys nobody filters on.

## Interview tip

Start from the queries, then name the keys.
`;

export const questions = [
  { id: 'whs-q16', topic: 'whs-l04', q: "Which column usually partitions a sales table?", options: ["Date", "Order id", "Customer phone", "Free text note"], answer: 0, exp: "Correct answer: Date." },
  { id: 'whs-q17', topic: 'whs-l04', q: "Clustering mainly helps?", options: ["Skipping data on filters", "Encrypting data", "Sending reports", "Creating users"], answer: 0, exp: "Correct answer: Skipping data on filters." },
  { id: 'whs-q18', topic: 'whs-l04', q: "Redshift's ordering setting is?", options: ["PARTITION BY only", "CLUSTER ROLE", "ORDER USER", "SORTKEY"], answer: 3, exp: "Correct answer: SORTKEY." },
  { id: 'whs-q19', topic: 'whs-l04', q: "Why does reclustering cost money?", options: ["It is a licence fee only", "It deletes backups", "It rewrites data using compute", "It adds users"], answer: 2, exp: "Correct answer: It rewrites data using compute." },
  { id: 'whs-q20', topic: 'whs-l04', q: "For a very small table?", options: ["Partition by id", "Leave the layout alone", "Add five cluster keys", "Replicate it monthly"], answer: 1, exp: "Correct answer: Leave the layout alone." },
];

export const flashcards = [
  { id: 'whs-f13', topic: 'whs-l04', front: "Partition?", back: "Sections of a table." },
  { id: 'whs-f14', topic: 'whs-l04', front: "Sort key?", back: "Redshift ordering." },
  { id: 'whs-f15', topic: 'whs-l04', front: "Cluster key?", back: "Keeps similar rows together." },
  { id: 'whs-f16', topic: 'whs-l04', front: "First step?", back: "Look at the filters." },
];
