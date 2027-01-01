export const note = `
# Storage engine internals

**In simple words:** The database is a **library**. Rows are sentences, **pages** are pages, and the memory is your desk. You work fast with what is already on the desk.

## The ChaiKart example

ChaiKart's orders table is stored as 8 KB pages. Asking for order 102 pulls its whole page into memory, so asking for order 101 next needs no disk read.

## 1. Pages and extents

| Unit | Size | Meaning |
|---|---|---|
| Page | 8 KB | smallest unit read or written |
| Extent | 8 pages (64 KB) | unit of space allocation |

A row stored in the page can be at most 8,060 bytes. Larger variable columns move to **row-overflow** or **LOB** pages.

**Why it matters:** narrow rows mean more rows per page, so fewer reads.

## 2. Files

| File | Holds |
|---|---|
| .mdf, .ndf | data and indexes |
| .ldf | the transaction log (Lesson 23) |
| tempdb | temporary objects, sorts, row versions |

## 3. Heaps and B-trees

A **heap** has no order. An update that no longer fits can leave a **forwarding pointer**, causing extra reads. A **clustered index** keeps rows in key order.

## 4. Page splits and fill factor

**In simple words:** A full shelf gets a new book in the middle, so half the books move to a new shelf.

Random keys cause splits, fragmentation and extra log. **Fill factor** leaves free space when an index is built or rebuilt.

~~~sql
ALTER INDEX IX_orders_customer ON dbo.orders REBUILD WITH (FILLFACTOR = 90);
~~~

## 5. The buffer pool

**In simple words:** The desk in memory.

- **Logical read:** page found or used in memory.
- **Physical read:** page fetched from disk.
- Changes are made in memory first (a **dirty page**).

## 6. Write-ahead logging and checkpoint

The log record is written to disk **before** the changed data page. A **checkpoint** later writes dirty pages, which shortens recovery after a crash. The **lazy writer** frees memory when needed.

## 7. Compression

| Type | Idea |
|---|---|
| ROW | store values in only the bytes they need |
| PAGE | also reuse repeated values within a page |
| Columnstore | column by column, very high ratio |

Compression saves I/O and memory and costs some CPU.

## Dialect differences

| | SQL Server | PostgreSQL | MySQL InnoDB | Cloud warehouses |
|---|---|---|---|---|
| Page size | 8 KB | 8 KB (default) | 16 KB (default) | large compressed files or micro-partitions |
| Log | transaction log | WAL | redo log | managed |

## 8. Going deeper: Why sequential beats random

Reading neighbouring pages is much cheaper than jumping around, which is why a scan can beat thousands of individual lookups. Page splits scatter related rows and leave pages partly empty, increasing the pages needed for the same data.

Row size matters as well: wider rows mean fewer rows per page, more reads and less useful memory. Choose the smallest suitable data types.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:storage-explorer}}

## Common mistakes

- Using huge data types "just in case".
- Random GUID clustered keys.
- Shrinking database files regularly.
- Leaving large heaps with many updates.

## Interview tip

"Logical vs physical reads?" Logical is from memory, physical from disk. Tune for fewer logical reads.

## Recap in simple words

1. Data lives in **8 KB pages**.
2. **Memory** is the desk.
3. **Log first**, data later.
4. **Page splits** come from random inserts.
5. Narrow rows are cheaper.

## Why: where this is used in production

| Where | How |
|---|---|
| **Capacity planning** | Row size times row count predicts storage. |
| **Performance** | Memory pressure shows as many physical reads. |
| **Large loads** | Ordered keys and compression cut time. |
| **Cost** | Smaller data means cheaper cloud storage and I/O. |

**Real scenario:** ChaiKart keyed orders with a random GUID. The table fragmented within a day and loads slowed. An increasing order_id stopped the page splits.
`;

export const questions = [
  { id: 'sql-q101', topic: 'sql-l21', q: 'ChaiKart\'s orders are stored in pages. What is the size of a SQL Server page?', options: ['8 KB', '4 KB', '64 KB', '1 MB'], answer: 0, exp: 'Eight pages make a 64 KB extent.' },
  { id: 'sql-q102', topic: 'sql-l21', q: 'ChaiKart commits an order. What does write-ahead logging mean?', options: ['Data is written before the log', 'No log is kept', 'Only reads are logged', 'The log record reaches disk before the data page'], answer: 3, exp: 'That guarantees committed changes can be recovered.' },
  { id: 'sql-q103', topic: 'sql-l21', q: 'Reading order 101, what is a physical read?', options: ['A page found in memory', 'A page fetched from disk', 'A log backup', 'An index rebuild'], answer: 1, exp: 'Logical reads are served through the buffer pool.' },
  { id: 'sql-q104', topic: 'sql-l21', q: 'Which most often causes page splits in ChaiKart\'s orders table?', options: ['Ever increasing keys', 'SELECT queries', 'Views', 'Random key inserts'], answer: 3, exp: 'Inserting into the middle of full pages forces splits.' },
  { id: 'sql-q105', topic: 'sql-l21', q: 'What does fill factor control on ChaiKart\'s indexes?', options: ['The number of files', 'Log retention', 'Free space left in index pages when built', 'Isolation level'], answer: 2, exp: 'Spare room reduces splits from later inserts.' },
];

export const flashcards = [
  { id: 'sql-f81', topic: 'sql-l21', front: 'Page and extent?', back: 'Page 8 KB. Extent 8 pages, 64 KB. (ChaiKart: the pages holding orders.)' },
  { id: 'sql-f82', topic: 'sql-l21', front: 'Logical vs physical read?', back: 'Logical: via memory. Physical: from disk. (ChaiKart: the pages holding orders.)' },
  { id: 'sql-f83', topic: 'sql-l21', front: 'What is a checkpoint?', back: 'Writing dirty pages to disk to shorten recovery. (ChaiKart: the pages holding orders.)' },
  { id: 'sql-f84', topic: 'sql-l21', front: 'What is a page split?', back: 'A full page is divided to make room, causing fragmentation and log. (ChaiKart: the pages holding orders.)' },
];
