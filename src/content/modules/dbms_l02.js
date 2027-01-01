export const note = `
# Three levels of a database

**In simple words:** What users see, what the data means, and how it sits on disk are kept apart, so one can change without breaking the others.

## The ChaiKart example

The rider sees name and city. The database holds full customer records. On disk these are pages and indexes. Moving to a faster disk must not change the rider's screen.

## 1. The three levels

| Level | Describes | ChaiKart |
|---|---|---|
| **External (view)** | what one user sees | rider: name, city |
| **Conceptual (logical)** | all tables and rules | customers(cust_id, name, city, phone) |
| **Internal (physical)** | how it is stored | pages, indexes, files |

## 2. Data independence

| Kind | You change | Without changing |
|---|---|---|
| **Logical** | the conceptual schema, such as adding a column | user views and programs |
| **Physical** | storage, such as adding an index | the conceptual schema |

Physical independence is easier to achieve than logical independence.

## 3. Schema and instance

The **schema** is the design. The **instance** is the data in it at one moment. Schemas change rarely, instances constantly.

## 4. Mappings

A **mapping** translates requests between levels.

- **External to conceptual:** the rider view "name, city" maps to columns of customers.
- **Conceptual to internal:** the customers table maps to pages and indexes.

When a level changes, you repair the mapping, not every program. That is where data independence comes from.

## 5. Why views help

- **Simplicity:** the rider sees only what the job needs.
- **Security:** phone numbers can be left out of a view.
- **Stability:** a view can keep an old column name after the table changes.

## 6. The catalog

Schemas and mappings are stored in the **system catalog**. In SQL databases you can usually query it, for example through INFORMATION_SCHEMA.

## 7. Limits of logical independence

Adding a column is usually safe. Removing or splitting a column that a view uses is harder: the view must be able to rebuild the old answer.

## 8. Going deeper: Who works at each level

End users and report builders work at the external level. Data modelers and developers work at the conceptual level. Database administrators tune the internal level.

Real products do not draw three hard boundaries, but the idea still guides design: expose views or an interface to consumers, so that table changes behind them can be managed without breaking everyone at once.

## Common mistakes

- Swapping the two kinds of independence.
- Calling today's rows the schema.

## Interview tip

Give one example of each kind of independence.
`;

export const questions = [
  { id: 'dbms-q6', topic: 'dbms-l02', q: "ChaiKart's rider sees only name and city. Which level is that?", options: ["Internal", "Physical", "External", "Hardware"], answer: 2, exp: "Correct answer: External." },
  { id: 'dbms-q7', topic: 'dbms-l02', q: "Adding an index without changing any table definition shows which independence?", options: ["Logical data independence", "Physical data independence", "Referential integrity", "Atomicity"], answer: 1, exp: "Correct answer: Physical data independence." },
  { id: 'dbms-q8', topic: 'dbms-l02', q: "Adding a column while old views still work shows?", options: ["Logical data independence", "Physical data independence", "Durability", "Isolation"], answer: 0, exp: "Correct answer: Logical data independence." },
  { id: 'dbms-q9', topic: 'dbms-l02', q: "The rows in ChaiKart's tables right now are called?", options: ["The schema", "The view definition", "The data model", "The instance"], answer: 3, exp: "Correct answer: The instance." },
  { id: 'dbms-q10', topic: 'dbms-l02', q: "Pages and files belong to which level?", options: ["External", "Conceptual", "Internal", "View"], answer: 2, exp: "Correct answer: Internal." },
];

export const flashcards = [
  { id: 'dbms-f5', topic: 'dbms-l02', front: "Three levels?", back: "External, conceptual, internal." },
  { id: 'dbms-f6', topic: 'dbms-l02', front: "Logical independence?", back: "Change tables without breaking views or programs." },
  { id: 'dbms-f7', topic: 'dbms-l02', front: "Physical independence?", back: "Change storage without changing tables." },
  { id: 'dbms-f8', topic: 'dbms-l02', front: "Schema vs instance?", back: "Design vs the data at one moment." },
];
