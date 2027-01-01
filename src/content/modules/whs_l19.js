export const note = `
# Prove the numbers

**In simple words:** Check every load, and compare totals with the source.

## The ChaiKart example

The warehouse says 750; the shop database says 770.

## 1. Keys are not enforced everywhere

Many warehouses accept primary and foreign key declarations without enforcing them. Test uniqueness yourself.

## 2. Checks

| Check | Question |
|---|---|
| uniqueness | one row per order line? |
| completeness | any NULL keys? |
| referential | every sale has a customer? |
| volume and freshness | enough and recent? |
| reconciliation | totals match the source? |

## 3. Reconcile

Compare counts and sums for the same closed period. Differences in time zone or late orders are common causes.

~~~sql
SELECT order_id, COUNT(*) FROM sales GROUP BY order_id HAVING COUNT(*) > 1;
~~~

## 4. Act

Block publishing on serious failures, warn on minor ones, and keep results over time.

## Common mistakes

- Trusting a declared primary key.
- Comparing periods that do not match.

## Interview tip

Explain how you would chase a 20 rupee difference.
`;

export const questions = [
  { id: 'whs-q91', topic: 'whs-l19', q: "Do all warehouses enforce primary keys?", options: ["No", "Yes", "Only for text", "Only on Mondays"], answer: 0, exp: "Correct answer: No." },
  { id: 'whs-q92', topic: 'whs-l19', q: "Reconciliation compares?", options: ["Two fonts", "Two passwords", "Cluster sizes", "Warehouse totals with the source"], answer: 3, exp: "Correct answer: Warehouse totals with the source." },
  { id: 'whs-q93', topic: 'whs-l19', q: "Which finds duplicates?", options: ["ORDER BY", "LIMIT 1", "SELECT *", "GROUP BY with HAVING COUNT above 1"], answer: 3, exp: "Correct answer: GROUP BY with HAVING COUNT above 1." },
  { id: 'whs-q94', topic: 'whs-l19', q: "A common cause of a daily mismatch?", options: ["Column colour", "Compression", "Different time zones", "Role names"], answer: 2, exp: "Correct answer: Different time zones." },
  { id: 'whs-q95', topic: 'whs-l19', q: "On a serious failed check?", options: ["Publish anyway", "Do not publish", "Delete the source", "Hide the report"], answer: 1, exp: "Correct answer: Do not publish." },
];

export const flashcards = [
  { id: 'whs-f73', topic: 'whs-l19', front: "Unique test?", back: "Group and count." },
  { id: 'whs-f74', topic: 'whs-l19', front: "Referential test?", back: "Missing parents." },
  { id: 'whs-f75', topic: 'whs-l19', front: "Reconcile?", back: "Match the source." },
  { id: 'whs-f76', topic: 'whs-l19', front: "Publish gate?", back: "Stop bad data." },
];
