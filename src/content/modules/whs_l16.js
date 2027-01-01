export const note = `
# Where the money goes

**In simple words:** You pay for compute time or data scanned, plus storage.

## The ChaiKart example

The bill rose although the business did not.

## 1. Pricing shapes

| Model | Pay for | Control by |
|---|---|---|
| compute time | cluster seconds | size, auto-suspend |
| data scanned | bytes read per query | partitions, fewer columns |
| reserved capacity | committed slots or nodes | planning use |

## 2. Quick wins

- Auto-suspend idle clusters.
- Start small and size up only if needed.
- Require a date filter on large tables.
- Schedule heavy jobs no more often than needed.

## 3. Find the culprits

Rank queries, users and jobs by cost. A few usually account for most.

## 4. Guard rails

Budgets, alerts, resource monitors and maximum bytes billed. Tag workloads so costs have owners.

## 5. Bigger can be cheaper

A cluster twice the size that finishes in half the time costs about the same under time pricing. Measure it.

## Common mistakes

- A dashboard refreshing every minute for a report read daily.
- Auto-suspend switched off.

## Interview tip

Give the first three things you would check.
`;

export const questions = [
  { id: 'whs-q76', topic: 'whs-l16', q: "Under scan pricing, cost falls with?", options: ["Longer table names", "More users", "Bigger fonts", "Reading fewer columns and partitions"], answer: 3, exp: "Correct answer: Reading fewer columns and partitions." },
  { id: 'whs-q77', topic: 'whs-l16', q: "Auto-suspend saves money by?", options: ["Deleting data", "Compressing SQL", "Blocking users", "Stopping idle compute"], answer: 3, exp: "Correct answer: Stopping idle compute." },
  { id: 'whs-q78', topic: 'whs-l16', q: "Twice the size, half the time, costs about?", options: ["Four times more", "Nothing", "The same", "Half always"], answer: 2, exp: "Correct answer: The same." },
  { id: 'whs-q79', topic: 'whs-l16', q: "Best way to find waste?", options: ["Guess", "Rank queries and jobs by cost", "Delete at random", "Add clusters"], answer: 1, exp: "Correct answer: Rank queries and jobs by cost." },
  { id: 'whs-q80', topic: 'whs-l16', q: "A maximum bytes billed setting?", options: ["Rejects a query that would scan too much", "Speeds all queries", "Adds storage", "Creates views"], answer: 0, exp: "Correct answer: Rejects a query that would scan too much." },
];

export const flashcards = [
  { id: 'whs-f61', topic: 'whs-l16', front: "Compute pricing?", back: "Time times size." },
  { id: 'whs-f62', topic: 'whs-l16', front: "Scan pricing?", back: "Bytes read." },
  { id: 'whs-f63', topic: 'whs-l16', front: "Resource monitor?", back: "Spend limit." },
  { id: 'whs-f64', topic: 'whs-l16', front: "Owner?", back: "Every workload has one." },
];
