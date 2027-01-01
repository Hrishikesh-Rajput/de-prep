export const note = `
# Bringing rows together

**In simple words:** Two rows can only join if they are on the same node.

## The ChaiKart example

Ten million sales join a hundred products.

## 1. Strategies

| Strategy | Movement | Good when |
|---|---|---|
| co-located | none | both distributed on the join key |
| broadcast | small table to all nodes | one side is small |
| redistribute | both tables reshuffled | both large |

## 2. Algorithms

On each node the join is usually a **hash join**: build a table in memory from the smaller side, then probe it.

## 3. Skew

If one customer has half the sales, one node does half the work. Handle the heavy key separately or salt it, and check for NULL keys piling up.

## 4. Type matching

Joining a number to text forces conversion on every row and can prevent co-location.

## 5. Reduce first

Filtering and aggregating before a join shrinks what has to move.

## Common mistakes

- Missing join condition, producing a cartesian product.
- Out-of-date statistics choosing a broadcast of a big table.

## Interview tip

Say which side you would broadcast and why.
`;

export const questions = [
  { id: 'whs-q66', topic: 'whs-l14', q: "A broadcast join copies?", options: ["The large table to one node", "Nothing at all", "Only column names", "The small table to every node"], answer: 3, exp: "Correct answer: The small table to every node." },
  { id: 'whs-q67', topic: 'whs-l14', q: "No movement is needed when?", options: ["Both are random", "One is CSV", "Tables are distributed on the join key", "Names match"], answer: 2, exp: "Correct answer: Tables are distributed on the join key." },
  { id: 'whs-q68', topic: 'whs-l14', q: "A hash join builds its table from?", options: ["The larger side always", "The smaller side", "Neither", "The result"], answer: 1, exp: "Correct answer: The smaller side." },
  { id: 'whs-q69', topic: 'whs-l14', q: "Half the rows share one key. Result?", options: ["Perfect balance", "One node is overloaded", "No join", "Smaller storage"], answer: 1, exp: "Correct answer: One node is overloaded." },
  { id: 'whs-q70', topic: 'whs-l14', q: "Joining int to text keys?", options: ["Forces conversion and hurts", "Is faster", "Is required", "Has no effect"], answer: 0, exp: "Correct answer: Forces conversion and hurts." },
];

export const flashcards = [
  { id: 'whs-f53', topic: 'whs-l14', front: "Co-located?", back: "No movement." },
  { id: 'whs-f54', topic: 'whs-l14', front: "Broadcast?", back: "Send the small side." },
  { id: 'whs-f55', topic: 'whs-l14', front: "Redistribute?", back: "Reshuffle by key." },
  { id: 'whs-f56', topic: 'whs-l14', front: "Skew?", back: "One hot key." },
];
