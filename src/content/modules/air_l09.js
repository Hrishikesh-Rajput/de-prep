export const note = `
# Check before deploying

**In simple words:** Test that the DAG loads, is shaped as expected and that its logic works.

## The ChaiKart example

A typo in a DAG file hides the whole pipeline.

## 1. Layers

| Test | Checks |
|---|---|
| import | the file loads without errors |
| structure | tasks and dependencies |
| unit | your functions |
| run | one full run in a test environment |

## 2. Run locally

~~~python
if __name__ == "__main__":
    chaikart().test()
~~~

dag.test runs a DAG in one process for debugging.

## 3. Keep logic outside

Functions in normal modules are tested with pytest, without Airflow.

## 4. In CI

Load every DAG file and fail on any import error.

## 5. Safe data

Use a test database and connections, never production.

## In more depth

**Fix the date.** Tests should pass an explicit run date, so they give the same answer on any day.

**Mock the edges.** Replace calls to outside systems with fakes in unit tests, and keep a few integration tests against real test instances.

**Data tests are different.** Code tests check your logic before deployment; data checks run inside the pipeline every night and check what actually arrived. Both are needed.

## Common mistakes

- Finding import errors in production.
- Tests that write to real tables.

## Interview tip

Name the cheapest test that catches the most.
`;

export const questions = [
  { id: 'air-q41', topic: 'air-l09', q: "Cheapest valuable test?", options: ["A year of backfill", "Load testing production", "All DAG files import", "Reading logs by hand"], answer: 2, exp: "It is quick and catches errors that would hide the whole DAG." },
  { id: 'air-q42', topic: 'air-l09', q: "dag.test() does what?", options: ["Deploys it", "Runs the DAG locally in one process", "Deletes runs", "Creates users"], answer: 1, exp: "It executes the tasks in order in your process, which makes debugging easy." },
  { id: 'air-q43', topic: 'air-l09', q: "Business logic is best tested?", options: ["As normal functions", "Only in production", "In XCom", "By screenshots"], answer: 0, exp: "Plain functions can be tested quickly without Airflow." },
  { id: 'air-q44', topic: 'air-l09', q: "CI should fail on?", options: ["A new comment", "A green test", "A short name", "Any DAG import error"], answer: 3, exp: "A DAG that cannot be imported will not run at all." },
  { id: 'air-q45', topic: 'air-l09', q: "Tests should write to?", options: ["Production", "The source system", "Nowhere and assert nothing", "A test environment"], answer: 3, exp: "Tests must never change real data." },
];

export const flashcards = [
  { id: 'air-f33', topic: 'air-l09', front: "Import test?", back: "File loads." },
  { id: 'air-f34', topic: 'air-l09', front: "Structure test?", back: "Graph is right." },
  { id: 'air-f35', topic: 'air-l09', front: "Unit test?", back: "Functions." },
  { id: 'air-f36', topic: 'air-l09', front: "dag.test?", back: "Local run." },
];
