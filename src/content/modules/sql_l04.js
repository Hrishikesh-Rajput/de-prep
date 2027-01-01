export const note = `
# Normalization B: BCNF and denormalization

**In simple words:** Lesson 3 gave you the first three rules. This lesson adds one stricter rule (BCNF), then delivers you when to break the rules **on purpose** to make reports fast.

**Technically:** BCNF tightens 3NF. Denormalization deliberately reintroduces redundancy to speed up reads.

## 1. Determinant

**In simple words:** In "if I know A, I can tell B", the A is the **determinant**. It is the thing that decides.

**Technically:** a column set X that functionally determines another column Y (X → Y).

**Example:** this ChaiKart table records which delivery agent serves a customer for each product category.

| customer | category | agent |
|---|---|---|
| Asha | Stationery | Kiran |
| Asha | Travel | Sana |
| Ravi | Stationery | Kiran |
| Meera | Stationery | Dev |

ChaiKart rules: each agent delivers **one** category, and a customer has **one** agent per category.

| Dependency | Meaning |
|---|---|
| agent → category | Kiran always means Stationery |
| (customer, category) → agent | one agent per customer per category |

Candidate keys: **(customer, category)** and **(customer, agent)**. Both identify every row.

## 2. BCNF (Boyce-Codd normal form)

**In simple words:** Whoever decides a fact must be able to identify the row on its own. If a column decides something but could not be a key, that is a problem.

**Technically:** for every dependency X → Y, X must be a key (a superkey). There are no exceptions.

**Example:** agent → category. Is agent a key? No. Kiran appears twice, so agent cannot identify a row. The table **breaks BCNF**.

The anomalies are real:

| Anomaly | What happens |
|---|---|
| Update | Kiran switches to Travel. You must change every Kiran row. Miss one and Kiran delivers two categories. |
| Insert | You cannot record "Imran delivers Study items" until a customer is assigned to Imran. |

Fix: split so that every determinant is a key.

| agent_category (key: agent) | customer_agent (key: customer, agent) |
|---|---|
| Kiran, Stationery | Asha, Kiran |
| Sana, Travel | Asha, Sana |
| Dev, Stationery | Ravi, Kiran |
| | Meera, Dev |

Joining the two tables gives back the original rows, so nothing is lost.

~~~sql
CREATE TABLE agent_category (
  agent VARCHAR(50) PRIMARY KEY,
  category VARCHAR(50) NOT NULL
);
CREATE TABLE customer_agent (
  customer VARCHAR(50) NOT NULL,
  agent VARCHAR(50) NOT NULL REFERENCES agent_category(agent),
  PRIMARY KEY (customer, agent)
);
~~~

## 3. 3NF vs BCNF

**In simple words:** BCNF is 3NF with the loophole closed. 3NF lets a non-key column decide **part of a key**. BCNF does not.

**Technically:**

| | Rule for every dependency X → Y |
|---|---|
| 3NF | X is a key, **or** Y is part of some candidate key |
| BCNF | X is a key. Nothing else. |

**Example:** agent → category. agent is not a key, but category is part of the key (customer, category). So the table **passes 3NF and fails BCNF**.

They differ only when candidate keys **overlap** (here both keys contain customer). With a single key, a 3NF table is already in BCNF.

## 4. The cost of BCNF

**In simple words:** Splitting fixes the anomalies, but one rule can get lost.

**Example:** "a customer has one agent per category" was enforced by the key (customer, category). After the split it is no longer a key rule. A customer could be linked to two Stationery agents. You need a trigger or an application check to keep it.

Remember: a split into 3NF can always keep every rule. A split into BCNF is always lossless, but may lose a rule. Most real designs stop at 3NF, and use BCNF where such a table appears.

## 5. Denormalization

**In simple words:** Deliberately keeping the same fact in more than one place to make reading faster. It is like writing the customer's phone number on the shipping label so nobody has to look it up each time.

**Technically:** reversing normalization on purpose with pre-joined tables, copied or derived columns, and summary tables. It is the opposite trade-off of normalization.

| | Normalized | Denormalized |
|---|---|---|
| Writes | Fast, one place to change | Slower, many places |
| Reads | Needs joins | Few or no joins, fast |
| Consistency risk | Low | Higher (copies drift) |
| Storage | Smaller | Larger |
| Best for | Apps that write often (OLTP) | Reports and analytics |

**Example:** revenue by city.

~~~sql
-- Normalized: 3 joins every time the report runs
SELECT c.city, SUM(l.qty * p.price) AS revenue
FROM order_items l
JOIN products  p ON p.prod_id  = l.prod_id
JOIN orders    o ON o.order_id    = l.order_id
JOIN customers c ON c.cust_id = o.cust_id
GROUP BY c.city;

-- Denormalized: one wide table, rebuilt every night from the normalized tables
CREATE TABLE sales_wide AS
SELECT o.order_id, c.name, c.city,
       p.item, l.qty * p.price AS amount
FROM order_items l
JOIN products  p ON p.prod_id  = l.prod_id
JOIN orders    o ON o.order_id    = l.order_id
JOIN customers c ON c.cust_id = o.cust_id;

-- The report now needs no joins
SELECT city, SUM(amount) FROM sales_wide GROUP BY city;
~~~

**Common techniques**

| Technique | Example |
|---|---|
| Pre-joined wide table | sales_wide above |
| Derived column | order_total stored on orders |
| Summary table | daily_sales (one row per day) |
| Nested columns | an array of items inside the order record |
| Star schema | facts and dimensions (Lessons 16 and 27) |

**Golden rule:** the normalized tables stay the **source of truth**. The denormalized copy is **derived**: rebuilt from the source, never edited by hand.

## 6. Snapshot vs copy: redundancy that is really history

**In simple words:** Not every repeated value is a mistake. The price on an order line is the price **at that moment**. It is a different fact from today's price in the catalogue.

**Example**

~~~sql
CREATE TABLE order_items (
  order_id   INT NOT NULL,
  prod_id INT NOT NULL,
  qty        INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,   -- price at the time of sale
  PRIMARY KEY (order_id, prod_id)
);
~~~

A Pen costs 10 when Asha buys 5 of them in order 101. Next month it costs 12.

| Design | Revenue of order 101 later |
|---|---|
| Snapshot (unit_price stored) | 5 x 10 = 50. History is correct. |
| Join to the current price | 5 x 12 = 60. History was rewritten. |

Do the same for tax rate, address at shipping time, and any value that must stay as it was. This is the base idea of SCD Type 2 (Lesson 16).

## Where this shows up

| | Normalized (3NF, BCNF where needed) | Denormalized |
|---|---|---|
| App databases | SQL Server, PostgreSQL, MySQL | Caches, search indexes |
| Warehouses and lakehouse | Bronze and source layers mirror the app | Gold tables, star schemas, wide tables. Columnar storage (Snowflake, BigQuery, Synapse, Databricks) makes wide tables cheap to scan. BigQuery guidance favours nested columns over joins. |

## 7. Going deeper: Denormalize with a plan

Repeating data is acceptable when someone is responsible for keeping the copies right. Write down which table is the source, how the copy is refreshed and how a mismatch is detected.

Derived copies that can be rebuilt, such as a daily summary, are low risk. Hand-maintained copies in a transaction table are high risk. Measure first: an index or a view often solves the speed problem without storing anything twice.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:bcnf-explorer}}

## Common mistakes

- Denormalizing before measuring a real performance problem.
- Editing the denormalized copy by hand instead of fixing the source and rebuilding.
- Treating a snapshot column (price at sale) as bad redundancy and joining to the current price, which rewrites history.
- Memorizing BCNF without finding the candidate keys first. Find the keys, then check each determinant.
- Forgetting that a BCNF split can lose a rule, and not adding a check.
- Denormalizing an OLTP table that is updated all the time.

## Interview tip

"What is the difference between 3NF and BCNF?" Answer: "BCNF is stricter. In 3NF a non-key column may determine part of a key. BCNF requires every determinant to be a key. They differ only when candidate keys overlap." Follow-up: "When would you denormalize?" Answer: "For measured read bottlenecks in reporting, from a normalized source, rebuilt by a pipeline, never hand-edited."

## Recap in simple words

1. A **determinant** is the column that decides another column.
2. **BCNF:** every determinant must be a key.
3. **3NF vs BCNF:** they differ only when candidate keys overlap.
4. A BCNF split removes anomalies but may lose a rule you must then enforce yourself.
5. **Denormalize** for fast reads. Keep the normalized tables as the source of truth.
6. A copied value is not always redundancy. A **snapshot** (price at sale) is history, so keep it.

## Why: where this is used in production

| Where | How |
|---|---|
| **App databases (OLTP)** | Stay at 3NF. BCNF problems show up in "who is assigned to what" tables, such as agent and category or picker and warehouse aisle. |
| **Warehouses and lakehouse** | The gold layer holds wide, pre-joined tables and star schemas (Lessons 16 and 27). Source and bronze layers keep the normalized shape. |
| **BI dashboards** | Pre-joined or aggregated tables make dashboards load in seconds instead of minutes. |
| **Pipelines** | The denormalized table is derived. It is rebuilt or incrementally refreshed from the source, with row-count and key checks (Lesson 19). |
| **History and audits** | Snapshot columns (price, address, tax rate at the time of sale) keep old reports correct. SCD Type 2 (Lesson 16) does this for dimensions. |
| **Microservices** | Each service keeps a local copy of data it needs from others (a customer name) and refreshes it from events. It is eventually consistent. |
| **Caches and search** | Redis and Elasticsearch hold denormalized documents for fast reads. |

**Real scenario:** ChaiKart's sales dashboard took 4 minutes per load by joining 6 tables over 800 million rows. The team built a nightly wide table, sales_wide, rebuilt from the source, and the dashboard dropped to 3 seconds. Later someone fixed a city directly in the wide table. The next rebuild overwrote it, and users said the numbers "reverted". The rule since then: fix it in the source, then rebuild.
`;

export const questions = [
  {
    id: 'sql-q16', topic: 'sql-l04',
    q: 'BCNF says that for every dependency X → Y, X must be:',
    options: ['A foreign key', 'A key that can identify every row (a superkey)', 'A single column', 'Not part of any key'],
    answer: 1,
    exp: 'In BCNF, whoever decides a fact must be able to identify the row on its own. There are no exceptions.',
  },
  {
    id: 'sql-q17', topic: 'sql-l04',
    q: 'Table (customer, category, agent) has candidate keys {customer, category} and {customer, agent}, and the rule agent → category. Which statement is true?',
    options: ['It breaks 1NF', 'It breaks 2NF', 'It is in 3NF but breaks BCNF', 'It is in BCNF'],
    answer: 2,
    exp: 'category is part of a candidate key, so 3NF lets agent → category through. But agent is not a key, so BCNF fails.',
  },
  {
    id: 'sql-q18', topic: 'sql-l04',
    q: 'When can a table be in 3NF but NOT in BCNF?',
    options: ['Never, they are the same', 'When candidate keys overlap and a non-key column decides part of a key', 'When it has a single-column primary key', 'When it has NULLs'],
    answer: 1,
    exp: 'The gap between them only appears with overlapping candidate keys. With a single key, 3NF already gives BCNF.',
  },
  {
    id: 'sql-q19', topic: 'sql-l04',
    q: 'Why do data warehouses often denormalize?',
    options: ['To save storage', 'Reports run faster with fewer joins, and the copy is rebuilt from the normalized source', 'Because normalization is wrong', 'To avoid primary keys'],
    answer: 1,
    exp: 'Reads dominate analytics, so pre-joined tables are faster. The normalized source stays the truth and the copy is rebuilt from it.',
  },
  {
    id: 'sql-q20', topic: 'sql-l04',
    q: 'order_items stores unit_price copied from products at the time of sale. Why is this good, not bad redundancy?',
    options: ['It saves a join and is never needed', 'It records the price at that moment, so history stays correct when the catalogue price changes', 'It is required by 2NF', 'It makes the table smaller'],
    answer: 1,
    exp: 'The price at sale time is a different fact from today\'s price. Without the copy, a price change would rewrite old revenue.',
  },
];

export const flashcards = [
  { id: 'sql-f13', topic: 'sql-l04', front: 'BCNF in one line?', back: 'Whoever decides a fact must be a key: for every X → Y, X must identify the row on its own. At ChaiKart: each delivery agent handles one category, so agent must be a key.' },
  { id: 'sql-f14', topic: 'sql-l04', front: '3NF vs BCNF?', back: 'BCNF is stricter. They differ only when candidate keys overlap: 3NF lets a non-key column decide part of a key, BCNF does not. At ChaiKart: agent decides category while (customer, category) is a key.' },
  { id: 'sql-f15', topic: 'sql-l04', front: 'When should you denormalize?', back: 'For read-heavy reporting where joins are costly, from a normalized source, rebuilt by a pipeline. Not for write-heavy OLTP tables. At ChaiKart: the wide sales table behind the dashboard.' },
  { id: 'sql-f16', topic: 'sql-l04', front: 'Redundancy that is really history?', back: 'unit_price on an order line is the price at the time of sale, a different fact from today\'s catalogue price. Keep it. At ChaiKart: the pen price Asha paid on order 101.' },
];