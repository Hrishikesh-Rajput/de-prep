export const note = `
# Putting it together

**In simple words:** Extract, transform, load, each as its own function, with checks and logs between them.

## The ChaiKart example

Every night: read orders.csv, clean it, and save the day's sales to a database.

## 1. Shape

~~~python
def extract(path): ...          # yields raw rows
def transform(rows): ...        # returns good, bad
def load(conn, day, good): ...  # replaces that day

def main(day):
    rows = extract(f"orders_{day}.csv")
    good, bad = transform(rows)
    load(conn, day, good)
    log.info("day=%s good=%d bad=%d", day, len(good), len(bad))
~~~

## 2. Make it safe to rerun

Inside one transaction, delete that day's rows and insert the new ones. Running twice gives the same table.

## 3. Handle bad rows

Write them to a rejects file with the reason. Fail the run if more than an agreed share is bad, or if there are no rows at all.

## 4. Check the result

Compare the sum loaded with the sum of the good input.

## 5. Order of building

1. A working path with tiny data.
2. Tests for transform.
3. Logging and errors.
4. Arguments and configuration.
5. A schedule.

## 6. Why separate steps

You can test transform without a database, and reload from the saved file without asking the source again.

## 7. Going deeper: Growing the script

Add structure only when needed. A second source suggests a common shape for extractors; a second schedule suggests a scheduler; data larger than memory suggests chunking or a different engine.

Write down how to run it, how to rerun a past day and what each failure message means. The person repairing it at night may be you, months later.

## Common mistakes

- One long script where nothing can be tested.
- Appending on every run.

## Interview tip

Describe your rerun behaviour before anyone asks.
`;

export const questions = [
  { id: 'py-q96', topic: 'py-l20', q: "Why keep transform separate from load?", options: ["It can be tested without a database", "It runs twice as fast always", "It removes errors", "It needs no input"], answer: 0, exp: "Correct answer: It can be tested without a database." },
  { id: 'py-q97', topic: 'py-l20', q: "Rerun safe daily load?", options: ["Replace that day in one transaction", "Append again", "Drop the whole database", "Skip the check"], answer: 0, exp: "Correct answer: Replace that day in one transaction." },
  { id: 'py-q98', topic: 'py-l20', q: "Zero rows received should?", options: ["Publish an empty report", "Delete history", "Be ignored", "Fail or alert"], answer: 3, exp: "Correct answer: Fail or alert." },
  { id: 'py-q99', topic: 'py-l20', q: "Bad rows go to?", options: ["The sales table", "Nowhere", "A rejects file with reasons", "The config"], answer: 2, exp: "Correct answer: A rejects file with reasons." },
  { id: 'py-q100', topic: 'py-l20', q: "Best first build step?", options: ["A scheduler cluster", "A small working path", "A dashboard theme", "Threading"], answer: 1, exp: "Correct answer: A small working path." },
];

export const flashcards = [
  { id: 'py-f77', topic: 'py-l20', front: "ETL?", back: "Extract, transform, load." },
  { id: 'py-f78', topic: 'py-l20', front: "Idempotent load?", back: "Same result on rerun." },
  { id: 'py-f79', topic: 'py-l20', front: "Rejects?", back: "Bad rows with reasons." },
  { id: 'py-f80', topic: 'py-l20', front: "Reconcile?", back: "Loaded equals good input." },
];
