export const note = `
# How records are organized

**In simple words:** How rows are arranged decides how fast you can find them.

## The ChaiKart example

"Find order 105" and "orders from 103 to 105" are different questions, and different structures suit them.

## 1. File organizations

| Organization | Rows are | Good for | Poor for |
|---|---|---|---|
| Heap | wherever there is room | fast inserts | searching |
| Sequential | sorted by a key | ranges | inserts in the middle |
| Hashed | placed by a hash of the key | exact match | ranges |
| B+ tree | tree over sorted leaves | both | extra upkeep |

## 2. Hashing

A hash function maps a key to a bucket, for example order_id mod 3. Two keys in one bucket are a **collision**.

## 3. B+ tree

Inner nodes only guide. All entries are in the leaves, and the leaves are linked, so ranges are read in order. The tree stays balanced.

## 4. Pages and cost

Disks and databases move data in blocks called **pages**. The main cost of a query is how many pages it reads, not how many rows it returns.

## 5. Kinds of index

| Index | Meaning |
|---|---|
| **Primary** | built on the key that orders the file |
| **Clustering** | built on an ordering column that can repeat |
| **Secondary** | on a column that does not order the file |
| **Dense** | an entry for every search key value |
| **Sparse** | an entry per page; needs a sorted file |

In SQL Server, a **clustered index** stores the rows themselves in its leaves, so a table has only one.

## 6. Collisions and growth

Collisions are handled with overflow pages (chaining) or by trying another slot (open addressing). **Extendible** and **linear** hashing grow the number of buckets without rebuilding everything.

## 7. How a B+ tree grows

When a node is full it **splits** and sends a separator key upward. If the root splits, the tree gains one level. All leaves stay at the same depth, so every lookup costs about the same.

## 8. The price of indexes

Each index speeds some reads but must be updated on every insert and delete, and uses space.

## 9. Going deeper: Estimating tree height

If each node holds about 200 keys, three levels can address roughly 200 × 200 × 200 = 8 million entries, and the top levels are usually already in memory. This is why a lookup needs very few disk reads.

A composite index is ordered by its first column, then the second. It helps a search on the first column or both, and rarely a search on the second alone.

## Common mistakes

- Using a hash structure for range queries.
- Confusing a B tree with a B+ tree. A B+ tree keeps data entries only in leaves.

## Interview tip

"Why B+ trees in databases?" Shallow, balanced, and good at ranges.
`;

export const questions = [
  { id: 'dbms-q56', topic: 'dbms-l12', q: "ChaiKart needs exactly order 105. Which is ideal for pure equality?", options: ["Hashing", "Heap scan", "Reading every page", "A printed list"], answer: 0, exp: "Correct answer: Hashing." },
  { id: 'dbms-q57', topic: 'dbms-l12', q: "ChaiKart needs orders 103 to 105. Which suits best?", options: ["Hashing", "Heap with no index", "A random list", "B+ tree"], answer: 3, exp: "Correct answer: B+ tree." },
  { id: 'dbms-q58', topic: 'dbms-l12', q: "With order_id mod 3, orders 102 and 105 land?", options: ["In different buckets", "In bucket 105", "In the same bucket", "Nowhere"], answer: 2, exp: "Correct answer: In the same bucket." },
  { id: 'dbms-q59', topic: 'dbms-l12', q: "Where does a B+ tree keep its data entries?", options: ["Only in the root", "In the leaves", "In inner nodes only", "In the log"], answer: 1, exp: "Correct answer: In the leaves." },
  { id: 'dbms-q60', topic: 'dbms-l12', q: "A heap file is good at?", options: ["Fast inserts", "Range queries", "Sorted output", "Exact lookup without index"], answer: 0, exp: "Correct answer: Fast inserts." },
];

export const flashcards = [
  { id: 'dbms-f45', topic: 'dbms-l12', front: "Heap file?", back: "No order: quick inserts, slow search." },
  { id: 'dbms-f46', topic: 'dbms-l12', front: "Collision?", back: "Two keys hashing to one bucket." },
  { id: 'dbms-f47', topic: 'dbms-l12', front: "B+ tree leaves?", back: "Hold all entries and are linked." },
  { id: 'dbms-f48', topic: 'dbms-l12', front: "Hash vs B+ tree?", back: "Equality only vs equality and ranges." },
];
