export const note = `
# Key-value

**In simple words:** Give a key, get a value. Very fast, and that is nearly all it does.

## The ChaiKart example

The shopping cart of each visitor.

## 1. Shape

~~~text
SET cart:asha "pen:5,book:1"
GET cart:asha
EXPIRE cart:asha 3600
~~~

Examples: Redis, Amazon DynamoDB (also document-like).

## 2. Good for

Caches, sessions, carts, counters, rate limits.

## 3. Weak at

Queries by value, such as "who has a pen in the cart?", and joins.

A cache must be refreshed or expired, or it serves old data.

## 4. Going deeper: Cache patterns

In cache-aside, the application reads the cache, falls back to the database and stores the result. On a change it updates the database and removes the cached key.

When a popular key expires, many requests may hit the database at once. Adding slightly random expiry times and letting one request rebuild the value reduces that surge.

## 5. In more depth: Beyond simple values

Stores such as Redis also offer lists, sets, sorted sets and counters. A sorted set keeps a live top-ten of products; an atomic increment counts visits without reading first.

**Eviction** decides what is removed when memory fills, often the least recently used key. A cache may evict freely; a store of record must not.

In a distributed key-value store the key decides the node, usually by hashing. Consistent hashing lets nodes be added while moving only a share of keys.

A single very popular key, a hot key, overloads one node however many there are. Spread it over several copies or cache it in the application.

ChaiKart keeps carts for a day, a sorted set of today's best sellers and a counter per product page.

## Common mistakes

- Using it as the only store for data that must not be lost without checking persistence.
- Keys with no expiry filling memory.

## Interview tip

Explain cache hit, miss and expiry.
`;

export const questions = [
  { id: 'nsq-q6', topic: 'nsq-l02', q: "Key-value stores are best at?", options: ["Lookup by key", "Complex joins", "Ad hoc reports", "Foreign keys"], answer: 0, exp: "Correct answer: Lookup by key." },
  { id: 'nsq-q7', topic: 'nsq-l02', q: "A cache miss means?", options: ["The server crashed", "The value is correct", "Data is encrypted", "The key is not there, go to the source"], answer: 3, exp: "Correct answer: The key is not there, go to the source." },
  { id: 'nsq-q8', topic: 'nsq-l02', q: "EXPIRE is used to?", options: ["Sort values", "Add a column", "Remove a key after a time", "Join keys"], answer: 2, exp: "Correct answer: Remove a key after a time." },
  { id: 'nsq-q9', topic: 'nsq-l02', q: "Which query is hard?", options: ["Get Asha's cart", "Delete one key", "Find all carts containing a pen", "Set a value"], answer: 2, exp: "Correct answer: Find all carts containing a pen." },
  { id: 'nsq-q10', topic: 'nsq-l02', q: "Risk of caching prices without expiry?", options: ["Too many joins", "Stale prices", "Lost schema", "No keys"], answer: 1, exp: "Correct answer: Stale prices." },
];

export const flashcards = [
  { id: 'nsq-f5', topic: 'nsq-l02', front: "GET?", back: "Read by key." },
  { id: 'nsq-f6', topic: 'nsq-l02', front: "TTL?", back: "Time to live." },
  { id: 'nsq-f7', topic: 'nsq-l02', front: "Hit?", back: "Found in cache." },
  { id: 'nsq-f8', topic: 'nsq-l02', front: "Miss?", back: "Fetch from source." },
];
