export const note = `
# Relational algebra

**In simple words:** A small set of operations that take tables and give tables. SQL queries are turned into these.

## The ChaiKart example

"Names of customers from Pune" first keeps Pune rows, then keeps the name column.

## 1. The operators

| Symbol | Name | Does |
|---|---|---|
| σ | selection | keeps rows |
| π | projection | keeps columns |
| ⋈ | join | combines matching rows |
| × | product | pairs every row with every row |
| ∪ | union | rows in either |
| − | difference | rows in first, not second |
| ρ | rename | renames |

~~~text
π name ( σ city = 'Pune' (customers) )
~~~

## 2. Rules to remember

- Projection removes duplicates in algebra. SQL needs DISTINCT.
- Union and difference need compatible columns.
- The product of 3 rows and 3 rows has 9 rows.

## 3. Why it matters

The optimizer rewrites the tree. Doing selection **early** means fewer rows to join.

## 4. Basic and derived operators

The usual basic set is selection, projection, union, difference, product and rename. Others can be built from these.

| Derived | Built from |
|---|---|
| Intersection | A − (A − B) |
| Theta join | a selection over a product |
| Natural join | product, selection on shared columns, then projection |

## 5. Join types

| Join | Keeps |
|---|---|
| **Inner** | matching rows only |
| **Left outer** | all left rows, NULLs where unmatched |
| **Right outer** | all right rows |
| **Full outer** | all rows from both |

Meera has no order, so only an outer join can show Meera next to orders.

## 6. Division

Division answers "for all" questions, such as: which customers bought **every** product?

## 7. Useful equivalences

- Two selections can be applied in either order.
- A selection on one table's columns can be pushed below a join.
- Join order can change without changing the result, which is why the optimizer may reorder joins.

## 8. Algebra and calculus

Algebra is **procedural**: it states the steps. Relational calculus is **declarative**: it states the condition the answer must satisfy. SQL borrows from both.

## 9. Going deeper: From SQL to a plan

A query is parsed, checked against the catalog and turned into an algebra tree. The optimizer applies equivalence rules to produce other trees with the same meaning, estimates their cost and chooses one.

Logical operators then become physical ones: a join may be a nested loop, a merge join or a hash join. The algebra states what is computed; the physical operator states how.

## Common mistakes

- Calling σ "SELECT". SQL's SELECT list is closer to π; σ is closer to WHERE.

## Interview tip

Write one query in both SQL and algebra.
`;

export const questions = [
  { id: 'dbms-q21', topic: 'dbms-l05', q: "Which operator keeps only Pune rows of ChaiKart customers?", options: ["Projection π", "Selection σ", "Union ∪", "Rename ρ"], answer: 1, exp: "Correct answer: Selection σ." },
  { id: 'dbms-q22', topic: 'dbms-l05', q: "Which operator keeps only the name column?", options: ["Projection π", "Selection σ", "Difference −", "Product ×"], answer: 0, exp: "Correct answer: Projection π." },
  { id: 'dbms-q23', topic: 'dbms-l05', q: "3 customers × 3 products gives how many rows?", options: ["6", "3", "27", "9"], answer: 3, exp: "Correct answer: 9." },
  { id: 'dbms-q24', topic: 'dbms-l05', q: "Customers who have no orders are found with which operator?", options: ["Union ∪", "Projection π alone", "Difference −", "Product × alone"], answer: 2, exp: "Correct answer: Difference −." },
  { id: 'dbms-q25', topic: 'dbms-l05', q: "Why does the optimizer apply selection early?", options: ["It adds columns", "Fewer rows reach the join", "It sorts the result", "It removes keys"], answer: 1, exp: "Correct answer: Fewer rows reach the join." },
];

export const flashcards = [
  { id: 'dbms-f17', topic: 'dbms-l05', front: "σ vs π?", back: "σ keeps rows, π keeps columns." },
  { id: 'dbms-f18', topic: 'dbms-l05', front: "Join?", back: "Product followed by keeping matching rows." },
  { id: 'dbms-f19', topic: 'dbms-l05', front: "Difference at ChaiKart?", back: "All customers minus those with orders gives Meera." },
  { id: 'dbms-f20', topic: 'dbms-l05', front: "Early selection?", back: "Filter first to shrink the work." },
];
