export const note = `
# The relational model

**In simple words:** A relation is a table with rules: named columns, one value per cell, and no two identical rows.

## The ChaiKart example

customers has columns cust_id, name, city and one row each for Asha, Ravi and Meera.

## 1. Words and their meaning

| Formal word | Everyday word | ChaiKart |
|---|---|---|
| **Relation** | table | customers |
| **Tuple** | row | Asha's record |
| **Attribute** | column | city |
| **Domain** | allowed values | text city names |
| **Degree** | number of columns | 3 |
| **Cardinality** | number of rows | 3 |

## 2. Properties of a relation

- Rows have no order.
- Columns are named, and their order does not carry meaning.
- Each cell holds one atomic value.
- No duplicate tuples.

SQL tables **can** hold duplicates if there is no key, so SQL is not a pure relational model.

## 3. Integrity rules

- **Domain integrity:** values come from the domain.
- **Entity integrity:** the primary key is never NULL.
- **Referential integrity:** a foreign key matches a row or is NULL.

## 4. The family of keys

| Key | Meaning | ChaiKart |
|---|---|---|
| **Super key** | any set that identifies a row | cust_id, or cust_id with name |
| **Candidate key** | a minimal super key | cust_id; phone if unique |
| **Primary key** | the candidate you choose | cust_id |
| **Alternate key** | a candidate not chosen | phone |
| **Composite key** | more than one column | order_id with prod_id in items |
| **Foreign key** | refers to a key in another table | orders.cust_id |
| **Surrogate key** | an invented number with no business meaning | order_id |

## 5. NULL and three-valued logic

NULL means unknown or not applicable. A comparison with NULL gives **unknown**, not true or false. WHERE keeps only true rows, so use IS NULL to find missing values.

## 6. What happens on delete

A foreign key can be set to **restrict** the delete, **cascade** it to child rows, or **set NULL**. Deleting a customer with orders should normally be restricted.

## 7. Codd's idea

E. F. Codd proposed the relational model in 1970. The key idea: users say **what** data they want, and the system decides **how** to fetch it.

## 8. Going deeper: Relations and bags

A relation is a set, so it has no duplicate tuples. SQL tables and results behave as **bags** or multisets that may repeat rows, which is why DISTINCT and UNION ALL exist.

The distinction matters in aggregation: a duplicated order line changes a SUM even though it adds no new fact. Declare a key on every table so the question of duplicates never arises in stored data.

## Common mistakes

- Mixing up degree and cardinality.
- Relying on row order without ORDER BY.

## Interview tip

Define degree and cardinality with a tiny example.
`;

export const questions = [
  { id: 'dbms-q16', topic: 'dbms-l04', q: "ChaiKart customers has 3 columns and 3 rows. Its degree is?", options: ["3, the number of columns", "3, the number of rows", "9", "6"], answer: 0, exp: "Correct answer: 3, the number of columns." },
  { id: 'dbms-q17', topic: 'dbms-l04', q: "A row of a relation is called a?", options: ["Attribute", "Domain", "Degree", "Tuple"], answer: 3, exp: "Correct answer: Tuple." },
  { id: 'dbms-q18', topic: 'dbms-l04', q: "The set of allowed values of a column is its?", options: ["Tuple", "Cardinality", "Domain", "Schema"], answer: 2, exp: "Correct answer: Domain." },
  { id: 'dbms-q19', topic: 'dbms-l04', q: "Entity integrity says?", options: ["Every column is unique", "The primary key cannot be NULL", "Rows are sorted", "Foreign keys are never NULL"], answer: 1, exp: "Correct answer: The primary key cannot be NULL." },
  { id: 'dbms-q20', topic: 'dbms-l04', q: "Adding a fourth customer changes what?", options: ["Cardinality", "Degree", "Domain of city", "The number of attributes"], answer: 0, exp: "Correct answer: Cardinality." },
];

export const flashcards = [
  { id: 'dbms-f13', topic: 'dbms-l04', front: "Relation, tuple, attribute?", back: "Table, row, column." },
  { id: 'dbms-f14', topic: 'dbms-l04', front: "Degree vs cardinality?", back: "Columns vs rows. ChaiKart customers: degree 3, cardinality 3." },
  { id: 'dbms-f15', topic: 'dbms-l04', front: "Referential integrity?", back: "A foreign key matches a real row or is NULL." },
  { id: 'dbms-f16', topic: 'dbms-l04', front: "Does a relation have row order?", back: "No." },
];
