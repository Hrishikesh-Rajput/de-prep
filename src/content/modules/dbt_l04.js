export const note = `
# Sources, seeds, snapshots

**In simple words:** Declare raw tables, load small reference files, and keep history of changing rows.

## The ChaiKart example

A city-to-region list is a small CSV. Asha's city changes in the app.

## 1. The three

| Feature | What it is |
|---|---|
| **source** | a declaration of a raw table, with optional freshness checks |
| **seed** | a small CSV in the project, loaded with dbt seed |
| **snapshot** | records row changes over time, type 2 style |

## 2. Snapshots

dbt snapshot compares current rows with stored ones and adds a new version with dbt_valid_from and dbt_valid_to. A change between two runs that reverts is never seen.

## 3. Freshness

dbt source freshness warns when raw data has not arrived.

## 4. Going deeper: Snapshot strategies

A timestamp strategy relies on an updated-at column and is efficient if the source maintains it honestly. A check strategy compares chosen columns and works without such a column at higher cost.

Snapshots are one of the few dbt objects that cannot simply be rebuilt: the history exists only because runs happened. Back them up and protect them from full refresh.

## 5. In more depth: Using them well

**Sources** give raw tables a name inside the project, so lineage starts at the true origin and freshness can be checked there. Freshness needs a column that records when data was loaded.

**Seeds** are version controlled, so a change to the region mapping is reviewed like code. They are reloaded whole and are meant for small, slowly changing lists.

**Snapshots** should be taken from the source as close to raw as possible, before business logic, so a later change of logic does not alter the recorded history. Run them often enough that changes you care about are not missed between runs.

A snapshot needs a reliable unique key. Without it, dbt cannot tell which rows are versions of the same thing.

ChaiKart snapshots customers nightly, which is why last year's sales still show the city Asha lived in then.

## Common mistakes

- Using seeds for large or sensitive data.
- Running snapshots rarely and expecting every change.

## Interview tip

Connect snapshots to slowly changing dimensions.
`;

export const questions = [
  { id: 'dbt-q16', topic: 'dbt-l04', q: "A seed is?", options: ["A small CSV loaded by dbt", "A random number", "A test", "A server"], answer: 0, exp: "Correct answer: A small CSV loaded by dbt." },
  { id: 'dbt-q17', topic: 'dbt-l04', q: "Snapshots give?", options: ["Type 2 history", "Faster joins", "Encryption", "A dashboard"], answer: 0, exp: "Correct answer: Type 2 history." },
  { id: 'dbt-q18', topic: 'dbt-l04', q: "source freshness detects?", options: ["Wrong column names only", "Slow laptops", "Git conflicts", "Raw data not arriving"], answer: 3, exp: "Correct answer: Raw data not arriving." },
  { id: 'dbt-q19', topic: 'dbt-l04', q: "Bad use of a seed?", options: ["A country code list", "A region mapping", "A huge customer table with personal data", "A status label list"], answer: 2, exp: "Correct answer: A huge customer table with personal data." },
  { id: 'dbt-q20', topic: 'dbt-l04', q: "Changes between two snapshot runs?", options: ["All are recorded", "Only the state at run time is seen", "None are stored ever", "They are predicted"], answer: 1, exp: "Correct answer: Only the state at run time is seen." },
];

export const flashcards = [
  { id: 'dbt-f13', topic: 'dbt-l04', front: "source?", back: "Declared raw table." },
  { id: 'dbt-f14', topic: 'dbt-l04', front: "seed?", back: "Small CSV." },
  { id: 'dbt-f15', topic: 'dbt-l04', front: "snapshot?", back: "History of changes." },
  { id: 'dbt-f16', topic: 'dbt-l04', front: "freshness?", back: "Is data up to date?" },
];
