export const note = `
# Run when data is ready

**In simple words:** Start a DAG because another one updated data, not because the clock says so.

## The ChaiKart example

The report should start after sales are loaded, whenever that is.

## 1. Assets

Airflow calls these **assets** (earlier versions: datasets). A task declares that it updates one; a DAG can be scheduled on it.

~~~python
sales = Asset("sales_table")

@task(outlets=[sales])
def load(): ...

@dag(schedule=[sales])
def report(): ...
~~~

## 2. Why not guess a time

A report at 02:00 reads old data if the load is late.

## 3. Several inputs

A DAG can wait until all of several assets have updated.

## 4. Limits

The asset is only a name. Airflow does not inspect the data, so the task must fail if the load was wrong.

## 5. Ownership

The graph across teams becomes visible, which helps with impact analysis.

## In more depth

**Producer and consumer.** The team that loads sales declares the asset; the team that reports schedules on it. Neither needs to know the other's clock.

**Backfills.** Reloading old days updates the asset and may start reports many times. Think about that before running one.

**Mixed rules.** Newer versions can combine asset conditions with time schedules, for example run when data arrives but at least daily. Check the documentation for your version.

## Common mistakes

- Updating the asset even when nothing was loaded.
- Circular triggering.

## Interview tip

Compare it with a sensor and with a fixed time.
`;

export const questions = [
  { id: 'air-q31', topic: 'air-l07', q: "Assets let a DAG?", options: ["Run without code", "Start when data is updated", "Store passwords", "Skip tasks"], answer: 1, exp: "The consumer starts when the producer reports an update." },
  { id: 'air-q32', topic: 'air-l07', q: "Earlier name for assets?", options: ["Datasets", "Pools", "Hooks", "XComs"], answer: 0, exp: "Assets were called datasets in Airflow 2." },
  { id: 'air-q33', topic: 'air-l07', q: "Does Airflow check the data itself?", options: ["No", "Yes, fully", "Only CSV", "Only nightly"], answer: 0, exp: "Airflow only records that a task declared an update." },
  { id: 'air-q34', topic: 'air-l07', q: "A fixed 02:00 report risks?", options: ["Being too fresh", "Running never", "No risk", "Reading before the load finishes"], answer: 3, exp: "The clock does not know whether the data has arrived." },
  { id: 'air-q35', topic: 'air-l07', q: "outlets marks?", options: ["Task colours", "Log files", "What a task updates", "Retries"], answer: 2, exp: "outlets lists the assets a task updates when it succeeds." },
];

export const flashcards = [
  { id: 'air-f25', topic: 'air-l07', front: "Asset?", back: "A named piece of data." },
  { id: 'air-f26', topic: 'air-l07', front: "outlets?", back: "Task updates it." },
  { id: 'air-f27', topic: 'air-l07', front: "schedule=[x]?", back: "Run on update." },
  { id: 'air-f28', topic: 'air-l07', front: "Caveat?", back: "Name only." },
];
