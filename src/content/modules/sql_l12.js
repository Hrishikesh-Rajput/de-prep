export const note = `
# Phase 1 review

**In simple words:** You have learned the building blocks. This lesson puts them side by side, so you know **which one to pick**.

Read each table, cover the right column, and test yourself.

## The ChaiKart example

Follow Meera's order through Phase 1: constraints check it, it lands in normalized tables, the procedure \`place_order\` writes it, a trigger logs it, and staff see it through a view.

## 1. Keys and constraints (Lessons 1 and 2)

| Idea | One line |
|---|---|
| Super key | any unique set of columns |
| Candidate key | a super key with nothing extra |
| Primary key | the chosen candidate: unique, never NULL, one per table |
| Foreign key | points to a row that must exist, or is NULL |
| Surrogate key | a meaningless id that never changes |
| UNIQUE | no duplicates; SQL Server allows one NULL |
| CHECK | a rule each row must not break |
| DEFAULT | the value used when none is given |

**Trap:** a CHECK passes when the result is unknown, so NULL gets through unless the column is NOT NULL.

## 2. Normalization (Lessons 3 and 4)

| Form | Rule in simple words |
|---|---|
| 1NF | one value per cell |
| 2NF | every non-key column needs the **whole** key |
| 3NF | non-key columns depend on the key, **not on each other** |
| BCNF | every determinant is a candidate key |
| Denormalize | copy data on purpose to read faster, and keep the copies in step |

## 3. Modeling (Lesson 5)

| Relationship | How to build it |
|---|---|
| One to one | foreign key with UNIQUE |
| One to many | foreign key on the "many" side |
| Many to many | junction table with two foreign keys |

## 4. Saved queries and temporary storage (Lessons 6 and 7)

| Object | Stores data? | Lives |
|---|---|---|
| View | no, only the query | until dropped |
| Indexed (materialized) view | yes | until dropped |
| CTE | no | one statement |
| #temp table | yes, in tempdb | session or procedure |
| @table variable | yes, in tempdb | one batch |

**Trap:** ROLLBACK undoes temp table changes but not table variable changes.

## 5. Programmable objects (Lessons 8 to 11)

| | Procedure | Function | Trigger | Cursor |
|---|---|---|---|---|
| Runs when | you EXEC it | used in a query | an event happens | your code loops |
| Changes data | yes | no | yes | yes |
| Takes parameters | yes | yes | no | no |
| Main risk | parameter sniffing | row-by-row cost | hidden, per statement | slow |

## 6. Which one should I use?

| Need | Choose |
|---|---|
| Stop bad values | constraint |
| Reuse a SELECT | view |
| Reuse a SELECT with parameters | inline table-valued function |
| Multi-step change with error handling | stored procedure |
| React automatically to a change | trigger, after checking simpler options |
| Reuse an intermediate result many times | #temp table |
| Update many rows | one set-based statement |

## 7. Practice scenario

A shop needs: customers, products, orders with several products, prices that must be positive, a history of price changes, a monthly sales report and a nightly load.

| Requirement | Solution |
|---|---|
| Many products per order | order_items junction table with key (order_id, prod_id) |
| Price at time of sale | store unit_price in order_items (deliberate denormalization) |
| Price above zero | CHECK (price > 0) |
| Price history | temporal table, or an AFTER UPDATE trigger |
| Monthly report | view, or indexed view if reads are heavy |
| Nightly load | procedure with transaction, TRY/CATCH and a batch id |

## 8. Going deeper: Putting the phase together

Design a small shop in this order: entities and keys, constraints, a normalization check, then indexes and views for the queries people really run. Reach for procedures, functions and triggers only when a rule cannot be stated as a constraint.

A useful self-test is to explain, for every object you create, which mistake it prevents or which question it answers. If there is none, leave it out.

## See it all in one picture

Tap a view, or use Prev and Next.

{{diagram:review-explorer}}

## Common mistakes

- Naming a candidate key that is not minimal.
- Treating 2NF and 3NF as the same rule.
- Forgetting to index foreign keys.
- Expecting a view to make a slow query faster.
- Writing triggers for one row.
- Looping when one statement would do.

## Interview tip

Answer in three steps: **define** it in one sentence, give a **small example**, then name one **trade-off**. That is what separates a senior answer from a memorised one.

## Recap in simple words

1. **Keys and constraints** keep data correct.
2. **Normalization** removes repeated facts.
3. **Views and temp objects** organise queries.
4. **Procedures, functions and triggers** are saved code, each with its own job.
5. **Think in sets**, not rows.

## Why: what Phase 1 prepares you for

| Where | How |
|---|---|
| **Interviews** | Keys, normalization, procedures vs functions and set-based thinking are asked very often. |
| **Pipelines** | Staging tables, MERGE procedures and constraints are daily work. |
| **Next phase** | Indexing, execution plans and transactions explain **why** the choices above are fast or slow. |

**Next:** Phase 2 starts with indexing. Take the module quiz and review your weak topics first.
`;

export const questions = [
  {
    id: 'sql-q56', topic: 'sql-l12',
    q: 'ChaiKart\'s order_items has key (order_id, prod_id) and a column item that depends only on prod_id. Which form is broken?',
    options: ['1NF', '2NF', '3NF only', 'None'],
    answer: 1,
    exp: 'A non-key column depends on part of the key. That is a partial dependency, which breaks 2NF.',
  },
  {
    id: 'sql-q57', topic: 'sql-l12',
    q: 'How does ChaiKart model many orders containing many products?',
    options: ['A list of product ids in the orders table', 'A junction table with foreign keys to both', 'One foreign key on products', 'A view joining the two tables'],
    answer: 1,
    exp: 'A junction table holds one row per order and product pair.',
  },
  {
    id: 'sql-q58', topic: 'sql-l12',
    q: 'ChaiKart needs reusable logic that takes a date range and can be used in FROM. What fits best?',
    options: ['A trigger', 'An inline table-valued function', 'A cursor', 'A CHECK constraint'],
    answer: 1,
    exp: 'It behaves like a view with parameters and can be joined like a table.',
  },
  {
    id: 'sql-q59', topic: 'sql-l12',
    q: 'Inside a ChaiKart transaction, which is undone by ROLLBACK?',
    options: ['Rows inserted into a @table variable', 'Rows inserted into a #temp table', 'Both', 'Neither'],
    answer: 1,
    exp: 'Temp tables take part in the transaction. Table variables keep their rows after a rollback.',
  },
  {
    id: 'sql-q60', topic: 'sql-l12',
    q: 'A ChaiKart product price must always be greater than zero. What is the best tool?',
    options: ['An AFTER trigger', 'A CHECK constraint (with NOT NULL)', 'A nightly cursor job', 'A view that hides bad rows'],
    answer: 1,
    exp: 'A constraint is declarative, cheap and cannot be bypassed by a forgetful application.',
  },
];

export const flashcards = [
  { id: 'sql-f45', topic: 'sql-l12', front: '2NF vs 3NF?', back: '2NF: no column depends on part of the key. 3NF: no column depends on another non-key column. (ChaiKart: Meera\'s order from checkout to report.)' },
  { id: 'sql-f46', topic: 'sql-l12', front: 'Procedure vs function?', back: 'Procedure: EXEC, can change data and handle errors. Function: used inside a query, cannot change data. (ChaiKart: Meera\'s order from checkout to report.)' },
  { id: 'sql-f47', topic: 'sql-l12', front: 'View vs indexed view?', back: 'A view stores only the query. An indexed view stores the result, so reads are faster and writes slower. (ChaiKart: Meera\'s order from checkout to report.)' },
  { id: 'sql-f48', topic: 'sql-l12', front: 'The Phase 1 habit to keep?', back: 'Put rules in constraints and work on whole sets, not row by row. (ChaiKart: Meera\'s order from checkout to report.)' },
];
