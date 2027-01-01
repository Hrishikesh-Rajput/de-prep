export const note = `
# Normalization A: 1NF, 2NF, 3NF

**In simple words:** Normalization means tidying your tables so every fact is stored **once**, in the right place. Messy tables repeat facts, and repeated facts drift out of sync.

**Technically:** organizing tables using functional dependencies to reduce redundancy and prevent update, insert and delete anomalies.

**Memory phrase:** "The key (1NF), the whole key (2NF), and nothing but the key (3NF)."

Before it had proper tables, ChaiKart kept everything in one sheet (one row per product in an order):

| order_id | prod_id | item | qty | cust_id | name | city |
|---|---|---|---|---|---|---|
| 101 | 10 | Pen | 5 | 1 | Asha | Pune |
| 101 | 12 | Book | 1 | 1 | Asha | Pune |
| 102 | 11 | Bag | 1 | 2 | Ravi | Mumbai |
| 103 | 10 | Pen | 2 | 1 | Asha | Pune |

## 1. Functional dependency (the tool)

**In simple words:** "If I know A, I can tell you B." A customer number tells you the customer's name. We write it A → B.

**Technically:** A determines B when every value of A is paired with exactly one value of B.

**Example**

| Dependency | True? | Why |
|---|---|---|
| prod_id → item | Yes | 10 is always Pen |
| order_id → cust_id | Yes | an order belongs to one customer |
| cust_id → name, city | Yes | customer 1 is always Asha in Pune |
| (order_id, prod_id) → qty | Yes | qty needs both |
| name → cust_id | No | two different customers can both be named Asha |

## 2. Why normalize: the three anomalies

**In simple words:** When the same fact is written in many rows, three things go wrong.

**Example** (using the table above)

| Anomaly | What happens |
|---|---|
| **Update** | Asha moves to Delhi. Her city is in 3 rows. Change only 2 and she lives in two cities. |
| **Insert** | ChaiKart cannot add a new product (Mug) until someone orders it, because every row needs an order_id. |
| **Delete** | Delete order 102 and you also lose Ravi and the Bag. No other row mentions them. |

## 3. First normal form (1NF)

**In simple words:** One value per cell. A shopping list has one item per line, not "Pen, Book" squeezed into one box.

**Technically:** every cell holds a single atomic value, there are no repeating column groups (phone1, phone2, phone3), and each row can be identified by a key.

**Example**

Not in 1NF (a list inside a cell):

| order_id | name | items |
|---|---|---|
| 101 | Asha | Pen, Book |
| 102 | Ravi | Bag |
| 103 | Asha | Pen |

In 1NF (one row per item):

| order_id | name | item |
|---|---|---|
| 101 | Asha | Pen |
| 101 | Asha | Book |
| 102 | Ravi | Bag |
| 103 | Asha | Pen |

~~~sql
-- Before: a text search that also matches 'Pencil' and cannot use an index
SELECT order_id FROM orders_raw WHERE items LIKE '%Pen%';

-- After: exact and fast
SELECT order_id FROM order_items WHERE item = 'Pen';
~~~

## 4. Second normal form (2NF)

**In simple words:** A receipt line is identified by order + product. But the product's name belongs to the product, not to this one receipt line. Keep it in the catalogue once instead of writing "Pen" on every receipt.

**Technically:** in 1NF, and every non-key column depends on the **whole** key, not just part of it. This only matters when the key has two or more columns.

**Example:** the key is (order_id, prod_id).

| Column | Depends on | Verdict |
|---|---|---|
| qty | order_id and prod_id together | fine |
| item | prod_id only | partial dependency, breaks 2NF |
| cust_id, name, city | order_id only | partial dependency, breaks 2NF |

Fix: split into three tables.

| order_items (order_id, prod_id, qty) | products (prod_id, item) | orders (order_id, cust_id, name, city) |
|---|---|---|
| 4 rows | 3 rows | 3 rows |

## 5. Third normal form (3NF)

**In simple words:** Asha's city is a fact about the **customer**, not about the order. It belongs on the customer's own card, not copied onto every order.

**Technically:** in 2NF, and no non-key column depends on another non-key column. This is called a transitive dependency.

**Example:** in orders, the chain is order_id → cust_id → name, city. The name and city depend on cust_id, not on the key order_id.

Fix: move the customer facts into their own table.

~~~sql
CREATE TABLE customers (
  cust_id INT PRIMARY KEY,
  name    VARCHAR(100) NOT NULL,
  city    VARCHAR(100)
);
CREATE TABLE products (
  prod_id INT PRIMARY KEY,
  item    VARCHAR(100) NOT NULL
);
CREATE TABLE orders (
  order_id INT PRIMARY KEY,
  cust_id  INT NOT NULL REFERENCES customers(cust_id)
);
CREATE TABLE order_items (
  order_id INT NOT NULL REFERENCES orders(order_id),
  prod_id  INT NOT NULL REFERENCES products(prod_id),
  qty      INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, prod_id)
);
~~~

This uses keys (Lesson 1) and constraints (Lesson 2). Now Asha moves to Delhi: update **one** row in customers.

## Where normalization applies

| | Normalized (3NF) | Nested or denormalized on purpose |
|---|---|---|
| Databases | SQL Server, PostgreSQL, MySQL (OLTP apps) | PostgreSQL JSONB and arrays |
| Warehouses and lakehouse | Source and bronze layers mirror it | Snowflake VARIANT, BigQuery ARRAY and STRUCT, star schemas (Lessons 4 and 16) |

## 6. Going deeper: Reading anomalies from a table

Before normalizing, ask three questions. Can I add a new product without inventing an order? Can I delete an order without losing the product's price? Can I change a city in one place?

A "no" shows which anomaly exists and therefore which fact is stored in the wrong table. Normal forms are a way of finding that fact and giving it a home with its own key.

## See every step in one picture

Tap a view, or use Prev and Next.

{{diagram:normalization-explorer}}

## Common mistakes

- Thinking 1NF only means "no commas". Repeating columns (phone1, phone2) and rows without a key break it too.
- Checking 2NF on a table with a single-column key. A 1NF table with a single-column key is automatically in 2NF.
- Splitting into tables but forgetting the foreign keys that join them back.
- Over-normalizing into dozens of tiny tables for a simple report.
- Normalizing reporting tables. Analytics tables are denormalized on purpose (Lesson 4).

## Interview tip

"Explain 1NF, 2NF and 3NF." Answer with the phrase and one example: "The key, the whole key, and nothing but the key. In an order table, a list of items in one cell breaks 1NF, item name depending on only half of the key breaks 2NF, and customer city depending on the customer instead of the order breaks 3NF." A favourite follow-up: "Is a table with a single-column primary key always in 2NF?" Yes, once it is in 1NF.

## Recap in simple words

1. **Functional dependency:** if I know A, I can tell B.
2. Repeated facts cause **update, insert and delete anomalies**.
3. **1NF:** one value per cell, no repeating columns, rows have a key.
4. **2NF:** every column depends on the whole key, not part of it.
5. **3NF:** every column depends on nothing but the key.
6. Normalize the app database. Denormalize reporting tables on purpose.

## Why: where normalization is used in production

| Where | How |
|---|---|
| **OLTP systems** (banking, e-commerce, ERP) | Designed to 3NF so a fact changes in one place. Fewer bugs, less storage, consistent data. |
| **Master data** (customers, products) | One source of truth. Change an address once and every order sees it. |
| **Reading source databases** | Data engineers must follow the joins (order_items to orders to customers). A missed or wrong join duplicates rows or drops them. |
| **Nested JSON and events in a lakehouse** | An array inside a record breaks 1NF. Spark explode(items) turns it into one row per item. |
| **Data quality** | Update anomalies are why one customer shows up in two cities in a report. The fix is one customer row, with key checks (Lesson 1). |
| **Warehouses** | Deliberately denormalized for fast reads (star schema, Lessons 4 and 16), but built from normalized sources. |
| **Microservices** | Each service owns its normalized tables. APIs join and nest the data on the way out. |

**Real scenario:** ChaiKart stored the customer's city on every order row. Asha moved, and a script updated only some of her old rows. The city-wise revenue report showed her in two cities for months. The fix was a customers table with one row per customer, plus a backfill.
`;

export const questions = [
  {
    id: 'sql-q11', topic: 'sql-l03',
    q: "A single cell holds the text 'Pen, Book'. Which normal form does this break?",
    options: ['1NF', '2NF', '3NF', 'None: text is fine'],
    answer: 0,
    exp: 'First normal form wants one value per cell. A list in one cell cannot be searched or counted properly.',
  },
  {
    id: 'sql-q12', topic: 'sql-l03',
    q: 'ChaiKart order_items has the composite key (order_id, prod_id), and item depends only on prod_id. What is this?',
    options: ['A transitive dependency (breaks 3NF)', 'A partial dependency (breaks 2NF)', 'A repeating group (breaks 1NF)', 'A foreign key'],
    answer: 1,
    exp: 'The item name needs only half of the key. A column that depends on part of a composite key is a partial dependency, which breaks 2NF.',
  },
  {
    id: 'sql-q13', topic: 'sql-l03',
    q: 'In orders(order_id, cust_id, name, city), city depends on cust_id, not on order_id. Which normal form is broken?',
    options: ['1NF', '2NF', '3NF', 'Nothing is broken'],
    answer: 2,
    exp: 'The key is a single column, so there is no partial dependency. But city depends on cust_id, which depends on the key. That chain is a transitive dependency, so 3NF breaks.',
  },
  {
    id: 'sql-q14', topic: 'sql-l03',
    q: 'A table is in 1NF and its primary key is a single column. Which is true?',
    options: ['It is automatically in 2NF', 'It is automatically in 3NF', 'It must have a partial dependency', 'It cannot have foreign keys'],
    answer: 0,
    exp: 'A partial dependency needs a key with two or more columns. With a single-column key, every column depends on the whole key, so 2NF is automatic.',
  },
  {
    id: 'sql-q15', topic: 'sql-l03',
    q: 'ChaiKart cannot add a new Mug until someone orders it, because product data only exists inside order rows. What is this?',
    options: ['Update anomaly', 'Insert anomaly', 'Delete anomaly', 'Normal behaviour'],
    answer: 1,
    exp: 'A fact (the product) cannot be stored on its own, so inserting it is blocked. That is an insert anomaly.',
  },
];

export const flashcards = [
  { id: 'sql-f9', topic: 'sql-l03', front: '1NF in one line?', back: 'One value per cell: no lists in a cell, no repeating columns (phone1, phone2), and every row has a key. At ChaiKart: \'Pen, Book\' in one cell breaks it.' },
  { id: 'sql-f10', topic: 'sql-l03', front: '2NF in one line?', back: 'Every non-key column depends on the whole key, not just part of it. It only matters when the key has 2 or more columns. At ChaiKart: item belongs in products, not in order_items.' },
  { id: 'sql-f11', topic: 'sql-l03', front: '3NF in one line?', back: 'Non-key columns depend on nothing but the key. No column depends on another non-key column (no transitive dependency). At ChaiKart: Asha\'s city belongs in customers, not orders.' },
  { id: 'sql-f12', topic: 'sql-l03', front: 'The memory phrase for the normal forms?', back: '"The key, the whole key, and nothing but the key." 1NF is the key, 2NF is the whole key, 3NF is nothing but the key. At ChaiKart: order_items depends on (order_id, prod_id) and nothing else.' },
];