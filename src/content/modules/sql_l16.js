export const note = `
# Dimensional modeling

**In simple words:** Split the business into **what happened** (facts: a sale) and **the words that describe it** (dimensions: who, what, where, when).

**Technically:** a design for analytics where fact tables of measurements are surrounded by descriptive dimension tables.

## The ChaiKart example

For reporting, ChaiKart builds \`fact_sales\` (one row per product per order, with qty and amount) and dimensions for product, customer and date. Then "sales by city" is one join and a GROUP BY.

## 1. The star schema

~~~text
           dim_date
              |
dim_customer - fact_sales - dim_product
              |
           dim_store
~~~

~~~sql
CREATE TABLE fact_sales (
  date_key     INT NOT NULL,
  customer_key INT NOT NULL,
  product_key  INT NOT NULL,
  order_no     VARCHAR(20) NOT NULL,
  quantity     INT NOT NULL,
  amount       DECIMAL(12,2) NOT NULL
);
~~~

## 2. Grain comes first

**In simple words:** Decide what **one row** means before adding any column. "One row per product per order" is a grain.

Mixing grains (order totals beside order lines) double counts.

## 3. Facts

| Fact type | One row is | Example |
|---|---|---|
| Transaction | one event | a sale line |
| Periodic snapshot | a state per period | daily stock |
| Accumulating snapshot | one process, updated | order placed, shipped, delivered |

| Measure | Can you add it? | Example |
|---|---|---|
| Additive | across everything | amount |
| Semi-additive | not across time | wallet balance, stock on hand |
| Non-additive | no | percentage, ratio |

## 4. Dimensions and surrogate keys

Dimensions are wide and full of text used to filter and group. Each has a surrogate key (Lesson 1), and usually an **unknown member** (key -1) for missing values, so no sale is lost.

## 5. Slowly changing dimensions (SCD)

**In simple words:** Asha moves from Pune to Mumbai. Do you forget Pune, or remember it?

| Type | What happens |
|---|---|
| 0 | never change |
| 1 | overwrite: history lost |
| 2 | add a new row: full history |
| 3 | add a "previous value" column |

Type 2 table:

| customer_key | cust_id | city | valid_from | valid_to | is_current |
|---|---|---|---|---|---|
| 1 | C1 | Pune | 2025-01-01 | 2026-06-01 | 0 |
| 7 | C1 | Mumbai | 2026-06-01 | 9999-12-31 | 1 |

Old sales keep key 1 (Pune). New sales get key 7 (Mumbai).

## 6. Other useful ideas

- **Conformed dimension:** the same dim_date or dim_customer shared by several facts.
- **Degenerate dimension:** an order number kept in the fact with no table of its own.
- **Junk dimension:** a few small flags combined into one table.
- **Date dimension:** one row per day with month, quarter and holiday.

## 7. Star vs snowflake schema

| | Star | Snowflake |
|---|---|---|
| Dimensions | flat, denormalized | split into more tables |
| Joins | fewer | more |
| Usual choice | yes | when a dimension is very large or shared |

## Where it differs

The idea is the same in SQL Server, Snowflake, BigQuery and Databricks. In lakehouses it usually forms the **gold** layer. Power BI works best with a star.

## 8. Going deeper: Loading order

Load dimensions before facts, so every fact can find its surrogate key. A fact that arrives before its dimension row can point to an unknown member and be corrected later.

Decide how each measure may be summed and write it next to the column. Most arguments about "wrong totals" come from a different grain or from adding a value that should not be added.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:dim-explorer}}

## Common mistakes

- Not stating the grain.
- Summing balances across days.
- Overwriting history that reports need.
- Using source ids instead of surrogate keys in facts.
- Dropping rows with an unknown dimension.

## Interview tip

Design aloud in four steps: business process, grain, dimensions, facts.

## Recap in simple words

1. **Facts** are numbers, **dimensions** are descriptions.
2. **Grain** first.
3. A **star** is simple and fast.
4. **SCD 2** keeps history with new rows.
5. Share **conformed** dimensions.

## Why: where this is used in production

| Where | How |
|---|---|
| **Warehouses and BI** | Dashboards slice facts by dimensions. |
| **Finance** | Type 2 reports sales by the city at the time of sale. |
| **Data marts** | Conformed dimensions let sales and stock agree. |
| **Lakehouse gold layer** | Curated stars served to analysts. |

**Real scenario:** Last year's city sales changed overnight. Asha had moved and the customer dimension was overwritten (Type 1). Switching to Type 2 kept ChaiKart's history stable.
`;

export const questions = [
  { id: 'sql-q76', topic: 'sql-l16', q: 'ChaiKart designs fact_sales. What should be defined first?', options: ['The grain', 'The index names', 'The report colours', 'The backup schedule'], answer: 0, exp: 'Grain states what one row means; everything else follows.' },
  { id: 'sql-q77', topic: 'sql-l16', q: 'ChaiKart must keep every old city of a customer. Which SCD type adds a new row each time?', options: ['Type 0', 'Type 1', 'Type 3', 'Type 2'], answer: 3, exp: 'Type 2 inserts a new version and closes the old one.' },
  { id: 'sql-q78', topic: 'sql-l16', q: 'A ChaiKart wallet balance is which kind of measure?', options: ['Additive', 'Semi-additive', 'A dimension', 'A key'], answer: 1, exp: 'You can add balances across accounts but not across days.' },
  { id: 'sql-q79', topic: 'sql-l16', q: 'ChaiKart\'s sales and returns facts share one product dimension. What is it called?', options: ['One with no key', 'A fact stored as text', 'A temporary table', 'One shared with the same meaning by several facts'], answer: 3, exp: 'Sharing it lets different reports agree.' },
  { id: 'sql-q80', topic: 'sql-l16', q: 'How does ChaiKart\'s star schema differ from a snowflake schema?', options: ['A star has no facts', 'A snowflake has no joins', 'A star has flat dimensions', 'They are identical'], answer: 2, exp: 'A snowflake splits dimensions into more tables, adding joins.' },
];

export const flashcards = [
  { id: 'sql-f61', topic: 'sql-l16', front: 'Fact vs dimension?', back: 'Fact: measurements of events. Dimension: descriptions used to filter and group. (ChaiKart: fact_sales with product, customer and date.)' },
  { id: 'sql-f62', topic: 'sql-l16', front: 'What is grain?', back: 'Exactly what one fact row represents. (ChaiKart: fact_sales with product, customer and date.)' },
  { id: 'sql-f63', topic: 'sql-l16', front: 'SCD 1 vs SCD 2?', back: '1 overwrites. 2 adds a new row with validity dates. (ChaiKart: fact_sales with product, customer and date.)' },
  { id: 'sql-f64', topic: 'sql-l16', front: 'Four design steps?', back: 'Business process, grain, dimensions, facts. (ChaiKart: fact_sales with product, customer and date.)' },
];
