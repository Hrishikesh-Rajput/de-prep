export const note = `
# Your own types

**In simple words:** A class bundles data with the behaviour that belongs to it. A dataclass is a short way to describe a record.

## The ChaiKart example

An order line has an item, a quantity and a price. A plain dict lets a misspelled key slip in.

## 1. A dataclass

~~~python
from dataclasses import dataclass

@dataclass(frozen=True)
class Line:
    item: str
    qty: int
    price: int

    def amount(self):
        return self.qty * self.price
~~~

You get a constructor, a readable printout and equality for free. frozen=True stops later changes.

## 2. Class and object

The class is the blueprint. Each object holds its own values. self is the object a method was called on.

## 3. Why not only dicts

| dict | dataclass |
|---|---|
| any key accepted | fixed, named fields |
| typo found late | editor and type checker help |
| flexible for raw input | clear for cleaned data |

## 4. Default values

Use field(default_factory=list) for a list field, so each object gets its own list.

## 5. Where classes help pipelines

A source with connect, read and close. A validator. A configuration object. Write a plain function when there is no state to keep.

## 6. Context managers

A class with __enter__ and __exit__ works with the with statement and releases resources even after an error.

## 7. Going deeper: Equality and ordering

Two ordinary objects are equal only if they are the same object. A dataclass compares field values, which makes tests short. With order=True it can also be sorted by its fields in the order declared.

Composition is usually clearer than inheritance: a loader that has a validator is easier to change than a loader that is a kind of validator.

## Common mistakes

- Building deep class hierarchies for simple jobs.
- Expecting type hints on fields to reject wrong values; they do not.

## Interview tip

Say when you would pick a function, a dataclass or a full class.
`;

export const questions = [
  { id: 'py-q51', topic: 'py-l11', q: "A dataclass gives you automatically?", options: ["A database table", "Type checks at run time", "A constructor and equality", "Thread safety"], answer: 2, exp: "Correct answer: A constructor and equality." },
  { id: 'py-q52', topic: 'py-l11', q: "self refers to?", options: ["The class file", "The object the method was called on", "The Python process", "The previous object"], answer: 1, exp: "Correct answer: The object the method was called on." },
  { id: 'py-q53', topic: 'py-l11', q: "frozen=True means?", options: ["The program pauses", "Fields cannot be reassigned", "Memory is freed", "Values are encrypted"], answer: 1, exp: "Correct answer: Fields cannot be reassigned." },
  { id: 'py-q54', topic: 'py-l11', q: "A list field's default should use?", options: ["default_factory", "A shared list literal", "A global list", "A string"], answer: 0, exp: "Correct answer: default_factory." },
  { id: 'py-q55', topic: 'py-l11', q: "Do type hints reject wrong values at run time?", options: ["Yes, always", "Only for strings", "Only in dataclasses", "No"], answer: 3, exp: "Correct answer: No." },
];

export const flashcards = [
  { id: 'py-f41', topic: 'py-l11', front: "Class?", back: "Blueprint for objects." },
  { id: 'py-f42', topic: 'py-l11', front: "Dataclass?", back: "Class for holding data." },
  { id: 'py-f43', topic: 'py-l11', front: "Method?", back: "Function on a class." },
  { id: 'py-f44', topic: 'py-l11', front: "Context manager?", back: "Works with 'with'." },
];
