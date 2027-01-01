import { flow, stack, cycle, bars } from './Fancy';

// Flow node positions: columns 55, 170, 285. Rows 45, 140, 235.
const L = 55;
const M = 170;
const R = 285;

export const phase4Diagrams = {
  /* 25 Security */
  'sec-access': flow({
    title: 'Who can reach the data', height: 280,
    nodes: {
      user: [L, 45, 'user', 'Analyst', 'A person or app asking for data.'],
      login: [M, 45, 'lock', 'Sign in', 'Authentication: proves who you are.'],
      role: [R, 45, 'shield', 'Role', 'Authorization: what that identity may do.'],
      view: [R, 140, 'file', 'View + RLS', 'Shows only allowed columns and rows.'],
      table: [M, 235, 'db', 'Tables', 'The protected data.'],
    },
    links: [['user', 'login'], ['login', 'role'], ['role', 'view'], ['view', 'table'], ['user', 'table']],
    scenarios: [
      ['Allowed', 'ok', 'Signed in, in the right role, reading through a view: safe.', ['user>login', 'login>role', 'role>view', 'view>table']],
      ['Wrong password', 'bad', 'Authentication fails. Nothing further happens.', ['user>login']],
      ['Direct table grant', 'warn', 'Skipping roles and views exposes every row and column.', ['user>table']],
    ],
  }),
  'sec-layers': stack({
    title: 'Layers of defence',
    layers: [
      ['Network and TLS', 'Firewalls, private endpoints and encryption in transit.'],
      ['Identity', 'Managed identity and groups instead of shared passwords.'],
      ['Permissions', 'Least privilege with roles. DENY beats GRANT.'],
      ['Row and column rules', 'Row-level security filters rows. Masking hides values on screen.'],
      ['Encryption at rest', 'TDE protects data files, log and backups.'],
      ['Auditing', 'Record who did what, and review it.'],
    ],
  }),
  'sec-crypto': bars({
    title: 'Encryption and masking compared', metrics: ['Protects stolen files', 'Hides from the DBA', 'Easy to add'],
    options: [
      ['TDE', [10, 0, 9], 'Protects files and backups. Anyone who can query still sees the values.'],
      ['Masking', [0, 1, 10], 'Only hides output for some users. It is not a security boundary.'],
      ['Always Encrypted', [9, 9, 3], 'Keys stay with the client, so the server never sees plain values. Queries are limited.'],
    ],
  }),

  /* 26 Advanced modeling */
  'model-vault': flow({
    title: 'Data Vault shape', height: 280,
    nodes: {
      cust: [L, 45, 'user', 'Hub Customer', 'Only the business key of a customer.'],
      link: [M, 140, 'gear', 'Link Order', 'Joins hubs: who ordered what.'],
      prod: [R, 45, 'app', 'Hub Product', 'Only the business key of a product.'],
      satc: [L, 235, 'file', 'Sat Customer', 'Name, city and their history.'],
      satp: [R, 235, 'file', 'Sat Product', 'Price, name and their history.'],
    },
    links: [['cust', 'link'], ['prod', 'link'], ['cust', 'satc'], ['prod', 'satp']],
    scenarios: [
      ['New order', 'ok', 'Only the link gets a new row.', ['cust>link', 'prod>link']],
      ['City changes', 'ok', 'Only the customer satellite gets a new row. History stays.', ['cust>satc']],
      ['New source system', 'warn', 'Add another satellite without changing existing tables.', ['cust>satc', 'prod>satp']],
    ],
  }),
  'model-tree': stack({
    title: 'Ways to store a hierarchy',
    layers: [
      ['Adjacency list', 'Each row has a parent_id. Easy to change, needs recursion to read.'],
      ['hierarchyid', 'SQL Server type storing the path. Fast subtree queries.'],
      ['Closure table', 'Stores every ancestor and descendant pair. Fast reads, more rows.'],
      ['Flattened columns', 'level1, level2, level3 in a dimension. Simple for reports, fixed depth.'],
    ],
  }),
  'model-history': bars({
    title: 'Keeping history', metrics: ['History kept', 'Effort to build', 'Easy to query'],
    options: [
      ['Overwrite', [0, 1, 10], 'Simple, but yesterday is gone.'],
      ['SCD Type 2', [8, 6, 6], 'You manage validity dates in the load.'],
      ['Temporal table', [9, 3, 8], 'SQL Server keeps history; query with FOR SYSTEM_TIME AS OF.'],
    ],
  }),

  /* 27 Warehouse architecture */
  'dwh-flow': flow({
    title: 'Warehouse layers', height: 280,
    nodes: {
      src: [L, 45, 'app', 'Sources', 'Operational systems and files.'],
      stg: [M, 45, 'file', 'Staging', 'Raw copy, checked and reloadable.'],
      core: [R, 45, 'db', 'Core', 'Integrated, historical, trusted data.'],
      mart: [R, 235, 'chart', 'Data mart', 'Star schemas for one subject.'],
      bi: [M, 235, 'user', 'BI users', 'Dashboards and analysis.'],
    },
    links: [['src', 'stg'], ['stg', 'core'], ['core', 'mart'], ['mart', 'bi'], ['src', 'bi']],
    scenarios: [
      ['Layered load', 'ok', 'Each layer has one job, so problems are easy to trace.', ['src>stg', 'stg>core', 'core>mart', 'mart>bi']],
      ['Report on source', 'bad', 'Heavy reports slow the live system and have no history.', ['src>bi']],
      ['Rebuild a mart', 'warn', 'Marts can be rebuilt from core without touching sources.', ['core>mart', 'mart>bi']],
    ],
  }),
  'dwh-medallion': stack({
    title: 'Lakehouse medallion',
    layers: [
      ['Gold', 'Business-ready stars and aggregates.'],
      ['Silver', 'Cleaned, deduplicated and joined.'],
      ['Bronze', 'Raw data as it arrived.'],
      ['Object storage', 'Cheap files holding every layer.'],
    ],
  }),
  'dwh-mpp': bars({
    title: 'Table distribution in MPP', metrics: ['Fast joins on the key', 'Load speed', 'Storage used'],
    options: [
      ['Hash', [9, 6, 4], 'Large facts: rows with the same key sit together. Avoid skewed keys.'],
      ['Round robin', [2, 10, 4], 'Quick loads for staging. Joins need data movement.'],
      ['Replicate', [9, 3, 9], 'A full copy on every node. Good for small dimensions.'],
    ],
  }),

  /* 28 Scalability */
  'scale-route': flow({
    title: 'Spreading the load', height: 280,
    nodes: {
      app: [M, 45, 'app', 'App', 'Sends reads and writes.'],
      cache: [L, 140, 'bolt', 'Cache', 'Keeps hot answers in memory.'],
      primary: [M, 140, 'db', 'Primary', 'Takes all writes.'],
      replica: [R, 140, 'db', 'Replica', 'A copy that serves reads.'],
      queue: [M, 235, 'file', 'Queue', 'Absorbs bursts of work.'],
    },
    links: [['app', 'cache'], ['app', 'primary'], ['app', 'replica'], ['primary', 'replica'], ['primary', 'queue']],
    scenarios: [
      ['Write', 'ok', 'Writes go to the primary, which ships changes to the replica.', ['app>primary', 'primary>replica']],
      ['Hot read', 'ok', 'Served from cache without touching the database.', ['app>cache']],
      ['Read replica', 'warn', 'Scales reads, but may be slightly behind (replication lag).', ['app>replica']],
      ['Traffic spike', 'warn', 'Slow work is queued and processed later.', ['app>primary', 'primary>queue']],
    ],
  }),
  'scale-shard': flow({
    title: 'Sharding by key', height: 190,
    nodes: {
      router: [M, 45, 'gear', 'Router', 'Picks a shard from the shard key.'],
      s1: [L, 140, 'db', 'Shard 1', 'Holds part of the customers.'],
      s2: [M, 140, 'db', 'Shard 2', 'Holds another part.'],
      s3: [R, 140, 'db', 'Shard 3', 'Holds the rest.'],
    },
    links: [['router', 's1'], ['router', 's2'], ['router', 's3']],
    scenarios: [
      ['One customer', 'ok', 'The key sends the query to exactly one shard.', ['router>s2']],
      ['All customers', 'warn', 'Scatter and gather: every shard is asked.', ['router>s1', 'router>s2', 'router>s3']],
      ['Hot shard', 'bad', 'A poor key sends most traffic to one shard.', ['router>s1']],
    ],
  }),
  'scale-compare': bars({
    title: 'Ways to grow', metrics: ['Write capacity', 'Read capacity', 'Complexity'],
    options: [
      ['Scale up', [5, 5, 1], 'A bigger server. Simple, but there is a ceiling.'],
      ['Replicas', [1, 8, 4], 'More readers. Writes still go to one place.'],
      ['Sharding', [9, 9, 9], 'Scales both, with the most work to run.'],
    ],
  }),

  /* 29 DevOps */
  'ops-cycle': cycle({
    title: 'Database delivery loop', centre: 'Schema CI/CD',
    steps: [
      ['file', 'Write', 'A migration script goes into Git.'],
      ['user', 'Review', 'A pull request checks safety and naming.'],
      ['gear', 'Build', 'CI applies it to a fresh database.'],
      ['check', 'Test', 'Data and unit tests run.'],
      ['cloud', 'Deploy', 'The pipeline releases to test, then production.'],
      ['bell', 'Watch', 'Monitor, and roll forward with a fix if needed.'],
    ],
  }),
  'ops-expand': flow({
    title: 'Expand and contract', height: 190,
    nodes: {
      old: [L, 45, 'app', 'Old app', 'Reads the old column.'],
      new: [R, 45, 'app', 'New app', 'Reads the new column.'],
      c1: [L, 140, 'db', 'old column', 'To be removed at the end.'],
      c2: [R, 140, 'db', 'new column', 'Added first, then filled.'],
    },
    links: [['old', 'c1'], ['new', 'c2'], ['c1', 'c2']],
    scenarios: [
      ['1 Expand', 'ok', 'Add the new column. The old app keeps working.', ['old>c1']],
      ['2 Migrate', 'warn', 'Copy data in batches and write to both.', ['old>c1', 'c1>c2', 'new>c2']],
      ['3 Contract', 'ok', 'Everyone uses the new column. Drop the old one later.', ['new>c2']],
    ],
  }),
  'ops-style': bars({
    title: 'Two deployment styles', metrics: ['Control of each step', 'Automatic diff', 'Safe data changes'],
    options: [
      ['Migration based', [9, 2, 9], 'Ordered scripts (Flyway, Liquibase). You write each change.'],
      ['State based', [4, 10, 4], 'Describe the end state (SSDT, DACPAC). The tool works out the steps; review them.'],
    ],
  }),

  /* 30 Monitoring */
  'mon-cycle': cycle({
    title: 'Operating loop', centre: 'Keep healthy',
    steps: [
      ['chart', 'Measure', 'Collect CPU, waits, reads and durations.'],
      ['file', 'Baseline', 'Know what a normal day looks like.'],
      ['bell', 'Alert', 'Notify an owner when something leaves normal.'],
      ['gear', 'Diagnose', 'Use waits, DMVs and Query Store.'],
      ['check', 'Fix', 'Change one thing and confirm it helped.'],
    ],
  }),
  'mon-waits': flow({
    title: 'Follow the wait', height: 280,
    nodes: {
      slow: [M, 45, 'bell', 'Slow query', 'Users are complaining.'],
      lock: [L, 140, 'lock', 'LCK waits', 'Waiting for another session.'],
      io: [M, 140, 'db', 'PAGEIOLATCH', 'Waiting for pages from disk.'],
      cpu: [R, 140, 'bolt', 'High CPU', 'Work is queuing for processors.'],
      fix: [M, 235, 'check', 'Fix', 'Act on the real bottleneck.'],
    },
    links: [['slow', 'lock'], ['slow', 'io'], ['slow', 'cpu'], ['lock', 'fix'], ['io', 'fix'], ['cpu', 'fix']],
    scenarios: [
      ['Blocking', 'bad', 'Find the head blocker and shorten its transaction.', ['slow>lock', 'lock>fix']],
      ['Disk reads', 'warn', 'Add an index or memory so fewer pages come from disk.', ['slow>io', 'io>fix']],
      ['CPU', 'warn', 'Tune the most expensive queries and parameterize.', ['slow>cpu', 'cpu>fix']],
    ],
  }),
  'mon-maint': stack({
    title: 'Maintenance routine',
    layers: [
      ['Backups', 'Run them, and test a restore.'],
      ['Integrity', 'DBCC CHECKDB finds corruption early.'],
      ['Statistics', 'Keep them fresh after big changes.'],
      ['Indexes', 'Reorganize or rebuild only when it measurably helps.'],
      ['Capacity', 'Watch disk and log growth before they fill.'],
    ],
  }),

  /* 31 Cloud */
  'cloud-models': stack({
    title: 'Who manages what',
    layers: [
      ['Your data and access', 'Always your job, in every model.'],
      ['Queries and indexes', 'Yours, with some automatic help in managed services.'],
      ['Patching and backups', 'Yours on a VM, the provider in PaaS.'],
      ['Operating system', 'Yours on a VM, hidden in PaaS.'],
      ['Hardware', 'The provider in all cloud models.'],
    ],
  }),
  'cloud-choose': bars({
    title: 'Choosing a SQL Server home', metrics: ['Your control', 'Managed for you', 'Compatibility'],
    options: [
      ['SQL on VM', [10, 2, 10], 'Full control, and you do the administration.'],
      ['Managed Instance', [6, 8, 9], 'Close to full SQL Server, managed for you.'],
      ['Azure SQL Database', [4, 10, 7], 'A managed single database or pool. Some server features are absent.'],
    ],
  }),
  'cloud-migrate': flow({
    title: 'Migration path', height: 190,
    nodes: {
      on: [L, 45, 'db', 'On-premises', 'The current server.'],
      assess: [M, 45, 'file', 'Assess', 'Find unsupported features and size.'],
      move: [R, 45, 'gear', 'Move', 'Copy schema and data, then sync changes.'],
      cloud: [R, 140, 'cloud', 'Cloud DB', 'The new home.'],
      test: [M, 140, 'check', 'Validate', 'Compare counts, sums and performance.'],
    },
    links: [['on', 'assess'], ['assess', 'move'], ['move', 'cloud'], ['cloud', 'test'], ['on', 'cloud']],
    scenarios: [
      ['Planned', 'ok', 'Assess, move, then validate before switching users.', ['on>assess', 'assess>move', 'move>cloud', 'cloud>test']],
      ['Skip assessment', 'bad', 'Unsupported features appear on the night of the cutover.', ['on>cloud']],
    ],
  }),
};
