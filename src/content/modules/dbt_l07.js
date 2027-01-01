export const note = `
# A type 2 load

**In simple words:** Close the old version and add the new one, exactly once.

## The ChaiKart example

Asha moves from Pune to Delhi.

## 1. Steps

1. Take the latest source row per customer.
2. Compare tracked columns with the current version.
3. End the current version for those that changed.
4. Insert new versions for changed and new customers.

## 2. Detecting change

Compare columns directly, or a hash of them. Handle NULL properly, since NULL compared with anything is unknown.

## 3. Transaction

Closing and inserting must succeed together. Some engines let one MERGE do both with a small union trick.

## 4. Reruns

Running the same input twice must change nothing, because no difference is found the second time.

## 5. Dates

Use the time the change happened, and make ranges half open so exactly one version matches a fact date.

## In more depth

**Several changes in one batch.** If a customer moved twice since the last load, keeping only the latest row loses the middle version. When history matters, apply changes in time order or build ranges from all of them with window functions.

**Late changes.** A change dated before the current version means splitting an older range, not just closing the current one.

**Test it.** Every key should have exactly one current row and no overlapping ranges. Two short queries check this after every load.

## Common mistakes

- Two current rows.
- A new version on every run because a load timestamp was compared.

## Interview tip

Walk through the second run.
`;

export const questions = [
  { id: 'dbt-q31', topic: 'dbt-l07', q: "Step after finding a change?", options: ["Delete history", "Close the old version", "Overwrite the key", "Drop the table"], answer: 1, exp: "Ending the old row first leaves exactly one current version." },
  { id: 'dbt-q32', topic: 'dbt-l07', q: "Comparing a hash of columns helps?", options: ["Detect change compactly", "Encrypt the table", "Order rows", "Create users"], answer: 0, exp: "Comparing one hash is simpler than comparing many columns one by one." },
  { id: 'dbt-q33', topic: 'dbt-l07', q: "A second identical run should?", options: ["Change nothing", "Add another version", "Delete versions", "Fail"], answer: 0, exp: "The second run finds no differences, so it writes nothing." },
  { id: 'dbt-q34', topic: 'dbt-l07', q: "Comparing a load timestamp causes?", options: ["No versions", "Faster loads", "Smaller keys", "A new version every run"], answer: 3, exp: "The load time differs every run, so every row looks changed." },
  { id: 'dbt-q35', topic: 'dbt-l07', q: "Version ranges should be?", options: ["Overlapping", "Random", "Half open and not overlapping", "All open"], answer: 2, exp: "With half open ranges, a date matches one version only." },
];

export const flashcards = [
  { id: 'dbt-f25', topic: 'dbt-l07', front: "Close?", back: "Set end date." },
  { id: 'dbt-f26', topic: 'dbt-l07', front: "Insert?", back: "New current row." },
  { id: 'dbt-f27', topic: 'dbt-l07', front: "Hash?", back: "Compare many columns." },
  { id: 'dbt-f28', topic: 'dbt-l07', front: "Idempotent?", back: "No new versions on rerun." },
];
