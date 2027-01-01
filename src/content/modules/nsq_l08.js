export const note = `
# More than strings

**In simple words:** Pick the structure that does the work for you.

## The ChaiKart example

Carts, best sellers and visit counts.

## 1. Structures

| Type | Use | Command |
|---|---|---|
| string | values, counters | SET, INCR |
| hash | object fields | HSET |
| list | queues | LPUSH, RPOP |
| set | unique members | SADD |
| sorted set | rankings | ZADD, ZINCRBY |

## 2. Atomic commands

Each command runs completely before the next, so INCR never loses a count.

## 3. Expiry

Set a time to live on keys that should disappear.

## 4. Persistence

Snapshots and an append log can survive restarts, with settings that decide how much may be lost.

## 5. Costs

Memory. Avoid commands that walk all keys in production.

## In more depth

**Cache aside.** Read the cache; on a miss read the database, store the value with an expiry, and return it. After an update, delete the cached key.

**Stampede.** When a popular key expires, many requests hit the database together. Vary expiry times or let one request refill it.

**Eviction.** With a memory limit set, Redis removes keys by a chosen policy. Know which, or important keys may vanish.

## Common mistakes

- Reading, adding and writing a counter from the app.
- Using KEYS on a large database.

## Interview tip

Choose a structure for a leaderboard.
`;

export const questions = [
  { id: 'nsq-q36', topic: 'nsq-l08', q: "Best for a ranking?", options: ["String", "Sorted set", "List only", "Hash only"], answer: 1, exp: "A sorted set keeps members ordered by score." },
  { id: 'nsq-q37', topic: 'nsq-l08', q: "INCR is safe because?", options: ["It is slow", "It is atomic", "It copies keys", "It uses SQL"], answer: 1, exp: "No other command can interleave, so no increment is lost." },
  { id: 'nsq-q38', topic: 'nsq-l08', q: "A hash stores?", options: ["Fields of one object", "Only numbers", "Files", "Tables joins"], answer: 0, exp: "A hash holds named fields under one key." },
  { id: 'nsq-q39', topic: 'nsq-l08', q: "TTL means?", options: ["Total table load", "Type list", "Transaction log", "Time to live"], answer: 3, exp: "The key is removed when its time runs out." },
  { id: 'nsq-q40', topic: 'nsq-l08', q: "KEYS on a huge database?", options: ["Is free", "Speeds reads", "Blocks the server for a while", "Adds replicas"], answer: 2, exp: "It walks every key while other commands wait." },
];

export const flashcards = [
  { id: 'nsq-f29', topic: 'nsq-l08', front: "INCR?", back: "Atomic counter." },
  { id: 'nsq-f30', topic: 'nsq-l08', front: "ZADD?", back: "Add with score." },
  { id: 'nsq-f31', topic: 'nsq-l08', front: "SADD?", back: "Unique member." },
  { id: 'nsq-f32', topic: 'nsq-l08', front: "EXPIRE?", back: "Set lifetime." },
];
