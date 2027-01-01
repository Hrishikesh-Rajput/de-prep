export const note = `
# Lists, dicts, sets and tuples

**In simple words:** Pick the container by how you will look things up.

## The ChaiKart example

Today's orders arrive in sequence (a list). Finding a customer by id should be instant (a dict). "Which cities do we serve?" needs no repeats (a set).

## 1. The four containers

| Type | Ordered | Changeable | Use for |
|---|---|---|---|
| list | yes | yes | rows in arrival order |
| tuple | yes | no | a fixed record, a dict key |
| dict | insertion order | yes | lookup by key |
| set | no | yes | uniqueness and membership |

~~~python
orders = [101, 102, 103]
names = {1: "Asha", 2: "Ravi"}
cities = {"Pune", "Mumbai", "Pune"}   # two items
~~~

## 2. Speed

Membership in a dict or set takes about the same time at any size. In a list it grows with the length. Joining two lists with nested loops is slow; build a dict first.

## 3. Comprehensions

~~~python
paid = [o["id"] for o in rows if o["status"] == "paid"]
~~~

## 4. Choosing in pipelines

| Task | Container |
|---|---|
| keep rows as they arrived | list |
| look a customer up while joining | dict |
| drop ids already loaded | set |
| group by two columns | dict with a tuple key |

## 5. Useful tools

collections has **defaultdict** for grouping and **Counter** for counting.

~~~python
from collections import defaultdict
total = defaultdict(int)
for o in orders:
    total[o["city"]] += o["amount"]
~~~

## 6. Copies

A slice or list(x) makes a shallow copy: the outer list is new, the dicts inside are shared. copy.deepcopy copies all levels.

## 7. Going deeper: Choosing keys for dictionaries

A key must be hashable, which in practice means it cannot change: strings, numbers and tuples work, lists do not. Use d.get(key) when a key may be absent and d[key] when absence is a bug that should fail.

Dictionaries trade memory for speed. Indexing ten million rows may not fit, which is when a database join is the better tool.

## Common mistakes

- Using a list as a lookup table.
- Writing a default argument such as def f(x=[]), which is shared between calls.

## Interview tip

Say how you would join two small datasets using a dict, and why it beats two loops.
`;

export const questions = [
  { id: 'py-q1', topic: 'py-l01', q: "Best for finding a customer by id?", options: ["dict", "list", "tuple", "string"], answer: 0, exp: "Correct answer: dict." },
  { id: 'py-q2', topic: 'py-l01', q: "Which removes duplicate cities?", options: ["list", "tuple", "range", "set"], answer: 3, exp: "Correct answer: set." },
  { id: 'py-q3', topic: 'py-l01', q: "Which cannot be changed after creation?", options: ["list", "dict", "tuple", "set"], answer: 2, exp: "Correct answer: tuple." },
  { id: 'py-q4', topic: 'py-l01', q: "Membership test grows with size in a?", options: ["set", "list", "dict", "frozenset"], answer: 1, exp: "Correct answer: list." },
  { id: 'py-q5', topic: 'py-l01', q: "Why avoid def f(x=[])?", options: ["It is a syntax error", "The list is shared between calls", "Lists cannot be passed", "It is always slow"], answer: 1, exp: "Correct answer: The list is shared between calls." },
];

export const flashcards = [
  { id: 'py-f1', topic: 'py-l01', front: "dict?", back: "Key to value lookup." },
  { id: 'py-f2', topic: 'py-l01', front: "set?", back: "Unique items, fast membership." },
  { id: 'py-f3', topic: 'py-l01', front: "tuple?", back: "Fixed ordered record." },
  { id: 'py-f4', topic: 'py-l01', front: "Join two lists efficiently?", back: "Index one in a dict, then loop the other once." },
];
