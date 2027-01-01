export const note = `
# Indexing

**In simple words:** An index is the **index at the back of a book**. Without it you read every page. With it you jump to the right page.

**Technically:** a separate, sorted structure (usually a B-tree) that lets the database find rows without reading the whole table.

Example table: ChaiKart's orders(order_id, cust_id, order_date, amount, status), grown to 10 million rows.

## The ChaiKart example

The counter staff ask for order 105 out of millions of ChaiKart orders. With a clustered index on order_id SQL Server walks the tree to one page. Without it, every row is read.

## 1. How a B-tree works

**In simple words:** A phone book with a contents page. Root page, then a middle page, then the page with the name. Three or four steps find one row in millions.

| Action | Meaning |
|---|---|
| **Seek** | walk the tree straight to the rows |
| **Scan** | read all the pages |

## 2. Clustered and nonclustered

**In simple words:** The clustered index **is** the book, printed in order. A nonclustered index is the list at the back that says where to look.

| | Clustered | Nonclustered |
|---|---|---|
| Holds | the whole row | the key plus a pointer to the row |
| Per table | one | many |
| Typical key | small, unique, ever increasing | columns you filter and join on |

A table without a clustered index is a **heap**.

~~~sql
CREATE CLUSTERED INDEX CIX_orders ON dbo.orders(order_id);
CREATE NONCLUSTERED INDEX IX_orders_customer ON dbo.orders(cust_id);
~~~

If order_id is already a primary key, it usually has the clustered index.

## 3. Key lookups and covering indexes

**In simple words:** The back index gives a page number, so you still turn to the page. Doing that 100,000 times is slow. A **covering** index writes the answer right in the index.

~~~sql
SELECT order_date, amount FROM dbo.orders WHERE cust_id = 7;

CREATE NONCLUSTERED INDEX IX_orders_customer_cover
ON dbo.orders(cust_id)
INCLUDE (order_date, amount);     -- no key lookup needed
~~~

## 4. Composite indexes: column order matters

**In simple words:** A phone book sorted by surname, then first name, is useless if you only know the first name.

An index on (cust_id, order_date):

| Filter | Can it seek? |
|---|---|
| cust_id = 7 | yes |
| cust_id = 7 AND order_date >= '2026-01-01' | yes |
| order_date >= '2026-01-01' | no |

Put equality columns first, then the range column.

## 5. Filtered and unique indexes

~~~sql
CREATE INDEX IX_orders_open ON dbo.orders(order_date) WHERE status = 'open';
CREATE UNIQUE INDEX UX_orders_no ON dbo.orders(order_no);
~~~

A filtered index is small and cheap when you always ask for the same slice.

## 6. Columnstore indexes

**In simple words:** Store each **column** together instead of each row. To add up amounts, you read only the amount column.

~~~sql
CREATE CLUSTERED COLUMNSTORE INDEX CCI_sales ON dbo.fact_sales;
~~~

Great compression and fast totals over millions of rows. Rows are kept in groups of up to about 1 million. Poor for fetching single rows.

## 7. The price of an index

**In simple words:** Every index is another list to update whenever the book changes.

- Slower INSERT, UPDATE and DELETE.
- More storage and longer backups.
- Random keys such as GUIDs cause **page splits** and fragmentation.

Find unused ones with sys.dm_db_index_usage_stats. Treat missing-index suggestions as hints, not orders.

## 8. Why an index is ignored

- A function around the column: YEAR(order_date) = 2026.
- A data type mismatch that converts the column.
- LIKE '%abc' with a leading wildcard.
- The filter returns so many rows that a scan is cheaper.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL InnoDB | Cloud warehouses |
|---|---|---|---|---|
| Clustered | yes | no (CLUSTER is one-off) | primary key | no classic indexes |
| Covering | INCLUDE | INCLUDE (11+) | composite key | pruning by partition or clustering |

## 9. Going deeper: Sargable conditions

An index can be searched when the condition compares the column itself with a value. Wrapping the column in a function, such as YEAR(order_date) = 2027, usually forces every row to be examined. Write a range instead: order_date from 1 January and below 1 January of the next year.

Matching data types matters too; an implicit conversion on the column side can have the same effect.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:index-explorer}}

## Common mistakes

- Indexing every column.
- Wrong column order in a composite index.
- Forgetting to index foreign keys.
- A wide or random clustered key.
- Never removing unused indexes.

## Interview tip

"Clustered vs nonclustered?" One stores the rows in key order, one per table. The other is a separate structure pointing to rows. Follow-up: "What is a covering index?" An index holding every column the query needs.

## Recap in simple words

1. An **index** avoids reading everything.
2. **Seek** jumps, **scan** reads all.
3. **Clustered** is the table itself.
4. **Covering** avoids lookups.
5. **Column order** matters.
6. Indexes **cost** writes and space.

## Why: where indexing is used in production

| Where | How |
|---|---|
| **Application queries** | Seeks keep login and order pages fast. |
| **ETL** | Index the MERGE match key; some loads drop and rebuild indexes. |
| **Warehouses** | Clustered columnstore on fact tables. |
| **Incidents** | A new filter with no index causes CPU spikes. |

**Real scenario:** ChaiKart's order history page took 8 seconds, scanning 10 million orders to find one customer. One index on (cust_id) with INCLUDE brought it to 20 milliseconds.
`;

export const questions = [
  { id: 'sql-q61', topic: 'sql-l13', q: 'How many clustered indexes can ChaiKart\'s orders table have?', options: ['Many', 'One', 'Two', 'One per column'], answer: 1, exp: 'The clustered index defines how the rows themselves are stored, so there can be only one.' },
  { id: 'sql-q62', topic: 'sql-l13', q: 'ChaiKart\'s orders has an index on (cust_id, order_date). Which filter cannot seek on it?', options: ['cust_id = 7', 'cust_id = 7 AND order_date = \'2026-01-01\'', 'cust_id = 7 AND order_date > \'2026-01-01\'', 'order_date = \'2026-01-01\''], answer: 3, exp: 'Without the leading column the sorted order does not help.' },
  { id: 'sql-q63', topic: 'sql-l13', q: 'ChaiKart adds a covering index for the order history page. What does it avoid?', options: ['Transactions', 'Statistics', 'Key lookups', 'Locks entirely'], answer: 2, exp: 'All needed columns are in the index, so the base row is never visited.' },
  { id: 'sql-q64', topic: 'sql-l13', q: 'Which ChaiKart workload suits a columnstore index best?', options: ['Totals over millions of rows', 'Fetching one row by id', 'Very frequent single-row updates', 'A 100-row lookup table'], answer: 0, exp: 'It reads only the needed columns and compresses them well.' },
  { id: 'sql-q65', topic: 'sql-l13', q: 'What is a cost of adding more indexes to ChaiKart\'s orders table?', options: ['SELECT always gets slower', 'Constraints stop working', 'Joins are no longer possible', 'Writes get slower and storage grows'], answer: 3, exp: 'Every insert, update and delete must maintain the indexes too.' },
];

export const flashcards = [
  { id: 'sql-f49', topic: 'sql-l13', front: 'Seek vs scan?', back: 'Seek walks the tree to the rows. Scan reads all the pages. (ChaiKart: finding order 105.)' },
  { id: 'sql-f50', topic: 'sql-l13', front: 'Clustered vs nonclustered?', back: 'Clustered: the table stored in key order, one only. Nonclustered: separate copy of keys with row pointers, many. (ChaiKart: finding order 105.)' },
  { id: 'sql-f51', topic: 'sql-l13', front: 'What is a covering index?', back: 'One that holds every column a query needs, often using INCLUDE. (ChaiKart: finding order 105.)' },
  { id: 'sql-f52', topic: 'sql-l13', front: 'Composite index column order?', back: 'Equality columns first, then the range column. The leading column must be filtered to seek. (ChaiKart: finding order 105.)' },
];
