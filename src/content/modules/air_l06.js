export const note = `
# One task per item

**In simple words:** Let the run decide how many copies of a task are needed.

## The ChaiKart example

Some nights there are 3 courier files, others 30.

## 1. Code

~~~python
@task
def list_files(): ...

@task
def load(path): ...

load.expand(path=list_files())
~~~

## 2. Benefits

Each file has its own log, state and retry. One bad file does not hide the others.

## 3. Reduce

A later task can receive all results, for example to total the rows.

## 4. Limits

Very large expansions strain the scheduler. Batch items, and cap how many run at once.

## 5. Static parts

partial() sets arguments that are the same for every copy.

## In more depth

**When the list is empty.** No copies run and the mapped task is skipped, which can skip later tasks too. Decide whether an empty night is normal or an alert.

**Names in the interface.** Numbered instances are hard to read, so give them a label from the file name where your version supports it.

**Mapping over several values** makes every combination, which grows quickly. Pass a list of complete argument sets with expand_kwargs when values belong together.

## Common mistakes

- One task looping over files, so a retry repeats all.
- Thousands of tiny mapped tasks.

## Interview tip

Compare a loop inside a task with mapping.
`;

export const questions = [
  { id: 'air-q26', topic: 'air-l06', q: "expand does what?", options: ["Makes a task bigger", "Creates one task instance per item", "Adds memory", "Deletes tasks"], answer: 1, exp: "The number of task instances is decided at run time from the list." },
  { id: 'air-q27', topic: 'air-l06', q: "Benefit over a loop?", options: ["Each item retries alone", "Less logging", "No scheduler", "No dependencies"], answer: 0, exp: "Each instance has its own state, so only the failed item is retried." },
  { id: 'air-q28', topic: 'air-l06', q: "partial() sets?", options: ["Half a task", "A branch", "The schedule", "Arguments shared by all copies"], answer: 3, exp: "partial holds the arguments that do not vary." },
  { id: 'air-q29', topic: 'air-l06', q: "Too many mapped tasks can?", options: ["Speed everything", "Remove files", "Skip retries", "Strain the scheduler"], answer: 3, exp: "Every instance is a task the scheduler has to track." },
  { id: 'air-q30', topic: 'air-l06', q: "A task after mapping can?", options: ["Never run", "Run before", "Receive all results", "Only see one"], answer: 2, exp: "The next task can take the whole set of outputs and combine them." },
];

export const flashcards = [
  { id: 'air-f21', topic: 'air-l06', front: "expand?", back: "Map over items." },
  { id: 'air-f22', topic: 'air-l06', front: "partial?", back: "Fixed arguments." },
  { id: 'air-f23', topic: 'air-l06', front: "Reduce?", back: "Combine results." },
  { id: 'air-f24', topic: 'air-l06', front: "Cap?", back: "Limit concurrency." },
];
