// "Visual workflow" chapter data: one pipeline, shared by every lesson.
export const STAGES = [
  { name: 'Collect', role: 'Data starts in databases, event streams and applications.' },
  { name: 'Ingest', role: 'Batch jobs load it, or events wait in a queue.' },
  { name: 'Store', role: 'It is kept in a lake, a warehouse or a lakehouse, from raw staging to trusted tables.' },
  { name: 'Compute', role: 'Batch and stream processing clean, join and reshape it.' },
  { name: 'Consume', role: 'Scientists, dashboards, analysts and ML services use the results.' },
];

// Lessons tag their uses as 0 source, 1 ingest, 2 staging, 3 transform, 4 warehouse, 5 serve.
// This places each one on a layer of the diagram.
export const LAYER_OF = [0, 1, 2, 3, 2, 4];

export const ABOUT = {
  store: 'Databases and files, such as ChaiKart\'s order database.',
  stream: 'Events arriving continuously, such as clicks or sensor readings.',
  apps: 'Web and mobile applications that create records.',
  load: 'Scheduled jobs that copy data in batches.',
  queue: 'A buffer that holds events in order until they are processed, such as Kafka or Event Hubs.',
  lake: 'Cheap storage for raw files of any shape.',
  warehouse: 'Structured tables tuned for reporting.',
  lakehouse: 'Lake storage with warehouse features, such as Delta tables.',
  batch: 'Processes a large set of data on a schedule.',
  streaming: 'Processes events within seconds of arrival.',
  science: 'Exploration and experiments to answer new questions.',
  bi: 'Dashboards and reports for decisions.',
  self: 'Business users query curated data themselves.',
  ml: 'Models trained on the data and served to applications.',
};

const STORY = "ChaiKart, our online shop. Every night yesterday's orders travel from the app to the sales dashboard.";

// use(stage 0-5, concept, what happens, code or example, what breaks without it)
const u = (stage, concept, how, code, without) => ({ stage, concept, how, code, without });
const flow = (...uses) => ({ story: STORY, uses });

export const workflows = {
  'dbms-l01': flow(
    u(0, "One store", "The shop writes each fact once.", "customers, orders", "Departments keep their own copies."),
    u(3, "Concurrency", "Many jobs read and write together.", "locks, versions", "Updates overwrite each other."),
    u(5, "Controlled access", "Each user sees what they may.", "GRANT SELECT", "Everyone sees everything."),
  ),
  'dbms-l02': flow(
    u(0, "Conceptual schema", "Tables and rules are defined.", "CREATE TABLE customers", "Every program invents its own shape."),
    u(2, "Internal level", "Storage and indexes are tuned.", "CREATE INDEX", "Tuning would break applications."),
    u(5, "External views", "Each role gets a view.", "CREATE VIEW v_rider", "A column change breaks every report."),
  ),
  'dbms-l03': flow(
    u(0, "Source models", "App data may be documents or tables.", "JSON, rows", "The shape is guessed."),
    u(3, "Reshape", "Documents become relational rows.", "OPENJSON", "Nested values cannot be joined."),
    u(4, "Dimensional", "Warehouse tables form a star.", "fact_sales", "Reports are hard to write."),
  ),
  'dbms-l04': flow(
    u(0, "Relations", "App tables follow the model.", "customers", "Duplicate and ordered rows cause bugs."),
    u(2, "Domains", "Types restrict values on landing.", "age INT", "Text appears in number columns."),
    u(3, "Integrity", "Keys are checked before loading.", "NOT NULL, FK", "Orphans reach reports."),
  ),
  'dbms-l05': flow(
    u(3, "Selection and projection", "Only needed rows and columns are read.", "WHERE, column list", "Everything is moved around."),
    u(3, "Join", "Orders meet customers.", "JOIN ON cust_id", "Names cannot be reported."),
    u(4, "Optimizer", "The algebra tree is rewritten.", "predicate pushdown", "Slow plans stay slow."),
  ),
  'dbms-l06': flow(
    u(0, "DML", "Checkout inserts orders.", "INSERT INTO orders", "Nothing is recorded."),
    u(2, "DDL", "Staging tables are created.", "CREATE TABLE stage", "There is nowhere to land data."),
    u(5, "DCL", "Analysts get read access.", "GRANT SELECT", "Too much or too little access."),
  ),
  'dbms-l07': flow(
    u(0, "Business rules", "Dependencies are agreed with the shop.", "cust_id -> city", "Keys are chosen by guesswork."),
    u(3, "Find keys", "Closure shows which columns identify a row.", "(order_id, prod_id)+", "Duplicates slip in."),
    u(4, "Decompose", "Tables are split along dependencies.", "3NF design", "Facts repeat and drift."),
  ),
  'dbms-l08': flow(
    u(0, "Independent facts", "Phones and likes are separate tables.", "customer_phone", "Adding a phone means many rows."),
    u(3, "Avoid fan-out", "Unrelated lists are not joined together.", "aggregate separately", "Totals are multiplied."),
    u(4, "Bridge tables", "Warehouses link sets with bridges.", "bridge_likes", "Measures are double counted."),
  ),
  'dbms-l09': flow(
    u(0, "Concurrent checkout", "Sales update stock together.", "UPDATE stock", "Sales are lost."),
    u(3, "Serializable jobs", "Loads behave as if alone.", "isolation level", "Totals mix old and new."),
    u(5, "Consistent reads", "Reports see one point in time.", "snapshot", "Numbers do not add up."),
  ),
  'dbms-l10': flow(
    u(0, "Row locks", "Checkout locks the stock row.", "UPDLOCK", "Two sales read the same stock."),
    u(1, "Versioned reads", "Extract reads without blocking.", "snapshot isolation", "The copy blocks checkout."),
    u(3, "Retry", "Deadlock victims run again.", "error 1205", "The nightly job fails."),
  ),
  'dbms-l11': flow(
    u(0, "Log", "Every change is logged.", "transaction log", "A crash corrupts data."),
    u(2, "Recovery", "Restart redoes and undoes.", "crash recovery", "Half loads remain."),
    u(5, "Backup", "Disk loss is covered.", "full + log", "History is gone."),
  ),
  'dbms-l12': flow(
    u(0, "Indexed lookups", "The app finds one order.", "B+ tree on order_id", "Every search scans."),
    u(2, "Heap staging", "Loads append quickly.", "heap table", "Loading is slow."),
    u(4, "Hash distribution", "Warehouses spread rows by hash.", "HASH(cust_id)", "One node does all the work."),
  ),
  'fnd-l01': flow(
    u(0, "Source system", "The app saves every sale.", "orders, customers, products", "There is no data to work with."),
    u(3, "Pipeline", "A job cleans and joins the sales.", "nightly at 01:00", "Someone copies rows by hand and makes mistakes."),
    u(5, "Serving", "Kabir opens the sales dashboard.", "sales by city", "Data is collected and never used."),
  ),
  'fnd-l02': flow(
    u(0, "Generate", "Checkout creates order 101.", "INSERT INTO orders ...", "Nothing exists to analyse."),
    u(2, "Store raw", "The untouched rows are kept.", "raw.orders", "A bad transform cannot be undone."),
    u(5, "Serve", "The report shows the total.", "SELECT city, SUM(amount)", "No decision uses the data."),
  ),
  'fnd-l03': flow(
    u(0, "Mixed sources", "Orders, JSON and photos are created.", "table, json, jpg", "Some data is ignored."),
    u(2, "Land as is", "Files are kept in their own format.", "raw/delivery/*.json", "Fields that change break the load."),
    u(3, "Flatten", "Nested items become rows.", "OPENJSON(items)", "Items cannot be counted."),
  ),
  'fnd-l04': flow(
    u(1, "Landing format", "Partners send CSV and JSON.", "feed.csv", "Wrong types slip in."),
    u(2, "Convert to Parquet", "Raw files become typed columnar files.", "df.write.parquet(...)", "Queries read far more than needed."),
    u(5, "Column pruning", "The report reads only amount.", "SELECT SUM(amount)", "Reports stay slow and costly."),
  ),
  'fnd-l05': flow(
    u(0, "OLTP source", "Checkout writes orders.", "INSERT INTO orders", "No record of sales."),
    u(1, "Copy out", "Changes are copied each night.", "WHERE changed > @last", "Reports must hit production."),
    u(4, "OLAP store", "The warehouse answers big questions.", "fact_sales", "Checkout slows when reports run."),
  ),
  'fnd-l06': flow(
    u(0, "App database", "Orders are saved.", "shop.orders", "Checkout has nowhere safe to write."),
    u(2, "Lake", "Raw files are kept cheaply.", "abfss://raw/...", "History is lost."),
    u(4, "Warehouse or lakehouse", "Clean tables serve reports.", "gold.sales", "Every analyst cleans data again."),
  ),
  'fnd-l07': flow(
    u(0, "Events", "Each payment is an event.", "{order_id: 104}", "Nothing to react to."),
    u(1, "Queue or batch", "Events wait in a queue, or files wait for night.", "topic: orders", "Bursts overwhelm the system."),
    u(5, "Freshness", "Alerts are instant, reports are daily.", "SLA: 07:00", "Money is spent on speed nobody needs."),
  ),
  'fnd-l08': flow(
    u(1, "Extract", "Only new orders are read.", "WHERE changed > @last", "The source is hammered."),
    u(2, "Load raw", "Rows land as they are.", "raw.orders", "Nothing to reprocess from."),
    u(3, "Transform", "Cities are trimmed and duplicates removed.", "UPPER(TRIM(city))", "Pune appears three ways."),
  ),
  'fnd-l09': flow(
    u(0, "Sources", "Database, supplier file and partner API.", "csv, HTTPS, CDC", "Data stays outside."),
    u(1, "Incremental ingest", "Only changes are taken.", "watermark = 103", "Every run rereads everything."),
    u(2, "Landing", "Arrivals are stored with their load time.", "raw/2027-01-01/", "You cannot tell what arrived when."),
  ),
  'fnd-l10': flow(
    u(3, "Parallel processing", "Each machine sums its own partition.", "groupBy(city)", "One machine runs out of memory."),
    u(4, "Replication", "Copies survive a failed server.", "2 replicas", "One failure loses data."),
    u(3, "Retry", "A failed task runs again.", "attempt 2 of 3", "One glitch fails the whole job."),
  ),
  'fnd-l11': flow(
    u(1, "Pick up files", "A script moves new files in.", "mv inbox/*.csv raw/", "Files pile up unread."),
    u(2, "Inspect", "Check size and first rows.", "wc -l; head", "A broken file is loaded blindly."),
    u(3, "Schedule", "cron starts the load.", "0 1 * * *", "Someone must remember every night."),
  ),
  'fnd-l12': flow(
    u(1, "Orchestrate", "Tasks run in order.", "extract >> check >> load", "A report builds on half-loaded data."),
    u(3, "Idempotent load", "MERGE on order_id.", "MERGE INTO sales", "A retry doubles revenue."),
    u(5, "SLA and alert", "Someone is told before 07:00.", "on_failure: email", "Kabir finds the problem first."),
  ),
  'sql-l01': flow(
    u(0, 'Primary key', 'Each order gets its own order_id in the app database.', 'order_id INT IDENTITY PRIMARY KEY', 'Two orders cannot be told apart, so updates hit the wrong row.'),
    u(1, 'Natural key', 'The job matches rows with the business key from the source.', 'match on source.order_no', 'A rerun cannot recognise rows it already copied.'),
    u(3, 'Foreign key check', 'Orders are checked against customers before loading.', 'LEFT JOIN customers ... WHERE c.cust_id IS NULL', 'Orphan orders silently drop out of reports.'),
    u(4, 'Surrogate key', 'Dimension tables get their own meaningless id.', 'customer_key INT IDENTITY', 'A changed email or code breaks history.'),
    u(5, 'Unique key', 'One row per id keeps joins from multiplying.', 'GET /orders/4821', 'A duplicate customer doubles the revenue on the dashboard.'),
  ),
  'sql-l02': flow(
    u(0, 'CHECK and NOT NULL', 'The app database refuses impossible values at entry.', 'CHECK (amount > 0)', 'Negative or empty amounts enter the system.'),
    u(2, 'Loose staging', 'Staging accepts raw rows, then checks find the bad ones.', 'SELECT * FROM stg.orders WHERE amount <= 0', 'One bad row fails the whole file, with no record of why.'),
    u(3, 'DEFAULT', 'Missing values get a known value.', 'status VARCHAR(10) DEFAULT \'open\'', 'NULLs appear and counts come out wrong.'),
    u(4, 'UNIQUE and FOREIGN KEY', 'Final tables block duplicates and orphans.', 'UNIQUE (order_no)', 'A rerun loads the same order twice.'),
  ),
  'sql-l03': flow(
    u(0, '3NF', 'The app stores each customer fact once.', 'customers(cust_id, name, city)', 'A city change must be edited in thousands of orders.'),
    u(2, '1NF', 'A list of items in one field is split into one row per item.', "'Pen,Book'  ->  2 rows", 'Items cannot be counted or joined.'),
    u(3, '2NF', 'Product details move out of the order line table.', 'order_items(order_id, prod_id, qty)', 'The same product name is repeated and drifts.'),
    u(5, 'Join to rebuild', 'Reports join the clean tables back together.', 'orders JOIN customers USING cust_id', 'Nothing breaks, but heavy joins can be slow (Lesson 4).'),
  ),
  'sql-l04': flow(
    u(0, 'BCNF', 'Every rule hangs off a key, so the app cannot contradict itself.', 'agents(agent_id, category)', 'The same fact is stored in two ways that disagree.'),
    u(3, 'Denormalize on purpose', 'City and category are copied onto the sales rows.', 'JOIN once at load time', 'Every dashboard repeats the same joins.'),
    u(4, 'Star schema', 'A wide, flat dimension sits around a fact table.', 'fact_sales + dim_customer', 'Queries need long chains of joins.'),
    u(5, 'Controlled redundancy', 'Reads are fast because the copies are already there.', 'SELECT city, SUM(amount) ... GROUP BY city', 'Slow reports. Without a rebuild job, stale copies.'),
  ),
  'sql-l05': flow(
    u(0, 'ER model', 'Customers, orders and products are drawn before tables are built.', 'customer 1 --< order >--< product', 'Tables are built wrongly and are costly to change.'),
    u(1, 'Load order', 'Parents are loaded before children.', 'customers, then orders, then order_items', 'Child rows arrive with no parent.'),
    u(3, 'Junction table', 'Many orders and many products meet in order_items.', 'PRIMARY KEY (order_id, prod_id)', 'Products end up in a comma list.'),
    u(4, 'Cardinality', 'One-to-many links become facts and dimensions.', 'dim_customer 1 --< fact_sales', 'A wrong join fans out and inflates totals.'),
  ),
  'sql-l06': flow(
    u(1, 'View as a contract', 'The job reads a view, not the raw app tables.', 'SELECT * FROM dbo.v_orders_export', 'An app column rename breaks the pipeline.'),
    u(3, 'View for reuse', 'One cleaning query is saved and reused.', 'CREATE VIEW stg.v_clean_orders AS ...', 'Each job cleans data differently.'),
    u(4, 'Indexed view', 'Heavy totals are stored and kept up to date.', 'WITH SCHEMABINDING + unique clustered index', 'Totals are recalculated on every request.'),
    u(5, 'Security view', 'Analysts see only safe columns.', 'GRANT SELECT ON v_sales_public', 'Personal data leaks into reports.'),
  ),
  'sql-l07': flow(
    u(1, 'Permanent staging', 'Incoming rows go to a real table that survives a crash.', 'stg.orders (batch_id)', 'A failed job must copy everything again.'),
    u(2, '#temp table', 'A large middle result is stored once and reused.', 'SELECT ... INTO #new_orders', 'The same heavy query runs three times.'),
    u(3, '@table variable', 'A small list drives a step, or survives a rollback.', 'DECLARE @errors TABLE (msg NVARCHAR(400))', 'Error details vanish with the ROLLBACK.'),
    u(5, 'CTE', 'A report query is split into readable steps.', 'WITH daily AS (...) SELECT ...', 'Long nested queries nobody can fix.'),
  ),
  'sql-l08': flow(
    u(1, 'Procedure with parameters', 'The orchestrator calls one procedure per batch.', 'EXEC usp_LoadSales @batch_id = 77', 'Load logic is copied into every tool.'),
    u(2, 'TRY/CATCH and THROW', 'A bad file is logged and the job turns red.', 'BEGIN CATCH ... THROW; END CATCH', 'The job looks green while data is wrong.'),
    u(3, 'Transaction', 'The whole merge happens, or none of it.', 'SET XACT_ABORT ON; BEGIN TRAN', 'A half-loaded table, then doubled rows on rerun.'),
    u(4, 'Return code and log', 'The run is recorded for monitoring.', 'INSERT INTO run_log ...; RETURN 0', 'Nobody knows what loaded.'),
    u(5, 'EXECUTE permission', 'Apps get data only through procedures.', 'GRANT EXECUTE ON usp_SalesReport', 'Users query tables directly.'),
  ),
  'sql-l09': flow(
    u(2, 'Scalar function', 'Phone numbers and codes are standardised.', 'dbo.fn_CleanPhone(phone)', 'Each job writes its own cleaning rule.'),
    u(3, 'Inline table function', 'A reusable slice with parameters feeds the transform.', 'FROM dbo.fn_OrdersBetween(@from, @to)', 'The same filter is rewritten everywhere.'),
    u(4, 'Avoid row-by-row calls', 'Big loads join to a rate table instead of calling a function.', 'JOIN exchange_rate r ON r.day = s.day', 'A 2 minute load takes 40 minutes.'),
    u(5, 'CROSS APPLY', 'The dashboard shows the latest 3 orders per customer.', 'CROSS APPLY dbo.fn_TopOrders(c.id, 3)', 'Top-N per group becomes hard to write.'),
  ),
  'sql-l10': flow(
    u(0, 'Audit trigger', 'Every price change in the app is recorded.', 'AFTER UPDATE: deleted JOIN inserted', 'Nobody knows who changed a price.'),
    u(1, 'CDC instead of triggers', 'Changed rows are read from the log for the pipeline.', 'cdc.fn_cdc_get_all_changes_...', 'Triggers slow every write in the app.'),
    u(3, 'Set-based trigger rule', 'A trigger on a load table handles all rows at once.', 'INSERT ... SELECT FROM inserted', 'Only one row of a big load is processed.'),
    u(4, 'DDL trigger', 'Accidental DROP TABLE is blocked.', 'ON DATABASE FOR DROP_TABLE ... ROLLBACK', 'A script deletes a warehouse table.'),
  ),
  'sql-l11': flow(
    u(1, 'Loop over tables', 'A cursor walks the list of tables to copy.', 'cursor over etl.table_list', 'A new table needs new code.'),
    u(3, 'Set-based update', 'All rows are transformed in one statement.', 'UPDATE ... SET band = CASE ...', 'A row loop takes hours.'),
    u(4, 'Batched delete', 'Old data is purged in small chunks.', 'DELETE TOP (5000) ...', 'A huge transaction blocks everyone.'),
    u(5, 'Window function', 'Running revenue is calculated without a loop.', 'SUM(amount) OVER (ORDER BY day ...)', 'Reports are slow and complex.'),
  ),
  'sql-l12': flow(
    u(0, 'Keys, constraints, 3NF', 'The app database is designed to stay correct.', 'PK, FK, CHECK', 'Bad data starts at the source.'),
    u(1, 'Views and procedures', 'The job reads a view and is run by a procedure.', 'EXEC usp_Extract', 'A fragile pipeline.'),
    u(2, 'Staging tables', 'Rows are landed and validated.', 'stg.orders', 'No safe place to check data.'),
    u(3, 'Set-based SQL', 'Functions and joins reshape whole sets.', 'one UPDATE, not a cursor', 'The load misses its morning deadline.'),
    u(4, 'Star schema and audit', 'History is modelled and changes are tracked.', 'fact_sales, temporal tables', 'No trusted history.'),
    u(5, 'Security view', 'Dashboards read a safe view.', 'v_sales_public', 'Sensitive columns are exposed.'),
  ),
  'sql-l13': flow(
    u(0, 'Clustered index', 'App tables are stored in order_id order.', 'CREATE CLUSTERED INDEX ... (order_id)', 'Every order lookup scans the table.'),
    u(1, 'Index the watermark', 'The extract finds changed rows quickly.', 'INDEX (modified_at)', 'The nightly extract slows the live app.'),
    u(3, 'Index the join key', 'Matching staging to target uses a seek.', 'INDEX (order_id)', 'The load scans millions of rows.'),
    u(4, 'Columnstore', 'Fact tables are compressed by column.', 'CLUSTERED COLUMNSTORE INDEX', 'Totals take minutes.'),
    u(5, 'Covering index', 'A dashboard query is answered from the index.', '(cust_id) INCLUDE (amount)', 'Key lookups for every row.'),
  ),
  'sql-l14': flow(
    u(1, 'Measure the extract', 'Logical reads show what the job costs the source.', 'SET STATISTICS IO ON', 'Nobody knows it is reading everything.'),
    u(3, 'Read the actual plan', 'Estimates are compared with real rows.', 'estimated 100, actual 5,000,000', 'A 3 hour job stays unexplained.'),
    u(4, 'Update statistics', 'Fresh statistics after a big load.', 'UPDATE STATISTICS dbo.fact_sales', 'The wrong join type is chosen.'),
    u(5, 'Query Store', 'Slow dashboard queries are found with their plan history.', 'Top resource consuming queries', 'Regressions go unnoticed.'),
  ),
  'sql-l15': flow(
    u(0, 'Short transactions', 'Checkout saves the order and stock together.', 'BEGIN TRAN ... COMMIT', 'Orders without stock updates.'),
    u(1, 'Row versioning', 'The extract reads without blocking checkout.', 'READ_COMMITTED_SNAPSHOT ON', 'Customers wait while data is copied.'),
    u(3, 'Deadlock retry', 'A killed transform is run again.', 'error 1205 -> retry', 'The pipeline fails at night.'),
    u(4, 'Atomic publish', 'A batch appears all at once.', 'one transaction per batch', 'Reports show half a day.'),
  ),
  'sql-l16': flow(
    u(0, 'Business process', 'The sale in the app is the event to model.', 'order line', 'Tables copy the app and are hard to analyse.'),
    u(3, 'Grain and surrogate keys', 'Rows are shaped to one per product per order.', 'lookup customer_key', 'Double counted totals.'),
    u(4, 'Star schema with SCD 2', 'Facts and dimensions keep history.', 'fact_sales + dim_customer', 'Past reports change.'),
    u(5, 'Slice and dice', 'Dashboards group facts by dimension text.', 'SUM(amount) BY city, month', 'Every report invents its own joins.'),
  ),
  'sql-l17': flow(
    u(1, 'Watermark or CDC', 'Only changed rows are copied.', 'WHERE modified_at > @last', 'Billions of rows move each night.'),
    u(2, 'Deduplicate', 'One latest row per key.', 'ROW_NUMBER() ... WHERE rn = 1', 'MERGE fails or duplicates.'),
    u(4, 'MERGE', 'Changes are upserted into the warehouse.', 'MERGE ... WHEN MATCHED ...', 'Reruns load the day twice.'),
  ),
  'sql-l18': flow(
    u(2, 'Bronze Delta table', 'Raw files are landed as Delta.', 'USING DELTA', 'Failed writes leave partial files.'),
    u(3, 'Compaction', 'Small files are merged.', 'OPTIMIZE silver.orders', 'Reads open thousands of files.'),
    u(4, 'Partition by date', 'Old months are removed or switched fast.', 'PARTITIONED BY (sale_date)', 'Huge deletes block loads.'),
    u(5, 'Partition pruning', 'A dashboard reads only the asked dates.', 'WHERE sale_date = \'2026-12-01\'', 'Full history scanned every time.'),
  ),
  'sql-l19': flow(
    u(0, 'Constraints and contract', 'The producer agrees columns and rules.', 'CHECK (amount > 0)', 'Silent format changes.'),
    u(2, 'Quality gate', 'Nulls, duplicates and ranges are tested.', 'HAVING COUNT(*) > 1', 'Bad rows reach the warehouse.'),
    u(3, 'Quarantine', 'Bad rows are set aside with a reason.', 'INSERT INTO dq.quarantine', 'Rows vanish without a trace.'),
    u(4, 'Reconcile', 'Counts and sums are compared.', 'SUM(source) = SUM(target)', 'Wrong revenue is published.'),
    u(5, 'Freshness check', 'The dashboard shows when data was last loaded.', 'MAX(loaded_at)', 'Yesterday\'s numbers read as today\'s.'),
  ),
  'sql-l20': flow(
    u(1, 'JSON shredding', 'API payloads become rows on the way in.', 'OPENJSON(payload) WITH (...)', 'Nested data stays locked in text.'),
    u(2, 'Deduplicate with ROW_NUMBER', 'Only the latest version of each order is kept.', 'ROW_NUMBER() OVER (PARTITION BY order_id ...)', 'Duplicates reach the warehouse.'),
    u(3, 'Windows and APPLY', 'Running totals and top rows per customer.', 'SUM(amount) OVER (...)', 'Slow row-by-row subqueries.'),
    u(5, 'Pivot and hierarchy', 'Reports show months as columns and roll up a tree.', 'SUM(CASE ...) ; recursive CTE', 'Analysts rebuild it in spreadsheets.'),
  ),
  'sql-l21': flow(
    u(0, 'Pages and row width', 'Order rows are kept narrow.', 'row size x rows per 8 KB page', 'Every query reads more pages.'),
    u(1, 'Buffer pool', 'The extract reads through memory.', 'logical vs physical reads', 'The job thrashes the disk.'),
    u(3, 'Ordered loading', 'Rows arrive in key order.', 'increasing key, no GUIDs', 'Page splits and fragmentation.'),
    u(4, 'Compression', 'Fact tables take less space.', 'DATA_COMPRESSION = PAGE', 'Higher storage and I/O cost.'),
  ),
  'sql-l22': flow(
    u(1, 'Parameterized calls', 'The job reuses one plan.', 'sp_executesql with @batch_id', 'A new compile for every batch.'),
    u(3, 'Update statistics', 'Statistics are refreshed after a load.', 'UPDATE STATISTICS dbo.sales', 'Bad join choices in the transform.'),
    u(4, 'Cardinality estimates', 'Row guesses decide the join and memory.', 'compare estimated and actual', 'Spills and hour-long queries.'),
    u(5, 'Parameter sniffing', 'A report suits both small and large customers.', 'OPTION (RECOMPILE)', 'Fast for some users, slow for others.'),
  ),
  'sql-l23': flow(
    u(0, 'Log and point in time', 'The shop can be restored to a minute.', 'BACKUP LOG shop ...', 'A bad DELETE is permanent.'),
    u(1, 'Crash recovery', 'A killed extract leaves no half changes.', 'redo then undo', 'Partial data after a restart.'),
    u(2, 'Simple recovery for staging', 'Reloadable staging needs less log care.', 'SET RECOVERY SIMPLE', 'The staging log fills the disk.'),
    u(4, 'Backups and tested restores', 'The warehouse has a recovery plan.', 'full + differential + log', 'Days of reloading after a failure.'),
  ),
  'sql-l24': flow(
    u(0, 'Synchronous replica', 'Checkout survives a server failure.', 'availability group + listener', 'The shop stops selling.'),
    u(1, 'Read from a secondary', 'The extract spares the primary.', 'ApplicationIntent=ReadOnly', 'Customers feel the nightly load.'),
    u(4, 'Asynchronous copy', 'The warehouse has a copy in another region.', 'geo-replication', 'A region outage stops the business.'),
    u(5, 'Retry on failover', 'Dashboards reconnect by themselves.', 'retry with backoff', 'Errors until someone restarts the app.'),
  ),
  'sql-l25': flow(
    u(0, 'Least privilege', 'The app account can only do what checkout needs.', 'GRANT EXECUTE ON SCHEMA::shop', 'One leaked password exposes everything.'),
    u(1, 'Managed identity', 'The pipeline signs in without a stored password.', 'Managed identity + Key Vault', 'Secrets end up in Git.'),
    u(2, 'Encryption at rest', 'Staged files are encrypted.', 'TDE / storage encryption', 'A stolen disk is readable.'),
    u(5, 'Row-level security', 'Each region sees only its own sales.', 'CREATE SECURITY POLICY ...', 'Everyone sees all customers.'),
  ),
  'sql-l26': flow(
    u(0, 'Temporal tables', 'Price history is kept automatically.', 'SYSTEM_VERSIONING = ON', 'Old prices are lost.'),
    u(3, 'Hierarchy handling', 'The category tree is flattened.', 'recursive CTE', 'Reports cannot roll up.'),
    u(4, 'Bridge, factless and vault', 'Awkward relationships are modelled cleanly.', 'bridge_account_owner', 'Double counting.'),
    u(5, 'Role-playing date', 'Reports compare order and ship dates.', 'dim_date as order_date and ship_date', 'Duplicate date tables.'),
  ),
  'sql-l27': flow(
    u(1, 'ELT', 'Raw data is loaded first.', 'COPY into staging', 'Transforms block the extract.'),
    u(2, 'Staging and bronze', 'A reloadable raw layer is kept.', 'bronze.orders', 'No way to rebuild.'),
    u(4, 'Core and marts', 'Conformed, distributed fact tables.', 'DISTRIBUTION = HASH(customer_key)', 'Slow joins and mismatched numbers.'),
    u(5, 'Semantic layer', 'Metrics are defined once.', 'measure: revenue', 'Two dashboards disagree.'),
  ),
  'sql-l28': flow(
    u(0, 'Replicas and sharding', 'The shop database grows with traffic.', 'shard key: cust_id', 'Checkout slows at peak.'),
    u(1, 'Queue', 'Bursts of events are buffered.', 'events -> queue -> loader', 'The database is overwhelmed.'),
    u(3, 'Distributed processing', 'Work is split across nodes.', 'partitioned by key', 'One node does everything.'),
    u(5, 'Cache', 'Popular dashboard answers are reused.', 'cache-aside with expiry', 'The same query runs thousands of times.'),
  ),
  'sql-l29': flow(
    u(0, 'Expand and contract', 'The app schema changes without downtime.', 'ADD column; backfill; DROP later', 'A release breaks the shop.'),
    u(3, 'Code review and CI', 'Transform SQL is tested before release.', 'pull request + tests', 'Errors found by users.'),
    u(4, 'Migrations', 'Warehouse changes are versioned.', 'V042__add_email.sql', 'Environments drift apart.'),
  ),
  'sql-l30': flow(
    u(0, 'Blocking and waits', 'The live database is watched.', 'sys.dm_exec_requests', 'Users report problems first.'),
    u(1, 'Job alerts', 'A failed load notifies an owner.', 'on failure: alert', 'Stale data for days.'),
    u(3, 'Duration baseline', 'A slow transform stands out.', 'run_log durations', 'Gradual decay is unnoticed.'),
    u(4, 'Maintenance', 'Integrity, statistics and indexes are kept up.', 'DBCC CHECKDB', 'Corruption found too late.'),
  ),
  'sql-l31': flow(
    u(0, 'Managed database', 'The shop runs on a cloud service.', 'Azure SQL Database', 'Time spent patching servers.'),
    u(1, 'Retry transient errors', 'The job survives brief failovers.', 'retry with backoff', 'Random night failures.'),
    u(4, 'Serverless or pools', 'Warehouse cost follows use.', 'auto pause', 'Paying for idle compute.'),
    u(5, 'Portable SQL', 'Reports move between engines.', 'COALESCE, CASE', 'A rewrite on every migration.'),
  ),
  'transformations-actions': flow(
    u(1, 'Read is lazy', 'Spark notes what to read but reads nothing yet.', "df = spark.read.parquet('/sales')", 'You expect data to load here and it does not.'),
    u(3, 'Transformations', 'Filters and groupings build a plan.', "df.filter('amount > 0').groupBy('city')", 'Nothing runs, which is confusing when debugging.'),
    u(4, 'Action', 'Writing the result runs the whole plan.', "out.write.save('/gold/sales')", 'The pipeline produces no output.'),
    u(5, 'Avoid extra actions', 'Every count() or show() reruns the plan unless cached.', 'out.cache()', 'The job does the same work several times.'),
  ),
  'shuffle-partitioning': flow(
    u(1, 'Input partitions', 'Files are split so executors read in parallel.', 'one task per partition', 'One slow task reads everything.'),
    u(3, 'Shuffle', 'groupBy moves rows across the network by key.', "df.groupBy('city').sum('amount')", 'Unplanned shuffles dominate the run time.'),
    u(4, 'Partitioned write', 'The output is organised by date.', "write.partitionBy('order_date')", 'Every query scans all the history.'),
    u(5, 'Partition pruning', 'The dashboard reads only the days it needs.', "where order_date = '2026-12-01'", 'Slow and costly queries.'),
  ),
  'joins-broadcast': flow(
    u(2, 'Small lookup table', 'A small product list lands beside a big orders table.', 'products: 50 MB, orders: 20 GB', 'You cannot pick a join plan without knowing sizes.'),
    u(3, 'Broadcast join', 'The small table is copied to every executor.', "orders.join(broadcast(products), 'prod_id')", 'Both sides are shuffled.'),
    u(4, 'Sort-merge join', 'Two big tables are shuffled by key and merged.', "orders.join(payments, 'order_id')", 'Broadcasting a big table runs out of memory.'),
  ),
  'aqe-tuning': flow(
    u(1, 'Uneven input', 'One city has most of the orders.', 'skewed key: Mumbai', 'One task runs far longer than the rest.'),
    u(3, 'AQE skew join', 'Spark splits the oversized partition while running.', 'spark.sql.adaptive.skewJoin.enabled', 'A straggler task, or out of memory.'),
    u(4, 'Coalesce partitions', 'Tiny partitions are merged before the write.', 'spark.sql.adaptive.coalescePartitions.enabled', 'Thousands of tiny files.'),
    u(5, 'Faster reads', 'Fewer, even files make queries quicker.', 'OPTIMIZE gold.sales', 'Dashboards slow down.'),
  ),
};
