export const note = `
# Shaping the graph

**In simple words:** Tasks can run in order, side by side, or only when a condition holds.

## The ChaiKart example

Load orders and stock together; send a special report only on Mondays.

## 1. Dependencies

~~~python
extract >> [load_orders, load_stock] >> report
~~~

## 2. Branching

~~~python
@task.branch
def choose(ds):
    return "weekly" if is_monday(ds) else "daily"
~~~

The chosen task runs and the other is skipped.

## 3. Trigger rules

By default a task needs all upstream tasks to succeed, so a task after a branch is skipped too. Use a rule such as none_failed_min_one_success to join branches.

## 4. Setup and teardown

A teardown task can remove temporary resources even when the work fails.

## 5. Keep it readable

If the graph needs a long explanation, split it.

## In more depth

**Dependencies are not data.** An arrow says one task runs after another. It does not pass rows. Tasks share large data through storage and pass only small values, such as a path.

**Task groups** collect related tasks so a big graph stays readable.

**Across DAGs.** Prefer triggering on updated data to guessing times. Sensors that wait should release their worker slot while waiting, using deferrable or reschedule mode.

**Cycles** are not allowed. If you feel you need one, use retries or a new run.

## Common mistakes

- A join after a branch that is always skipped.
- Dependencies that only exist in your head.

## Interview tip

Explain why the join was skipped.
`;

export const questions = [
  { id: 'air-q21', topic: 'air-l05', q: "a >> [b, c] means?", options: ["a runs after b", "b and c run after a", "Only b runs", "c runs first"], answer: 1, exp: "The list on the right runs in parallel once the first task succeeds." },
  { id: 'air-q22', topic: 'air-l05', q: "A branch task returns?", options: ["The id of the path to follow", "A database", "A schedule", "Nothing ever"], answer: 0, exp: "The returned task id chooses which path runs." },
  { id: 'air-q23', topic: 'air-l05', q: "The other branch is?", options: ["Failed", "Run twice", "Deleted", "Skipped"], answer: 3, exp: "Paths that were not chosen are marked skipped, not failed." },
  { id: 'air-q24', topic: 'air-l05', q: "A join after branches needs?", options: ["No rule ever", "A second DAG", "A suitable trigger rule", "A bigger worker"], answer: 2, exp: "By default a skipped parent causes the join to be skipped too." },
  { id: 'air-q25', topic: 'air-l05', q: "Teardown tasks help to?", options: ["Create users", "Change dates", "Clean up even after failure", "Skip tests"], answer: 2, exp: "A teardown removes temporary resources even when the work task fails." },
];

export const flashcards = [
  { id: 'air-f17', topic: 'air-l05', front: ">>?", back: "Sets order." },
  { id: 'air-f18', topic: 'air-l05', front: "Branch?", back: "Choose a path." },
  { id: 'air-f19', topic: 'air-l05', front: "Trigger rule?", back: "When a task may run." },
  { id: 'air-f20', topic: 'air-l05', front: "Teardown?", back: "Cleanup." },
];
