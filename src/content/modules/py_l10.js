export const note = `
# One item at a time

**In simple words:** A generator produces values only when asked, so a huge file never has to fit in memory.

## The ChaiKart example

The sales history is ten million lines. You need the total.

## 1. Comprehensions

~~~python
amounts = [o["amount"] for o in orders if o["status"] == "paid"]
by_id   = {o["order_id"]: o for o in orders}
cities  = {c["city"] for c in customers}
~~~

## 2. Iterators

A for loop asks an iterable for an iterator, then calls next until nothing is left. Files, dicts and generators are all iterable.

## 3. Generators

~~~python
def read_amounts(path):
    with open(path, encoding="utf-8") as f:
        next(f)                      # header
        for line in f:
            yield int(line.split(",")[1])

total = sum(read_amounts("sales.csv"))
~~~

yield hands out one value and pauses the function until the next request.

## 4. Lazy pipelines

Generators can be chained: read, then clean, then filter. Each row passes through all steps before the next is read.

## 5. One pass only

A generator is used up after one loop. Looping again gives nothing. If you need the data twice, build a list or recreate the generator.

## 6. Batches

Loading databases row by row is slow. Collect a batch, for example 1000 rows, load it, and start the next.

## 7. Going deeper: Generator tools

A generator expression looks like a list comprehension with round brackets and computes values on demand. The itertools module offers ready tools: islice to take the first few, chain to join streams and batched, in newer Python versions, to cut a stream into groups.

Errors appear only when values are consumed, so a traceback may point to the loop, far from where the generator was created.

## Common mistakes

- Turning a generator into a list and losing the memory benefit.
- Looping over an exhausted generator.
- A comprehension so nested that nobody can read it.

## Interview tip

Describe how you would process a file bigger than memory.
`;

export const questions = [
  { id: 'py-q46', topic: 'py-l10', q: "What does yield do?", options: ["Ends the program", "Returns a whole list", "Hands out a value and pauses the function", "Opens a file"], answer: 2, exp: "Correct answer: Hands out a value and pauses the function." },
  { id: 'py-q47', topic: 'py-l10', q: "Looping over a used-up generator gives?", options: ["The same values again", "Nothing", "An endless loop", "The last value only"], answer: 1, exp: "Correct answer: Nothing." },
  { id: 'py-q48', topic: 'py-l10', q: "Main benefit of a generator?", options: ["Low memory use", "Random access by index", "Automatic sorting", "Faster network"], answer: 0, exp: "Correct answer: Low memory use." },
  { id: 'py-q49', topic: 'py-l10', q: "Which builds a dict?", options: ["{k: v for k, v in pairs}", "[k for k in pairs]", "(k for k in pairs)", "list(pairs)"], answer: 0, exp: "Correct answer: {k: v for k, v in pairs}." },
  { id: 'py-q50', topic: 'py-l10', q: "Why load in batches?", options: ["It changes the data types", "It removes duplicates", "It avoids transactions", "Fewer round trips than row by row"], answer: 3, exp: "Correct answer: Fewer round trips than row by row." },
];

export const flashcards = [
  { id: 'py-f37', topic: 'py-l10', front: "Comprehension?", back: "Compact way to build a list, dict or set." },
  { id: 'py-f38', topic: 'py-l10', front: "Generator?", back: "Lazy stream of values." },
  { id: 'py-f39', topic: 'py-l10', front: "yield?", back: "Produce and pause." },
  { id: 'py-f40', topic: 'py-l10', front: "One pass?", back: "Generators cannot restart." },
];
