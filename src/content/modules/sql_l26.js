export const note = `
# Advanced modeling patterns

**In simple words:** Standard shapes for awkward real-life data: trees, histories and many-to-many twists.

## The ChaiKart example

A pen cost 10 in January, 12 from March and 15 from May. Asha's January invoice must still say 10, so ChaiKart keeps every price with the dates it was valid.

## 1. Bridge and factless facts

- **Bridge table:** links a fact to many dimension members, such as one order paid with several coupons.
- **Factless fact:** records that something happened, such as attendance, with keys and no measure.

## 2. Role-playing dimensions

One dim_date used as order date, ship date and delivery date.

## 3. Hierarchies

~~~sql
CREATE TABLE category (
  category_id INT PRIMARY KEY,
  parent_id   INT NULL REFERENCES category(category_id),
  name        VARCHAR(50) NOT NULL
);
~~~

{{diagram:model-tree}}

## 4. Temporal tables

**In simple words:** The table keeps its own diary.

~~~sql
CREATE TABLE dbo.price (
  prod_id INT PRIMARY KEY,
  amount     DECIMAL(10,2) NOT NULL,
  valid_from DATETIME2 GENERATED ALWAYS AS ROW START,
  valid_to   DATETIME2 GENERATED ALWAYS AS ROW END,
  PERIOD FOR SYSTEM_TIME (valid_from, valid_to)
) WITH (SYSTEM_VERSIONING = ON);

SELECT * FROM dbo.price FOR SYSTEM_TIME AS OF '2026-06-01';
~~~

{{diagram:model-history}}

## 5. Data Vault

| Part | Holds |
|---|---|
| Hub | business keys |
| Link | relationships |
| Satellite | descriptive values and history |

It is built for auditing and many sources. Reports usually read a star built on top.

{{diagram:model-vault}}

## 6. Patterns to avoid

- **Entity attribute value:** one table of name and value pairs. Hard to type, constrain and query.
- One column pointing to different tables: no foreign key can protect it.

## 7. Going deeper: Pick the pattern from the question

Each pattern answers a specific difficulty: bridges for several values per fact, role-playing for one dimension used twice, temporal tables for "what did it look like then".

A temporal table records when the database knew a value. A type 2 dimension often records when the business considered it true. These can differ, for example when a move is entered a week late.

## Common mistakes

- Using Data Vault for a small project.
- Forgetting that soft deletes need filtering everywhere.
- Confusing business time with system time.

## Interview tip

Name the problem first, then the pattern and its cost.

## Recap in simple words

1. **Bridge** for many-to-many in a star.
2. **Role-playing** reuses a dimension.
3. Pick a **hierarchy** design by read and write needs.
4. **Temporal** tables keep history.
5. **Data Vault**: hubs, links, satellites.

## Why: where this is used in production

| Where | How |
|---|---|
| **Banking** | Bridges for joint accounts; temporal for audit. |
| **Retail** | Category trees. |
| **Large enterprises** | Data Vault to merge many source systems. |

**Real scenario:** A customer disputed what ChaiKart charged for pens last March. A temporal table answered in one query.
`;

export const questions = [
  { id: 'sql-q126', topic: 'sql-l26', q: 'ChaiKart records which customers attended a tasting, with only keys. What is that fact table called?', options: ['Factless fact', 'Bridge dimension', 'Junk dimension', 'Heap'], answer: 0, exp: 'The event itself is the information.' },
  { id: 'sql-q127', topic: 'sql-l26', q: 'In a Data Vault of ChaiKart, where does descriptive history live?', options: ['Hub', 'Link', 'Index', 'Satellite'], answer: 3, exp: 'Hubs hold keys and links hold relationships.' },
  { id: 'sql-q128', topic: 'sql-l26', q: 'Which query shows ChaiKart\'s pen price at a past moment from a temporal table?', options: ['ORDER BY time', 'FOR SYSTEM_TIME AS OF', 'WITH NOLOCK', 'GROUP BY date'], answer: 1, exp: 'SQL Server returns the row versions valid then.' },
  { id: 'sql-q129', topic: 'sql-l26', q: 'ChaiKart uses dim_date for both order date and ship date. What is that called?', options: ['Snowflaking', 'Sharding', 'Masking', 'Role-playing'], answer: 3, exp: 'One dimension plays several roles.' },
  { id: 'sql-q130', topic: 'sql-l26', q: 'Why should ChaiKart avoid storing product details as entity-attribute-value?', options: ['It cannot be created', 'It needs no storage', 'Hard to type, constrain and query', 'It is too fast'], answer: 2, exp: 'Values lose their types and constraints.' },
];

export const flashcards = [
  { id: 'sql-f101', topic: 'sql-l26', front: 'What is a bridge table?', back: 'A table handling many-to-many between a fact and a dimension. (ChaiKart: the pen price history.)' },
  { id: 'sql-f102', topic: 'sql-l26', front: 'Hub, link, satellite?', back: 'Keys, relationships, descriptive history. (ChaiKart: the pen price history.)' },
  { id: 'sql-f103', topic: 'sql-l26', front: 'What does a temporal table do?', back: 'Keeps old row versions automatically. (ChaiKart: the pen price history.)' },
  { id: 'sql-f104', topic: 'sql-l26', front: 'Closure table?', back: 'Stores every ancestor and descendant pair. (ChaiKart: the pen price history.)' },
];
