export const note = `
# Handling bad data

**In simple words:** Set bad rows aside with a reason, fix the cause, and load them again.

## The ChaiKart example

Five of a thousand orders have no customer.

## 1. Options

| Option | When |
|---|---|
| fail the load | the problem affects trust |
| quarantine rows | a few bad records |
| load and flag | still useful, clearly marked |

## 2. Quarantine table

Keep the original row, reason, source, load time and status.

## 3. Thresholds

Fail when rejects exceed an agreed share. Five in a thousand may pass; three hundred should not.

## 4. Replay

After fixing the source or the rule, reprocess quarantined rows through the same code and mark them resolved.

## 5. Ownership

Someone must look at rejects, or they are only deleted slowly.

## In more depth

**Where to check.** Early checks keep bad rows out of clean tables; later checks catch errors your own logic creates. Both are useful.

**Reasons as codes.** A fixed set of reason codes lets you count which problem is growing.

**Closing the loop.** Send the counts back to the team that produces the data. Fixing the source removes the work permanently, while cleaning downstream repeats it every day.

**Retention.** Rejected rows can contain personal data, so delete them on the same schedule as the rest.

## Common mistakes

- Only counting rejects without keeping them.
- Fixing values by hand in the final table.

## Interview tip

Describe the life of one rejected row.
`;

export const questions = [
  { id: 'dbt-q56', topic: 'dbt-l12', q: "A quarantine row should keep?", options: ["Only a count", "A password", "The original data and reason", "Nothing"], answer: 2, exp: "Without the row and the reason you cannot fix or replay it." },
  { id: 'dbt-q57', topic: 'dbt-l12', q: "When should the whole load fail?", options: ["One row is odd always", "Never", "Rejects exceed a threshold", "On Mondays"], answer: 2, exp: "Many rejects suggest something systematic, so publishing would mislead." },
  { id: 'dbt-q58', topic: 'dbt-l12', q: "After fixing the cause?", options: ["Type them into the report", "Replay the rows through the same code", "Delete them", "Ignore them"], answer: 1, exp: "Using the same code applies the same rules as every other row." },
  { id: 'dbt-q59', topic: 'dbt-l12', q: "Hand editing the final table?", options: ["Is lost on rebuild", "Is best practice", "Is idempotent", "Is required"], answer: 0, exp: "A rebuild from source recreates the table and overwrites hand edits." },
  { id: 'dbt-q60', topic: 'dbt-l12', q: "Rejects with no owner?", options: ["Fix themselves", "Improve quality", "Cost nothing", "Pile up unnoticed"], answer: 3, exp: "If nobody reviews them, the data is lost in practice." },
];

export const flashcards = [
  { id: 'dbt-f45', topic: 'dbt-l12', front: "Quarantine?", back: "Hold bad rows." },
  { id: 'dbt-f46', topic: 'dbt-l12', front: "Threshold?", back: "Acceptable share." },
  { id: 'dbt-f47', topic: 'dbt-l12', front: "Replay?", back: "Reprocess after fix." },
  { id: 'dbt-f48', topic: 'dbt-l12', front: "Owner?", back: "Who reviews." },
];
