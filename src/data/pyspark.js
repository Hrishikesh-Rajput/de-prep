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

## Going deeper: Narrow steps are pipelined

Several narrow transformations run together in one stage: each partition is read once and passed through filter, select and withColumn in sequence. Splitting code into many steps therefore costs nothing by itself.

Actions such as take and show may read only a few partitions, so success with them does not prove that the whole dataset will process cleanly.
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

## Going deeper: Two sides of a shuffle

Map tasks write data grouped by target partition to local disk; reduce tasks fetch their group over the network. Disk, network and serialisation are all paid.

The best partition count depends on the data size after filtering. Adaptive execution can merge many small shuffle partitions at run time, which reduces the need to tune the fixed default for each job.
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

## Going deeper: Choosing the join

A sort-merge join shuffles and sorts both sides and scales to large tables. A broadcast hash join sends the small side to every executor and avoids shuffling the large one.

Judge size after filters and column selection, and remember that compressed files expand in memory. Forcing a broadcast of a table that is not small can fail the driver or executors.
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

## Going deeper: What adaptive execution can do

Using real statistics from finished stages, AQE can combine small shuffle partitions, switch a sort-merge join to a broadcast join and split skewed partitions in joins.

It cannot fix every problem: it does not remove duplicate keys that multiply rows, and a skewed grouping key may still need a change in the query. Check the final plan to see what it did.
`,
  },
];

export { questions, flashcards } from './pysparkQuiz';