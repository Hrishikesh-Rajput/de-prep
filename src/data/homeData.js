import { hasContent } from '../content';

export const user = { name: 'Hrishikesh', streak: 12, bestStreak: 21 };

export const goal = { questionsDone: 7, questionsTarget: 10, topicsDone: 1, topicsTarget: 2, cardsDue: 14 };

export const resume = { module: 'PySpark', topicId: 'shuffle-partitioning', progress: 0.6 };

// minutes studied, Mon..Sun
export const weekMinutes = [25, 40, 30, 0, 35, 0, 0];

export const weakTopics = ['Joins', 'SCD Types', 'Window Functions', 'CDC', 'Partitioning'];

const baseModules = [
  { id: 1, title: 'Foundations', icon: 'cube-outline' },
  { id: 2, title: 'SQL & Databases', icon: 'terminal-outline' },
  { id: 3, title: 'DBMS', icon: 'server-outline' },
  { id: 4, title: 'Data Modeling', icon: 'grid-outline' },
  { id: 5, title: 'Python for DE', icon: 'logo-python' },
  { id: 6, title: 'PySpark', icon: 'flash-outline', active: true },
  { id: 7, title: 'Databricks', icon: 'layers-outline' },
  { id: 8, title: 'ETL / ELT', icon: 'swap-horizontal-outline' },
  { id: 9, title: 'Orchestration', icon: 'git-branch-outline' },
  { id: 10, title: 'Streaming', icon: 'pulse-outline' },
  { id: 11, title: 'Cloud', icon: 'cloud-outline' },
  { id: 12, title: 'Warehousing', icon: 'business-outline' },
  { id: 13, title: 'NoSQL', icon: 'library-outline' },
  { id: 14, title: 'CI/CD & DevOps', icon: 'shield-checkmark-outline' },
  { id: 15, title: 'System Design', icon: 'construct-outline' },
  { id: 16, title: 'Interview Prep', icon: 'chatbubbles-outline' },
];
export const modules = baseModules.map((m) => ({ ...m, active: hasContent(m.id) }));
export const tips = [
  'Filter early and select only the columns you need. Less data means a cheaper shuffle.',
  'Prefer Parquet or Delta over CSV. Columnar formats enable predicate pushdown.',
  'Broadcast the small side of a join to skip shuffling the big table.',
  'Idempotent pipelines can be re-run safely. Design every load that way.',
  'Avoid Python UDFs when a built-in Spark function exists.',
  'Partition by columns you filter on, not by high-cardinality IDs.',
  'Use watermarks in streaming to bound state and handle late data.',
];