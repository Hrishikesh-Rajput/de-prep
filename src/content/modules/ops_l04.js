export const note = `
# Pipeline testing

**In simple words:** Test the code before release and the data on every run.

## The ChaiKart example

The code is unchanged, but the source sent no rows.

## 1. Layers

| Test | Question |
|---|---|
| unit | is each transformation right? |
| integration | do the steps work together? |
| data quality | is today's data acceptable? |
| reconciliation | do totals match the source? |

## 2. Data checks

Freshness, volume, uniqueness, not-null, ranges, referential integrity.

## 3. On failure

Stop before publishing, or quarantine bad rows. Keep the last good version visible.

## 4. Going deeper: Test data

Create small datasets that contain the difficult cases on purpose: duplicates, missing values, a late order, a refund and a name with unusual characters.

Comparing old and new output on the same input before releasing a change is very effective: every difference should be one you expected. Never copy real personal data into tests without protection.

## Common mistakes

- Only checking that the job finished.
- Testing with perfect sample data only.

## Interview tip

Name one check for each layer.
`;

export const questions = [
  { id: 'ops-q16', topic: 'ops-l04', q: "A job succeeded with zero rows. Which check catches it?", options: ["Volume", "Lint", "Unit test of a helper", "Code review only"], answer: 0, exp: "Correct answer: Volume." },
  { id: 'ops-q17', topic: 'ops-l04', q: "Reconciliation compares?", options: ["Totals between source and target", "Two laptops", "Column colours", "Git branches"], answer: 0, exp: "Correct answer: Totals between source and target." },
  { id: 'ops-q18', topic: 'ops-l04', q: "Late data is caught by?", options: ["Uniqueness", "Type hints", "Indentation", "Freshness"], answer: 3, exp: "Correct answer: Freshness." },
  { id: 'ops-q19', topic: 'ops-l04', q: "When a check fails before publishing?", options: ["Publish anyway", "Delete history", "Keep the last good version", "Stop testing"], answer: 2, exp: "Correct answer: Keep the last good version." },
  { id: 'ops-q20', topic: 'ops-l04', q: "Which runs on every pipeline run?", options: ["Only unit tests at design time", "Data quality checks", "Nothing", "Manual reading of all rows"], answer: 1, exp: "Correct answer: Data quality checks." },
];

export const flashcards = [
  { id: 'ops-f13', topic: 'ops-l04', front: "Volume check?", back: "Row count in range." },
  { id: 'ops-f14', topic: 'ops-l04', front: "Freshness?", back: "Recent enough." },
  { id: 'ops-f15', topic: 'ops-l04', front: "Reconcile?", back: "Totals match." },
  { id: 'ops-f16', topic: 'ops-l04', front: "Quarantine?", back: "Hold bad rows." },
];
