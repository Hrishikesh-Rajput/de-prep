export const questions = [
  { id: 'q1', topic: 'transformations-actions', q: 'Which is an ACTION in PySpark?', options: ['filter', 'select', 'count', 'withColumn'], answer: 2, exp: 'count() triggers execution. The others are lazy transformations.' },
  { id: 'q2', topic: 'transformations-actions', q: 'Spark evaluation is:', options: ['Eager', 'Lazy', 'Random', 'Parallel only'], answer: 1, exp: 'Transformations are lazy and run only when an action is called.' },
  { id: 'q3', topic: 'transformations-actions', q: 'Which is a NARROW transformation?', options: ['groupBy', 'join', 'filter', 'distinct'], answer: 2, exp: 'filter works on each partition independently, with no shuffle.' },

  { id: 'q4', topic: 'shuffle-partitioning', q: 'Which operation causes a shuffle?', options: ['filter', 'select', 'map', 'groupBy'], answer: 3, exp: 'groupBy is a wide transformation and redistributes data by key.' },
  { id: 'q5', topic: 'shuffle-partitioning', q: 'coalesce() differs from repartition() because it:', options: ['Always increases partitions', 'Avoids a full shuffle', 'Sorts data', 'Caches data'], answer: 1, exp: 'coalesce merges existing partitions without a full shuffle.' },
  { id: 'q6', topic: 'shuffle-partitioning', q: 'Default value of spark.sql.shuffle.partitions?', options: ['10', '100', '200', '1000'], answer: 2, exp: 'The default is 200.' },
  { id: 'q7', topic: 'shuffle-partitioning', q: 'Ideal partition size is about:', options: ['1 MB', '128 MB', '2 GB', '10 GB'], answer: 1, exp: '128 MB balances parallelism and overhead.' },

  { id: 'q8', topic: 'joins-broadcast', q: 'Best join strategy when one table is tiny?', options: ['Sort Merge', 'Broadcast Hash', 'Cartesian', 'Nested Loop'], answer: 1, exp: 'Broadcasting the small table avoids shuffling the large one.' },
  { id: 'q9', topic: 'joins-broadcast', q: 'Which setting controls automatic broadcast joins?', options: ['spark.sql.autoBroadcastJoinThreshold', 'spark.sql.shuffle.partitions', 'spark.executor.memory', 'spark.default.parallelism'], answer: 0, exp: 'Tables smaller than this threshold (10 MB default) are broadcast.' },
  { id: 'q10', topic: 'joins-broadcast', q: 'Default join strategy for two large tables?', options: ['Broadcast Hash', 'Sort Merge', 'Cartesian', 'Nested Loop'], answer: 1, exp: 'Sort Merge Join shuffles and sorts both sides.' },

  { id: 'q11', topic: 'aqe-tuning', q: 'AQE can NOT do which of these?', options: ['Coalesce partitions', 'Handle skew joins', 'Change join strategy at runtime', 'Rewrite your Python code'], answer: 3, exp: 'AQE optimizes physical plans at runtime. It does not rewrite your code.' },
  { id: 'q12', topic: 'aqe-tuning', q: 'AQE re-plans a query using:', options: ['Table names', 'Runtime shuffle statistics', 'Python version', 'Cluster name'], answer: 1, exp: 'It uses real statistics collected after each shuffle stage.' },
  { id: 'q13', topic: 'aqe-tuning', q: 'Best way to avoid slow Python UDFs?', options: ['Use more UDFs', 'Use built-in Spark functions', 'Collect to the driver', 'Disable AQE'], answer: 1, exp: 'Built-in functions run in the JVM and are optimized by Catalyst.' },
];

export const flashcards = [
  { id: 'f1', topic: 'shuffle-partitioning', front: 'Narrow vs wide transformation?', back: 'Narrow: no shuffle (filter, map). Wide: shuffle needed (groupBy, join).' },
  { id: 'f2', topic: 'transformations-actions', front: 'What is a DAG in Spark?', back: 'Directed Acyclic Graph of stages and tasks that Spark builds from your transformations.' },
  { id: 'f3', topic: 'aqe-tuning', front: 'What is data skew?', back: 'Uneven key distribution that makes one partition far bigger and slower than the others.' },
  { id: 'f4', topic: 'aqe-tuning', front: 'How to fix skew?', back: 'Salting the key, broadcast join, or AQE skew join.' },
  { id: 'f5', topic: 'aqe-tuning', front: 'cache() vs persist()?', back: 'cache() = persist(MEMORY_AND_DISK) for DataFrames. persist() lets you choose the storage level.' },
  { id: 'f6', topic: 'shuffle-partitioning', front: 'What is a stage?', back: 'A set of tasks that run without a shuffle. A new stage starts at every shuffle boundary.' },
  { id: 'f7', topic: 'joins-broadcast', front: 'Broadcast join limit?', back: 'The small table must fit in memory. Default threshold is 10 MB (autoBroadcastJoinThreshold).' },
  { id: 'f8', topic: 'aqe-tuning', front: 'What does AQE do?', back: 'Re-optimizes the plan at runtime: coalesces partitions, switches join type, splits skewed partitions.' },
];