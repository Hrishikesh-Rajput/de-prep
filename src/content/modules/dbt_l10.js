export const note = `
# Run it again, safely

**In simple words:** The same input must give the same table, however many times you run.

## The ChaiKart example

The 1 March load failed halfway and is run again.

## 1. Techniques

| Technique | How |
|---|---|
| merge by key | update existing, insert new |
| delete and insert a period | in one transaction |
| overwrite partition | replace its files |
| processed ids | skip what was done |

## 2. What breaks it

Appending, using the current time in logic, random ids on each run, and external calls such as sending mail.

## 3. Backfill

Run the same code for past periods, in small batches, oldest first when later periods depend on earlier ones.

## 4. Protect readers

Build aside and swap, or backfill outside business hours.

## 5. Verify

Compare counts and sums before and after.

## In more depth

**Define the unit of work.** Usually one table and one period. A run should receive that period as a parameter and touch nothing else.

**Atomic publish.** Readers should see the old state or the new one, never half. Table formats and warehouse transactions give this.

**Side effects.** Sending mail or charging a card cannot be undone by rerunning. Record what was sent, with a unique key, and check before sending again.

## Common mistakes

- A backfill with different code from the daily run.
- Launching a year at once.

## Interview tip

Say what happens on the second run.
`;

export const questions = [
  { id: 'dbt-q46', topic: 'dbt-l10', q: "Idempotent means?", options: ["It runs once only", "It never fails", "Repeating gives the same result", "It is always fast"], answer: 2, exp: "The same input leaves the same result, so retries are safe." },
  { id: 'dbt-q47', topic: 'dbt-l10', q: "Which breaks idempotency?", options: ["Merge by key", "Blind append", "Partition overwrite", "Delete and insert in one transaction"], answer: 1, exp: "Appending adds the same rows again on each run." },
  { id: 'dbt-q48', topic: 'dbt-l10', q: "A backfill should use?", options: ["The same code as daily runs", "Handwritten SQL each time", "No checks", "A different grain"], answer: 0, exp: "Shared code keeps old periods consistent with new ones." },
  { id: 'dbt-q49', topic: 'dbt-l10', q: "Why small batches?", options: ["Limit load and allow resume", "To hide errors", "To avoid dates", "To lose rows"], answer: 0, exp: "Small batches protect the source and let you resume from the failed one." },
  { id: 'dbt-q50', topic: 'dbt-l10', q: "Random ids per run cause?", options: ["Perfect merges", "Smaller tables", "No effect", "Duplicates on rerun"], answer: 3, exp: "New ids make repeated rows look different, so they are not matched." },
];

export const flashcards = [
  { id: 'dbt-f37', topic: 'dbt-l10', front: "Merge?", back: "By key." },
  { id: 'dbt-f38', topic: 'dbt-l10', front: "Partition overwrite?", back: "Replace a period." },
  { id: 'dbt-f39', topic: 'dbt-l10', front: "Backfill?", back: "Past periods." },
  { id: 'dbt-f40', topic: 'dbt-l10', front: "Verify?", back: "Counts and sums." },
];
