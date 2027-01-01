export const note = `
# ER modeling, cardinality, junction tables

**In simple words:** Before building tables you draw a picture of your data: what things exist, and how they connect. That picture is an **ER diagram** (entity-relationship). Then you turn the picture into tables.

**Technically:** ER modeling is a design technique. You identify entities, attributes and relationships, state their cardinality and participation, then map them to tables, keys and foreign keys.

## 1. Entities and attributes

**In simple words:** An **entity** is a thing you keep records about, like a customer, a product or an order. Think of a noun. An **attribute** is a detail about it, like a name or a price.

**Technically:** an entity becomes a table, and its attributes become columns. Attributes come in kinds:

| Kind | Meaning | What to do |
|---|---|---|
| Key attribute | Identifies the entity (cust_id) | PRIMARY KEY |
| Simple | One plain value (name) | One column |
| Composite | Has parts (delivery address = street, city, pin) | One column per part |
| Multi-valued | Many values (phone numbers) | Its own table |
| Derived | Can be calculated (age from birth date) | Do not store it |

**Example**

~~~sql
CREATE TABLE customers (
  cust_id    INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL UNIQUE,
  street     VARCHAR(100),
  city       VARCHAR(50),
  pin        VARCHAR(10),
  birth_date DATE                       -- store this, not age
);

CREATE TABLE customer_phones (          -- multi-valued attribute
  cust_id INT NOT NULL REFERENCES customers(cust_id),
  phone   VARCHAR(20) NOT NULL,
  PRIMARY KEY (cust_id, phone)
);
~~~

Storing "999, 888" in one phone cell breaks 1NF (Lesson 3).

## 2. Relationships

**In simple words:** A relationship is the verb that connects two entities. A customer *places* an order. An order *contains* products.

**Technically:** an association between entities, implemented with foreign keys (Lesson 1) or a junction table.

**Example:** read it as two sentences, one from each side.

| From | Sentence |
|---|---|
| Customer side | A customer places many orders. |
| Order side | An order belongs to one customer. |

## 3. Cardinality: how many on each side?

**In simple words:** Count how many rows on one side can link to the other side. Is it one, or many?

**Technically:** cardinality is the maximum number of related rows on each side.

| Type | Meaning | Example |
|---|---|---|
| **1:1** | one row links to at most one row | customer and loyalty card |
| **1:N** | one row links to many rows | customer and orders |
| **M:N** | many rows link to many rows | orders and products |

**Example: how each looks in SQL**

~~~sql
-- 1:N  one customer, many orders: FK on the MANY side
ALTER TABLE orders ADD cust_id INT REFERENCES customers(cust_id);

-- 1:1  one loyalty card per customer: FK plus UNIQUE
CREATE TABLE loyalty_cards (
  card_id INT PRIMARY KEY,
  cust_id INT NOT NULL UNIQUE REFERENCES customers(cust_id),
  card_no VARCHAR(20) NOT NULL
);

-- M:N  needs a junction table (next section)
~~~

The UNIQUE on cust_id is what makes the card link 1:1. Without it, a customer could have many cards, which is 1:N.

## 4. Where does the foreign key go?

**In simple words:** The child holds the parent's key, like a child carrying a card with the parent's phone number. The "many" side holds the foreign key.

| Relationship | Where the FK lives |
|---|---|
| 1:N customers to orders | orders.cust_id |
| 1:1 customer to loyalty card | loyalty_cards.cust_id, with UNIQUE |
| M:N orders to products | in a junction table (order_items), which has both |

A common beginner mistake is putting the FK on the "one" side. A customer row cannot hold a list of order ids.

## 5. Junction tables (for many-to-many)

**In simple words:** The lines on a bill. They sit between orders and products and list which order holds which item. One many-to-many link becomes two simple one-to-many links.

**Technically:** a table with a foreign key to each side. Its primary key is usually the pair (a composite key, Lesson 1). It can also carry details about the relationship itself, such as the quantity.

**Example**

~~~sql
CREATE TABLE order_items (
  order_id INT NOT NULL REFERENCES orders(order_id),
  prod_id  INT NOT NULL REFERENCES products(prod_id),
  qty      INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, prod_id)
);

CREATE INDEX IX_order_items_product ON order_items(prod_id);
~~~

Why not a list in one cell, or columns item1, item2? Both break 1NF (Lesson 3).

**Good to know**

- The key (order_id, prod_id) is fast for "items of an order". For "orders containing a product", add the extra index on prod_id (as above).
- If the same pair can repeat (two lines of the same item with different offers), add a line number to the key: (order_id, line_no).

| orders | order_items (order, product, qty) | products |
|---|---|---|
| 101 (Asha) | (101, Pen, 5) | Pen |
| 102 (Ravi) | (101, Book, 1) | Bag |
| 103 (Asha) | (102, Bag, 1) | Book |
| | (103, Pen, 2) | |

## 6. Participation: mandatory or optional?

**In simple words:** Must every order belong to a customer (**mandatory**), or can some be without one, like a counter sale (**optional**)?

**Technically:** total (mandatory) or partial (optional) participation. In SQL: a **NOT NULL** foreign key means mandatory, and a nullable foreign key means optional (Lesson 2).

~~~sql
cust_id INT NOT NULL REFERENCES customers(cust_id)   -- every order has a customer
cust_id INT NULL     REFERENCES customers(cust_id)   -- counter sales allowed
~~~

**Catch:** an FK can force the *child* to have a parent. It cannot force the *parent* to have a child. "Every order must have at least one item" needs a procedure, a trigger or app logic.

**Crow's foot notation** (how ER diagrams draw this):

- || means exactly one
- o| means zero or one
- o< means zero or many
- |< means one or many

~~~text
customers ||──o< orders    each order has exactly one customer
customers o|──o< orders    each order has zero or one customer
~~~

## 7. Self-referencing foreign keys

**In simple words:** A table that points at itself. A ChaiKart staff member's manager is also a staff member, so the table links to its own rows. That is an org chart.

**Technically:** an FK that references the primary key of the same table. The top person has NULL as manager (optional participation).

**Example**

~~~sql
CREATE TABLE staff (
  staff_id   INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  manager_id INT NULL REFERENCES staff(staff_id)
);

SELECT s.name AS staff_member, m.name AS manager
FROM staff s
LEFT JOIN staff m ON m.staff_id = s.manager_id;
~~~

| staff_id | name | manager_id |
|---|---|---|
| 1 | Kabir | NULL |
| 2 | Neha | 1 |
| 3 | Imran | 1 |
| 4 | Sana | 2 |

| staff_member | manager |
|---|---|
| Kabir | NULL |
| Neha | Kabir |
| Imran | Kabir |
| Sana | Neha |

**Warning:** a self-referencing FK checks that the manager exists. It does **not** stop loops (Kabir reports to Sana, who reports to Neha, who reports to Kabir). Walking the tree uses a recursive CTE (Lesson 6).

A self-reference can also be many-to-many, like "bought together" products: a junction table with two foreign keys to the same table, plus CHECK (prod_id <> related_prod_id).

## 8. From picture to tables: the recipe

| Step | In the diagram | In SQL |
|---|---|---|
| 1 | Entity | Table |
| 2 | Attribute | Column (derived: none, multi-valued: own table) |
| 3 | Identifier | PRIMARY KEY |
| 4 | 1:N | FK on the many side |
| 5 | M:N | Junction table with two FKs |
| 6 | 1:1 | FK plus UNIQUE |
| 7 | Mandatory | NOT NULL on the FK |
| 8 | Rules | CHECK, UNIQUE, defaults (Lesson 2) |

## Dialect differences

| | SQL Server | PostgreSQL | MySQL | Cloud warehouses and lakehouse |
|---|---|---|---|---|
| 1:N (FK) enforced | yes | yes | yes (InnoDB) | no, informational |
| 1:1 (UNIQUE on FK) enforced | yes | yes | yes | no |
| Junction pair key enforced | yes | yes | yes | no, test for duplicates |
| Self-referencing FK | yes | yes | yes | label only |
| Loops in self-reference | not prevented | not prevented | not prevented | n/a |

The diagram notation is the same everywhere. Tools: dbdiagram.io, draw.io, SSMS diagrams, pgModeler, MySQL Workbench, DBeaver.

## 9. Going deeper: Testing a model with sentences

Read each relationship aloud in both directions: "a customer places many orders" and "an order is placed by exactly one customer". If one sentence sounds wrong, the cardinality or the optionality is wrong.

Then try awkward cases: a customer with no orders, an order with the same product twice, a product that is withdrawn. A good model can record each one without a trick such as a dummy row.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:er-explorer}}

## Common mistakes

- Putting the foreign key on the "one" side.
- Storing many-to-many as a comma list or as columns item1, item2.
- Forgetting UNIQUE on the FK of a 1:1, which makes it 1:N silently.
- No composite key on the junction table, so duplicate pairs creep in.
- Expecting an FK to force "at least one child".
- Storing derived values like age, which go stale.
- Forgetting that a self-referencing FK allows loops.
- Missing the second index on a junction table.

## Interview tip

"How do you model a many-to-many relationship?" Answer: "A junction table with a foreign key to each side. Its primary key is the pair, and it can hold attributes of the relationship, like the quantity." Follow-up: "And a one-to-one?" Answer: "A foreign key with a UNIQUE constraint."

## Recap in simple words

1. **Entity** = a table. **Attribute** = a column.
2. **Cardinality** counts the rows on each side: 1:1, 1:N or M:N.
3. In 1:N, the **many side holds the foreign key**.
4. 1:1 is an FK plus **UNIQUE**.
5. M:N needs a **junction table** with a composite key.
6. **NOT NULL** FK = mandatory. Nullable FK = optional.
7. A **self-referencing FK** models hierarchies, and it cannot stop loops.

## Why: where this is used in production

| Where | How |
|---|---|
| **Design reviews** | Teams agree on the data model with an ER diagram before writing code. Mistakes are cheap on paper and expensive in production. |
| **Reading an unknown source database** | A data engineer's first job on a new source: reverse-engineer its ER diagram and spot the junction tables. |
| **Join fan-out (the classic DE bug)** | Joining across 1:N or M:N tables multiplies rows, and a SUM after the join over-counts. Knowing cardinality tells you where to aggregate first. |
| **Data warehouses** | M:N between a fact and a dimension (an order paid with several coupons) becomes a bridge table (Lesson 16). |
| **APIs and microservices** | 1:N becomes a nested JSON array, and M:N becomes a list of ids or link records. |
| **Hierarchies** | Org charts, product categories and bill of materials are self-references, read with recursive CTEs (Lessons 6 and 26). |
| **Catalogs and BI tools** | Lineage tools and BI tools (Power BI, Looker) auto-detect relationships from declared foreign keys. In Snowflake or BigQuery, declare them as informational keys for documentation. |
| **Privacy** | A 1:1 split moves sensitive columns (card details, ID numbers) into a separate table with tighter access (Lesson 25). |

**Real scenario:** ChaiKart's revenue report joined orders to order_items (1:N) and to payments (another 1:N), then summed the order amount. Each order's amount was counted once per line times once per payment, and revenue showed up three times too high. The fix: aggregate lines and payments to one row per order before joining, which anyone who knew the cardinalities would have done from the start.
`;

export const questions = [
  {
    id: 'sql-q21', topic: 'sql-l05',
    q: 'A ChaiKart order can contain many products, and a product appears in many orders. What is the right way to store this?',
    options: ['A prod_id column in orders', 'An order_id column in products', 'A junction table with a foreign key to each side', 'A comma-separated list of products in orders'],
    answer: 2,
    exp: 'Many-to-many needs a junction table in the middle. The other options either allow only one product or break 1NF.',
  },
  {
    id: 'sql-q22', topic: 'sql-l05',
    q: 'One customer places many orders. Where does the foreign key go?',
    options: ['In customers', 'In orders (the many side)', 'In both tables', 'In a separate table'],
    answer: 1,
    exp: 'The child holds the parent\'s key. A customer row cannot hold a list of order ids, but each order can hold one customer id.',
  },
  {
    id: 'sql-q23', topic: 'sql-l05',
    q: 'How do you make the link between customers and loyalty cards one-to-one?',
    options: ['A plain foreign key in loyalty_cards', 'A foreign key in loyalty_cards with a UNIQUE constraint', 'Two primary keys', 'A junction table'],
    answer: 1,
    exp: 'UNIQUE on the foreign key means each customer can appear in loyalty_cards only once. Without it, one customer could have many cards (1:N).',
  },
  {
    id: 'sql-q24', topic: 'sql-l05',
    q: 'ChaiKart orders.cust_id is NOT NULL. What does this express?',
    options: ['Optional participation', 'Mandatory participation: every order must belong to a customer', 'A many-to-many relationship', 'A derived attribute'],
    answer: 1,
    exp: 'NOT NULL on the foreign key forces every order to point at a customer. A nullable foreign key would make it optional.',
  },
  {
    id: 'sql-q25', topic: 'sql-l05',
    q: 'staff.manager_id references staff.staff_id. What is this, and what can it NOT prevent?',
    options: ['A self-referencing FK; it cannot prevent a loop of managers', 'A composite key; it cannot prevent NULLs', 'A junction table; it cannot prevent duplicates', 'A 1:1 relationship; it cannot prevent a missing manager'],
    answer: 0,
    exp: 'A foreign key only checks that the manager exists. It does not check that the chain of managers ends, so loops need a separate check.',
  },
];

export const flashcards = [
  { id: 'sql-f17', topic: 'sql-l05', front: 'In a 1:N relationship, where does the foreign key go?', back: 'On the many side. The child holds the parent\'s key. At ChaiKart: orders.cust_id.' },
  { id: 'sql-f18', topic: 'sql-l05', front: 'How do you model many-to-many?', back: 'A junction table with a foreign key to each side. The primary key is the pair, and it can hold details like the quantity. At ChaiKart: order_items links orders and products, with qty.' },
  { id: 'sql-f19', topic: 'sql-l05', front: 'How do you make a 1:1 relationship?', back: 'A foreign key with a UNIQUE constraint. Without UNIQUE it is really 1:N. At ChaiKart: one loyalty card per customer.' },
  { id: 'sql-f20', topic: 'sql-l05', front: 'Mandatory vs optional in SQL?', back: 'NOT NULL foreign key = mandatory. Nullable foreign key = optional. An FK cannot force a parent to have at least one child. At ChaiKart: every order has a customer, or counter sales are allowed.' },
];