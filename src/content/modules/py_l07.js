export const note = `
# Testing

**In simple words:** Write small checks that run automatically, so a change cannot quietly break the totals.

## The ChaiKart example

A function computes the order total. Order 101 must be 250.

## 1. A pytest test

~~~python
def total(lines):
    return sum(l["qty"] * l["price"] for l in lines)

def test_order_101():
    lines = [{"qty": 5, "price": 10}, {"qty": 1, "price": 200}]
    assert total(lines) == 250
~~~

Run pytest. Files and functions starting with test_ are found automatically.

## 2. Kinds of test

| Kind | Checks |
|---|---|
| unit | one function, no network |
| integration | pieces together, such as a real database |
| data | the loaded data itself |

## 3. Make code testable

Keep calculations separate from reading and writing. Test edge cases: empty input, NULL, duplicates.

## 4. Fixtures and parameters

~~~python
import pytest

@pytest.mark.parametrize("qty,price,expected", [(5, 10, 50), (0, 10, 0)])
def test_amount(qty, price, expected):
    assert qty * price == expected
~~~

A **fixture** prepares something a test needs, such as a temporary folder; pytest provides tmp_path.

## 5. Replacing outside systems

Swap the API or database with a fake in unit tests, so they are fast and repeatable. Keep a few integration tests against the real thing.

## 6. What coverage means

Coverage shows which lines ran during tests. It does not show that the results were checked.

## 7. Going deeper: Tests that survive change

Test behaviour, not implementation: given these rows, expect this total. Such tests stay valid when the code is rewritten.

When a bug is found, first write a test that fails because of it, then fix the code. The test proves the fix and stops the bug from returning. A slow or flaky test soon gets ignored, so treat flakiness as a fault to repair.

## Common mistakes

- Testing only the happy path.
- Unit tests that need the production database.

## Interview tip

Name three edge cases for any transformation you describe.
`;

export const questions = [
  { id: 'py-q31', topic: 'py-l07', q: "A unit test checks?", options: ["The whole company network", "One function in isolation", "Only the server disk", "The user's screen only"], answer: 1, exp: "Correct answer: One function in isolation." },
  { id: 'py-q32', topic: 'py-l07', q: "pytest finds tests named?", options: ["test_...", "run_...", "main_...", "check only in capitals"], answer: 0, exp: "Correct answer: test_." },
  { id: 'py-q33', topic: 'py-l07', q: "Which is an edge case?", options: ["An empty list of lines", "The usual order", "A normal price", "A valid date"], answer: 0, exp: "Correct answer: An empty list of lines." },
  { id: 'py-q34', topic: 'py-l07', q: "Why separate calculation from input and output?", options: ["It runs on two servers", "It removes bugs by itself", "It avoids versioning", "It can be tested without files or databases"], answer: 3, exp: "Correct answer: It can be tested without files or databases." },
  { id: 'py-q35', topic: 'py-l07', q: "Should unit tests use the production database?", options: ["Yes", "Only for deletes", "No", "Only at night"], answer: 2, exp: "Correct answer: No." },
];

export const flashcards = [
  { id: 'py-f25', topic: 'py-l07', front: "Unit test?", back: "One function, fast, isolated." },
  { id: 'py-f26', topic: 'py-l07', front: "Integration test?", back: "Parts working together." },
  { id: 'py-f27', topic: 'py-l07', front: "assert?", back: "Fails the test if false." },
  { id: 'py-f28', topic: 'py-l07', front: "Edge cases?", back: "Empty, NULL, duplicate." },
];
