export const note = `
# Make it read less

**In simple words:** Find the biggest step, then reduce the data it handles.

## The ChaiKart example

A report takes four minutes.

## 1. Method

Measure, open the query profile, find the largest step, change one thing, compare.

## 2. Usual causes

| Symptom | Likely fix |
|---|---|
| huge scan | filter on partition or cluster column, fewer columns |
| exploding rows after join | duplicate keys, missing condition |
| spilling to disk | reduce rows earlier, more memory |
| heavy movement | distribution or broadcast |
| one slow worker | skewed key |

## 3. Rewrite habits

- Filter before joining.
- Aggregate before joining when possible.
- UNION ALL when duplicates are impossible.
- Avoid SELECT DISTINCT used to hide a bad join.

## 4. Approximate functions

Functions such as approximate distinct count are much cheaper when a small error is acceptable.

## 5. Bigger compute

It can be the right answer, but first check the query is not doing needless work.

## Common mistakes

- Tuning without measuring.
- Testing twice and comparing a cached run with a cold one.

## Interview tip

Tell one story: symptom, evidence, change, result.
`;

export const questions = [
  { id: 'whs-q61', topic: 'whs-l13', q: "First step in tuning?", options: ["Double the cluster", "Rewrite everything", "Delete data", "Measure and read the profile"], answer: 3, exp: "Correct answer: Measure and read the profile." },
  { id: 'whs-q62', topic: 'whs-l13', q: "Rows explode after a join. Suspect?", options: ["Too few columns", "A short table name", "Duplicate keys", "Compression"], answer: 2, exp: "Correct answer: Duplicate keys." },
  { id: 'whs-q63', topic: 'whs-l13', q: "Spilling means?", options: ["Data was lost", "Memory overflowed to disk", "The user logged out", "A backup ran"], answer: 1, exp: "Correct answer: Memory overflowed to disk." },
  { id: 'whs-q64', topic: 'whs-l13', q: "UNION ALL instead of UNION avoids?", options: ["Removing duplicates", "Reading data", "Using columns", "Permissions"], answer: 0, exp: "Correct answer: Removing duplicates." },
  { id: 'whs-q65', topic: 'whs-l13', q: "Why can a second run mislead?", options: ["Caching", "It uses other SQL", "Storage is deleted", "Keys change"], answer: 0, exp: "Correct answer: Caching." },
];

export const flashcards = [
  { id: 'whs-f49', topic: 'whs-l13', front: "Largest step?", back: "Start there." },
  { id: 'whs-f50', topic: 'whs-l13', front: "Filter early?", back: "Less data downstream." },
  { id: 'whs-f51', topic: 'whs-l13', front: "DISTINCT smell?", back: "Hiding a bad join." },
  { id: 'whs-f52', topic: 'whs-l13', front: "Approx count?", back: "Cheaper, small error." },
];
