export const note = `
# Values and decisions

**In simple words:** A variable is a name for a value. Every value has a type, and the type decides what you can do with it.

## The ChaiKart example

An order has an id, a customer name, an amount and a paid flag. Each is a different type.

## 1. Basic types

| Type | Example | Note |
|---|---|---|
| int | 250 | whole numbers of any size |
| float | 10.5 | approximate |
| str | "Asha" | text, cannot be changed in place |
| bool | True | True or False |
| NoneType | None | no value |

## 2. Names, not boxes

Assigning does not copy. Two names can refer to the same list, and a change through one is seen through the other. Numbers and strings cannot be changed in place, so this surprise happens with lists, dicts and sets.

## 3. Money and floats

Floats are stored in binary, so 0.1 + 0.2 is not exactly 0.3. For money use decimal.Decimal or whole paise as integers.

## 4. Control flow

~~~python
total = 0
for o in orders:
    if o["status"] != "paid":
        continue
    total += o["amount"]
~~~

if chooses, for repeats over items, while repeats until a condition fails. break leaves a loop; continue skips to the next item.

## 5. Truth values

0, "", [], {} and None count as false. Use "is None" when you mean missing, because 0 is a valid amount.

## 6. Going deeper: Integer division and conversion

The / operator always gives a float, while // gives the floor of the division. int() drops the fraction toward zero, and round() rounds halves to the nearest even number, so round(2.5) is 2.

Values read from files or APIs arrive as text. Convert them once at the edge and handle the failure there. bool("False") is True, because any non-empty string is true.

## Common mistakes

- Writing "if not amount" and treating a real 0 as missing.
- Comparing floats with ==.
- Using = where == is meant.

## Interview tip

Explain mutable and immutable with one example of each.
`;

export const questions = [
  { id: 'py-q36', topic: 'py-l08', q: "Which value means 'no value'?", options: ["0", "None", "False", "An empty string"], answer: 1, exp: "Correct answer: None." },
  { id: 'py-q37', topic: 'py-l08', q: "Which type is best for exact money?", options: ["float", "Decimal", "bool", "str with spaces"], answer: 1, exp: "Correct answer: Decimal." },
  { id: 'py-q38', topic: 'py-l08', q: "b = a where a is a list. Appending to b does what?", options: ["Changes the same list a refers to", "Copies the list first", "Raises an error", "Leaves a unchanged"], answer: 0, exp: "Correct answer: Changes the same list a refers to." },
  { id: 'py-q39', topic: 'py-l08', q: "Which is treated as false in an if?", options: ["'no'", "-1", "[0]", "0"], answer: 3, exp: "Correct answer: 0." },
  { id: 'py-q40', topic: 'py-l08', q: "continue inside a loop does?", options: ["Ends the program", "Ends the loop", "Skips to the next item", "Repeats the same item"], answer: 2, exp: "Correct answer: Skips to the next item." },
];

export const flashcards = [
  { id: 'py-f29', topic: 'py-l08', front: "Mutable types?", back: "list, dict, set." },
  { id: 'py-f30', topic: 'py-l08', front: "Immutable types?", back: "int, float, str, tuple, bool." },
  { id: 'py-f31', topic: 'py-l08', front: "Missing check?", back: "value is None." },
  { id: 'py-f32', topic: 'py-l08', front: "Money?", back: "Decimal or integer paise." },
];
