export const note = `
# Reusable code

**In simple words:** Put a job in a function with a clear input and output. Put related functions in a module.

## The ChaiKart example

The order total is needed by the report, the invoice and the test. Write it once.

## 1. A function

~~~python
def order_total(lines, discount=0):
    '''Sum qty times price, minus a discount.'''
    return sum(l["qty"] * l["price"] for l in lines) - discount
~~~

Parameters are inputs; return gives the result. A function without return gives None.

## 2. Arguments

Arguments can be passed by position or by name. Defaults are evaluated once, when the function is defined, so never use a list or dict as a default.

## 3. Scope

Names created inside a function are local. Changing global values from many places makes bugs hard to find; pass values in and return them instead.

## 4. Pure functions

A function whose result depends only on its inputs, with no side effects, is easy to test and safe to rerun.

## 5. Modules

A file is a module; a folder of modules is a package.

~~~python
from chaikart.totals import order_total

if __name__ == "__main__":
    main()
~~~

The last two lines run main only when the file is executed, not when it is imported.

## 6. Going deeper: Keyword-only arguments

A star in the parameter list forces later arguments to be named, as in def load(path, *, overwrite=False). The call load(p, overwrite=True) is then readable, and nobody can pass True by position by accident.

Keep a function at one level of detail: either it decides what to do or it does one step. Functions that fetch, clean and save at once are hard to reuse.

## Common mistakes

- Printing instead of returning.
- Naming your file csv.py or json.py, which hides the standard module.
- Doing work at import time.

## Interview tip

Say why a pure transformation is easier to test and backfill.
`;

export const questions = [
  { id: 'py-q41', topic: 'py-l09', q: "A function with no return gives?", options: ["0", "An error", "None", "An empty string"], answer: 2, exp: "Correct answer: None." },
  { id: 'py-q42', topic: 'py-l09', q: "When is a default argument value evaluated?", options: ["At every call", "Once, when the function is defined", "Never", "Only on errors"], answer: 1, exp: "Correct answer: Once, when the function is defined." },
  { id: 'py-q43', topic: 'py-l09', q: "The main guard runs code when?", options: ["The file is executed directly", "The file is imported", "Python is installed", "A test fails"], answer: 0, exp: "Correct answer: The file is executed directly." },
  { id: 'py-q44', topic: 'py-l09', q: "A pure function?", options: ["Writes to a database", "Reads global state", "Prints its result only", "Depends only on its inputs and changes nothing else"], answer: 3, exp: "Correct answer: Depends only on its inputs and changes nothing else." },
  { id: 'py-q45', topic: 'py-l09', q: "Why not name a file csv.py?", options: ["It is too short", "CSV files are banned", "It disables imports of all modules", "It hides the standard csv module"], answer: 3, exp: "Correct answer: It hides the standard csv module." },
];

export const flashcards = [
  { id: 'py-f33', topic: 'py-l09', front: "def?", back: "Defines a function." },
  { id: 'py-f34', topic: 'py-l09', front: "return?", back: "Gives back the result." },
  { id: 'py-f35', topic: 'py-l09', front: "Module?", back: "A Python file." },
  { id: 'py-f36', topic: 'py-l09', front: "Main guard?", back: "Runs only when executed." },
];
