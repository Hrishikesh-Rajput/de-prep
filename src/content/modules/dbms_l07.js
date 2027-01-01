export const note = `
# Functional dependencies and closure

**In simple words:** If knowing one thing tells you another, that is a dependency. Follow the chain to see everything you can learn.

## The ChaiKart example

For sale(order_id, prod_id, cust_id, city, qty): the order tells the customer, the customer tells the city, and order plus product tells the quantity.

~~~text
order_id            -> cust_id
cust_id             -> city
order_id, prod_id   -> qty
~~~

## 1. Closure

The **closure** X+ is every attribute you can reach from X.

| Start | Closure |
|---|---|
| order_id | order_id, cust_id, city |
| order_id, prod_id | all five |

A set whose closure is everything is a **super key**. A minimal one is a **candidate key**. Here it is (order_id, prod_id).

## 2. Armstrong's axioms

| Rule | Says |
|---|---|
| Reflexivity | if Y is part of X, then X → Y |
| Augmentation | if X → Y, then XZ → YZ |
| Transitivity | if X → Y and Y → Z, then X → Z |

## 3. Kinds of dependency

| Kind | Meaning | Example |
|---|---|---|
| **Trivial** | right side is inside the left | order_id, city → city |
| **Partial** | depends on part of a candidate key | order_id → cust_id |
| **Transitive** | reaches through a non-key | order_id → cust_id → city |

Partial dependencies break 2NF. Transitive ones break 3NF.

## 4. More inference rules

| Rule | Says |
|---|---|
| Union | X → Y and X → Z give X → YZ |
| Decomposition | X → YZ gives X → Y and X → Z |
| Pseudotransitivity | X → Y and WY → Z give WX → Z |

## 5. Closure, step by step

1. Start the result with X.
2. Find a rule whose left side is inside the result.
3. Add its right side.
4. Repeat until nothing changes.

## 6. Canonical cover

A smallest equivalent set of rules: no extra attributes on the left and no rule that the others already imply.

## 7. Good decomposition

- **Lossless join:** joining the parts gives back exactly the original rows. For two tables, the shared columns must determine all of one of them.
- **Dependency preserving:** each rule can be checked without a join. BCNF cannot always keep this; 3NF can.

## 8. Going deeper: Worked key finding

For R(A, B, C, D) with A giving B and B giving C: D and A never appear on a right side, so they must be in every key. The closure of AD is A, D, B, C, which is everything, so AD is the only candidate key.

Then 2NF is broken, because B depends on A, which is only part of that key. Dependencies therefore show both the key and the problem.

## Common mistakes

- Reading a dependency from today's data only. It is a business rule.
- Reversing it: cust_id → city does not mean city → cust_id.

## Interview tip

To find a key, start with attributes that never appear on a right-hand side.
`;

export const questions = [
  { id: 'dbms-q31', topic: 'dbms-l07', q: "order_id → cust_id and cust_id → city. So order_id → city by which rule?", options: ["Reflexivity", "Augmentation", "Projection", "Transitivity"], answer: 3, exp: "Correct answer: Transitivity." },
  { id: 'dbms-q32', topic: 'dbms-l07', q: "With ChaiKart's three dependencies, what is the closure of order_id?", options: ["order_id only", "all five attributes", "order_id, cust_id, city", "order_id, qty"], answer: 2, exp: "Correct answer: order_id, cust_id, city." },
  { id: 'dbms-q33', topic: 'dbms-l07', q: "What is the candidate key of the sale relation?", options: ["order_id", "(order_id, prod_id)", "cust_id", "city"], answer: 1, exp: "Correct answer: (order_id, prod_id)." },
  { id: 'dbms-q34', topic: 'dbms-l07', q: "Attributes that appear on no right-hand side must be?", options: ["Part of every candidate key", "Removed", "NULL", "Foreign keys"], answer: 0, exp: "Correct answer: Part of every candidate key." },
  { id: 'dbms-q35', topic: 'dbms-l07', q: "Does cust_id → city imply city → cust_id?", options: ["Yes, always", "Only if city is text", "Only after indexing", "No, many customers can share a city"], answer: 3, exp: "Correct answer: No, many customers can share a city." },
];

export const flashcards = [
  { id: 'dbms-f25', topic: 'dbms-l07', front: "Closure?", back: "Everything determined by a set of attributes." },
  { id: 'dbms-f26', topic: 'dbms-l07', front: "Transitivity?", back: "X → Y and Y → Z gives X → Z." },
  { id: 'dbms-f27', topic: 'dbms-l07', front: "Candidate key test?", back: "Closure is everything and nothing can be removed." },
  { id: 'dbms-f28', topic: 'dbms-l07', front: "Where do dependencies come from?", back: "Business rules, such as one city per ChaiKart customer." },
];
