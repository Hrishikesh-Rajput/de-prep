export const note = `
# 4NF and 5NF

**In simple words:** Do not keep two unrelated lists in one table.

## The ChaiKart example

Asha has two phone numbers and likes two items. The lists are unrelated, but one table must store every combination: 2 x 2 = 4 rows.

## 1. Multivalued dependency

customer →→ phone means a customer has a set of phones, independent of the other columns.

## 2. 4NF

A table in BCNF is in 4NF when every non-trivial multivalued dependency has a superkey on the left. Fix by splitting:

| customer_phone | customer_likes |
|---|---|
| Asha, 98220 | Asha, Pen |
| Asha, 90000 | Asha, Book |

## 3. 5NF

Also called project-join normal form. It handles tables that can be rebuilt only by joining three or more smaller ones, because of a business rule linking them in pairs. It is rare in practice.

## 4. The ladder so far

| Form | Removes |
|---|---|
| 1NF | repeating groups and non-atomic values |
| 2NF | partial dependencies |
| 3NF | transitive dependencies on non-key columns |
| BCNF | any determinant that is not a super key |
| 4NF | independent multivalued facts |
| 5NF | join dependencies not implied by keys |

## 5. More about multivalued dependencies

They come in pairs. If customer →→ phone holds in (customer, phone, item), then customer →→ item holds too.

## 6. A join dependency

Suppose riders, shops and items follow this rule: if a rider serves a shop, the shop sells an item, and the rider carries that item, then the rider delivers that item to that shop. The three pairs can be stored separately and joined to rebuild the facts. Joining only two of them can invent rows that were never true.

## 7. Normalize or not

Transaction systems are usually normalized to about 3NF or BCNF. Analytics tables are often **denormalized** on purpose, trading repeated values for fewer joins.

## 8. Going deeper: How to notice these in practice

A table that grows as the product of two lists is the warning sign. Adding one phone forces several new rows, and forgetting one creates a contradiction.

Most designs that start from entities and relationships never create the problem, because each independent list naturally becomes its own table. 4NF and 5NF mainly explain why that design habit is right.

## Common mistakes

- Splitting lists that are actually related, such as a phone that belongs to a particular address.

## Interview tip

One example of two independent lists explains 4NF.
`;

export const questions = [
  { id: 'dbms-q36', topic: 'dbms-l08', q: "Asha has 2 phones and 3 liked items, all unrelated, in one table. How many rows?", options: ["6", "5", "3", "2"], answer: 0, exp: "Correct answer: 6." },
  { id: 'dbms-q37', topic: 'dbms-l08', q: "Which normal form removes independent multivalued facts?", options: ["1NF", "2NF", "3NF", "4NF"], answer: 3, exp: "Correct answer: 4NF." },
  { id: 'dbms-q38', topic: 'dbms-l08', q: "customer →→ phone is a?", options: ["Functional dependency", "Foreign key", "Multivalued dependency", "Join index"], answer: 2, exp: "Correct answer: Multivalued dependency." },
  { id: 'dbms-q39', topic: 'dbms-l08', q: "5NF deals with?", options: ["Partial dependencies", "Join dependencies", "Transitive dependencies", "Null values"], answer: 1, exp: "Correct answer: Join dependencies." },
  { id: 'dbms-q40', topic: 'dbms-l08', q: "ChaiKart splits the table into phones and likes. What is gained?", options: ["Each fact is stored once", "Queries need no joins ever", "Phones become numbers", "Rows become sorted"], answer: 0, exp: "Correct answer: Each fact is stored once." },
];

export const flashcards = [
  { id: 'dbms-f29', topic: 'dbms-l08', front: "4NF?", back: "No independent lists in one table." },
  { id: 'dbms-f30', topic: 'dbms-l08', front: "Multivalued dependency?", back: "One value determines a set, independent of other columns." },
  { id: 'dbms-f31', topic: 'dbms-l08', front: "5NF?", back: "Every join dependency follows from the keys." },
  { id: 'dbms-f32', topic: 'dbms-l08', front: "Symptom of a 4NF problem?", back: "Every combination has to be stored." },
];
