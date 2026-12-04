export const topics = [
  {
    id: 'transformations-actions',
    title: 'Transformations vs Actions',
    note: `
# Transformations vs Actions

**Transformations** are lazy. They build a plan (DAG) and run nothing.
**Actions** trigger execution.

| Type | Examples |
|---|---|
| Narrow transformation | select, filter, withColumn, map |
| Wide transformation | groupBy, join, distinct, orderBy |
| Action | show, count, collect, write, take |

~~~python
df = spark.read.parquet("/data/sales")
result = df.filter("amount > 100").groupBy("region").sum("amount")  # lazy
result.show()  # action: job runs here
~~~

**Remember:** a narrow transformation needs no shuffle. A wide transformation does.
`,
  },
  {
    id: 'shuffle-partitioning',
    title: 'Shuffle & Partitioning',
    note: `
# Shuffle & Partitioning

A **shuffle** redistributes data across executors over the network. It is the most expensive operation in Spark.

**Triggers:** groupBy, join (non-broadcast), distinct, repartition, orderBy.

~~~python
df.rdd.getNumPartitions()      # check partitions
df.repartition(200, "region")  # full shuffle, by column
df.coalesce(10)                # reduce partitions, no full shuffle
~~~

**Rules of thumb**
- Target 128 MB per partition.
- Use \`coalesce\` to reduce, \`repartition\` to increase or rebalance.
- Default shuffle partitions = 200 (\`spark.sql.shuffle.partitions\`).
- Skewed keys cause one slow task. Fix with salting or AQE.
`,
  },
  {
    id: 'joins-broadcast',
    title: 'Joins & Broadcast',
    note: `
# Joins & Broadcast

| Join strategy | When used |
|---|---|
| Broadcast Hash Join | One side is small (< 10 MB default) |
| Sort Merge Join | Both sides large (default) |
| Shuffle Hash Join | Medium side, hashable |

~~~python
from pyspark.sql.functions import broadcast

result = big_df.join(broadcast(small_df), "customer_id", "left")
~~~

**Why broadcast:** the small table is copied to every executor, so the big table is not shuffled.

Config: \`spark.sql.autoBroadcastJoinThreshold\`.
`,
  },
  {
    id: 'aqe-tuning',
    title: 'AQE & Tuning',
    note: `
# Adaptive Query Execution (AQE)

AQE re-optimizes the plan **at runtime** using real shuffle statistics.

**Three features**
1. Coalesces small shuffle partitions
2. Switches sort-merge join to broadcast join
3. Splits skewed partitions (skew join)

~~~python
spark.conf.set("spark.sql.adaptive.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")
~~~

**Tuning checklist**
- Cache only data that is reused.
- Prefer Parquet or Delta over CSV.
- Filter early, select only needed columns.
- Avoid Python UDFs. Use built-in functions.
`,
  },
];

export { questions, flashcards } from './pysparkQuiz';