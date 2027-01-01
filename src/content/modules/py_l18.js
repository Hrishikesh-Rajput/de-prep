export const note = `
# Say what you expect

**In simple words:** Type hints document your code. Validation checks the data that actually arrives.

## The ChaiKart example

The feed sends quantity as "five".

## 1. Type hints

~~~python
def order_total(lines: list[dict], discount: int = 0) -> int:
    ...
~~~

Python does **not** enforce them when the program runs. A checker such as mypy or your editor reads them and warns before you run.

## 2. Validation

Check values at the edge, where data enters.

~~~python
def parse_line(raw: dict) -> dict:
    qty = int(raw["qty"])
    if qty <= 0:
        raise ValueError("qty must be positive")
    return {"item": raw["item"].strip(), "qty": qty}
~~~

## 3. Libraries

Pydantic builds checked objects from raw data and reports every problem. pandera and Great Expectations check tables.

## 4. What to check

| Check | Example |
|---|---|
| required | order_id present |
| type | qty is a number |
| range | qty above 0 |
| set | status is new, paid or shipped |
| cross-field | shipped date not before order date |

## 5. Trust inside, check outside

Validate once at the boundary, then pass clean objects through the rest of the code.

## 6. On failure

Record the row and the reason. Stop the run if too many fail.

## 7. Going deeper: Optional values

A value that may be missing should say so in its type, which reminds the reader and the checker to handle it. Decide per field whether missing is allowed, has a default or rejects the row.

Beware of silent conversion: turning 2.9 into an integer drops the fraction. Validation should refuse values it would have to alter in a way that changes meaning.

## Common mistakes

- Believing hints protect you from bad input.
- Using assert for data checks; it can be switched off with -O.

## Interview tip

Separate static checking from run-time validation.
`;

export const questions = [
  { id: 'py-q86', topic: 'py-l18', q: "Are type hints enforced at run time by Python?", options: ["No", "Yes", "Only in loops", "Only for int"], answer: 0, exp: "Correct answer: No." },
  { id: 'py-q87', topic: 'py-l18', q: "Where should input be validated?", options: ["Only in the report", "Never", "After publishing", "Where data enters"], answer: 3, exp: "Correct answer: Where data enters." },
  { id: 'py-q88', topic: 'py-l18', q: "Which reads hints before running?", options: ["vacuum", "Kafka", "mypy", "pip freeze"], answer: 2, exp: "Correct answer: mypy." },
  { id: 'py-q89', topic: 'py-l18', q: "Why not use assert for data checks?", options: ["It is too slow", "It only works on text", "It can be disabled", "It deletes rows"], answer: 2, exp: "Correct answer: It can be disabled." },
  { id: 'py-q90', topic: 'py-l18', q: "status must be new, paid or shipped. This is a?", options: ["Type hint only", "Set check", "Join", "Index"], answer: 1, exp: "Correct answer: Set check." },
];

export const flashcards = [
  { id: 'py-f69', topic: 'py-l18', front: "Type hint?", back: "Expected type, not enforced." },
  { id: 'py-f70', topic: 'py-l18', front: "mypy?", back: "Static type checker." },
  { id: 'py-f71', topic: 'py-l18', front: "Validation?", back: "Run-time check of data." },
  { id: 'py-f72', topic: 'py-l18', front: "Boundary?", back: "Where data enters." },
];
