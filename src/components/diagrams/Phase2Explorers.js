import makeExplorer from './ScenarioExplorer';

const o = (t, tone, msg, extra = {}) => ({ t, tone, msg, ...extra });

export const IndexExplorer = makeExplorer('Index Explorer', [
  ['Seek or scan', 'An index lets the database jump instead of reading everything.', [
    o('No index', 'bad', 'Scan: all 10 million rows are read to find 5.', { lines: ['WHERE customer_id = 7', 'Pages read: about 60,000'] }),
    o('Index on customer_id', 'ok', 'Seek: a few steps down the tree, then the 5 rows.', { lines: ['WHERE customer_id = 7', 'Pages read: about 8'] }),
  ]],
  ['Covering', 'INCLUDE the columns you select to avoid lookups.', [
    o('Key only', 'warn', 'Each matching row needs a second trip (key lookup).', { lines: ['INDEX (customer_id)', 'SELECT order_date, amount', 'Seek + 5,000 key lookups'] }),
    o('Covering', 'ok', 'Everything is in the index. No lookups.', { lines: ['INDEX (customer_id)', '  INCLUDE (order_date, amount)', 'Seek only'] }),
  ]],
  ['Column order', 'The leading column must be filtered to seek.', [
    o('customer_id = 7', 'ok', 'Seek: customer_id is the first column.', { cols: ['customer_id', 'order_date'], rows: [[3, '01-05'], [7, '01-02'], [7, '02-10'], [9, '01-02']], good: [1, 2] }),
    o('order_date = 01-02', 'bad', 'No seek: matching dates are scattered through the index.', { cols: ['customer_id', 'order_date'], rows: [[3, '01-05'], [7, '01-02'], [7, '02-10'], [9, '01-02']], bad: [1, 3] }),
  ]],
  ['Row or column', 'Columnstore reads only the columns it needs.', [
    o('Rowstore', 'warn', 'SUM(amount) still reads whole rows.', { lines: ['[id, customer, date, amount, status]', '[id, customer, date, amount, status]'] }),
    o('Columnstore', 'ok', 'Only the amount column is read, compressed.', { lines: ['id: 101, 102, 103 ...', 'amount: 200, 500, 300 ...   <- read this only'] }),
  ]],
]);

export const PlanExplorer = makeExplorer('Plan Explorer', [
  ['Join types', 'The row counts decide which join is cheap.', [
    o('Nested loops', 'ok', 'Best for a few outer rows with an index on the inner table.', { lines: ['for each of 10 customers:', '  seek their orders'] }),
    o('Merge', 'ok', 'Best when both inputs are already sorted by the key.', { lines: ['customers sorted by id', 'orders sorted by customer_id', 'walk both once'] }),
    o('Hash', 'ok', 'Best for large unsorted inputs. Needs memory.', { lines: ['build hash table from customers', 'probe it with 5 million orders'] }),
  ]],
  ['Estimates', 'Compare estimated rows with actual rows first.', [
    o('Fresh statistics', 'ok', 'The estimate is close, so a hash join is chosen.', { cols: ['operator', 'estimated', 'actual'], rows: [['orders filter', '4,900,000', '5,000,000'], ['join', 'hash', '12 s']] }),
    o('Stale statistics', 'bad', 'The optimizer expects 100 rows and picks nested loops for 5 million.', { cols: ['operator', 'estimated', 'actual'], rows: [['orders filter', '100', '5,000,000'], ['join', 'loops', '3 h']], bad: [0] }),
  ]],
  ['Implicit convert', 'Match the parameter type to the column type.', [
    o('N literal', 'bad', 'The VARCHAR column is converted for every row, which can force a scan.', { lines: ["WHERE customer_code = N'C101'", 'Warning: CONVERT_IMPLICIT'] }),
    o('Matching type', 'ok', 'A direct seek on the index.', { lines: ["WHERE customer_code = 'C101'", 'Index Seek'] }),
  ]],
  ['Routine', 'Change one thing, then measure again.', [
    o('1 Measure', 'warn', 'Baseline: you need a number to beat.', { lines: ['SET STATISTICS IO, TIME ON;', 'logical reads: 61,204'] }),
    o('2 Read plan', 'warn', 'The scan on orders is the costliest part.', { lines: ['Clustered Index Scan (orders)', 'Estimated 5 rows, actual 5'] }),
    o('3 Fix and measure', 'ok', 'One index, and the reads collapse.', { lines: ['CREATE INDEX ... (customer_id) INCLUDE (amount)', 'logical reads: 9'] }),
  ]],
]);

export const TranExplorer = makeExplorer('Transaction Explorer', [
  ['All or nothing', 'A transaction never leaves half a change.', [
    o('Commit', 'ok', 'Both updates are saved together.', { cols: ['owner', 'balance'], rows: [['Asha', 900], ['Ravi', 600]] }),
    o('Crash, then rollback', 'ok', 'The debit is undone. Nothing changed.', { cols: ['owner', 'balance'], rows: [['Asha', 1000], ['Ravi', 500]] }),
    o('No transaction', 'bad', 'The debit stayed and the credit never happened.', { cols: ['owner', 'balance'], rows: [['Asha', 900], ['Ravi', 500]], bad: [0] }),
  ]],
  ['Isolation', 'Higher isolation prevents more surprises but can block more.', [
    o('Read uncommitted', 'bad', 'Dirty read: you see a value that is later rolled back.', { lines: ['A: UPDATE balance = 0  (not committed)', 'B: SELECT balance  ->  0', 'A: ROLLBACK'] }),
    o('Read committed', 'warn', 'No dirty reads, but a second read can differ.', { lines: ['B: SELECT -> 1000', 'A: UPDATE to 900; COMMIT', 'B: SELECT -> 900'] }),
    o('Repeatable read', 'warn', 'The row stays the same, but new rows can appear.', { lines: ['B: COUNT -> 2', 'A: INSERT a new wallet; COMMIT', 'B: COUNT -> 3 (phantom)'] }),
    o('Snapshot', 'ok', 'B keeps seeing the photo taken for its transaction.', { lines: ['B: SELECT -> 1000', 'A: UPDATE to 900; COMMIT', 'B: SELECT -> 1000'] }),
  ]],
  ['Deadlock', 'Use the same order everywhere and retry the victim.', [
    o('Opposite order', 'bad', 'Each waits for the other. SQL Server kills one: error 1205.', { cols: ['session', 'holds', 'wants'], rows: [['A', 'wallet 1', 'wallet 2'], ['B', 'wallet 2', 'wallet 1']], bad: [0, 1] }),
    o('Same order', 'ok', 'B simply waits for A, then runs.', { cols: ['session', 'holds', 'wants'], rows: [['A', 'wallet 1', 'wallet 2'], ['B', 'nothing', 'wallet 1']] }),
  ]],
]);

const SALES = ['sale', 'customer_key', 'city'];

export const DimExplorer = makeExplorer('Dimension Explorer', [
  ['Star', 'Facts in the middle, descriptions around.', [
    o('Fact', 'ok', 'One row per product per order: keys and numbers.', { cols: ['date_key', 'cust_key', 'prod_key', 'amount'], rows: [[20261201, 1, 10, 200], [20261201, 2, 11, 500]] }),
    o('Dimension', 'ok', 'Text used to filter and group.', { cols: ['cust_key', 'name', 'city'], rows: [[1, 'Asha', 'Pune'], [2, 'Ravi', 'Mumbai']] }),
  ]],
  ['SCD types', 'Decide whether history matters.', [
    o('Type 1', 'warn', 'Overwritten: last year\'s Pune sales now count as Mumbai.', { cols: ['cust_key', 'name', 'city'], rows: [[1, 'Asha', 'Mumbai']] }),
    o('Type 2', 'ok', 'A new row with a new key. History is kept.', { cols: ['cust_key', 'city', 'current'], rows: [[1, 'Pune', 'no'], [7, 'Mumbai', 'yes']], good: [1] }),
    o('Type 3', 'warn', 'Only one previous value is remembered.', { cols: ['cust_key', 'city', 'previous'], rows: [[1, 'Mumbai', 'Pune']] }),
  ]],
  ['Sales by city', 'Facts point to the version that was true at the time.', [
    o('With type 2', 'ok', 'The old sale stays in Pune.', { cols: SALES, rows: [['2025 sale', 1, 'Pune'], ['2026 sale', 7, 'Mumbai']] }),
    o('With type 1', 'bad', 'The old sale moved to Mumbai. Past reports changed.', { cols: SALES, rows: [['2025 sale', 1, 'Mumbai'], ['2026 sale', 1, 'Mumbai']], bad: [0] }),
  ]],
  ['Additivity', 'Not every number can be summed.', [
    o('Sales amount', 'ok', 'Additive: sum across days and stores.', { cols: ['day', 'amount'], rows: [['Mon', 200], ['Tue', 300], ['total', 500]] }),
    o('Balance', 'bad', 'Semi-additive: adding days gives a meaningless 2,000. Take the latest.', { cols: ['day', 'balance'], rows: [['Mon', 1000], ['Tue', 1000], ['sum?', 2000]], bad: [2] }),
  ]],
]);

const COLS = ['order_id', 'amount'];

export const MergeExplorer = makeExplorer('Load Explorer', [
  ['MERGE', 'Match on the key: update existing, insert new.', [
    o('Before', 'warn', 'Staging has one change (102) and one new order (104).', { title: 'stg.orders', lines: ['102, 550', '104, 100'], cols: COLS, rows: [[101, 200], [102, 500], [103, 300]] }),
    o('After MERGE', 'ok', '102 updated, 104 inserted, the rest untouched.', { cols: COLS, rows: [[101, 200], [102, 550], [103, 300], [104, 100]], good: [1, 3] }),
  ]],
  ['Rerun', 'A retry must not change the result.', [
    o('Append twice', 'bad', 'Duplicate rows: revenue is overstated.', { cols: COLS, rows: [[104, 100], [104, 100]], bad: [1] }),
    o('Upsert twice', 'ok', 'The second run finds 104 and changes nothing.', { cols: COLS, rows: [[104, 100]] }),
  ]],
  ['Watermark', 'Save the new watermark only after success.', [
    o('Normal run', 'ok', 'Only rows changed after the saved time are read.', { lines: ['saved: 12-01 00:00', 'read: modified_at > saved', 'success -> save 12-02 00:00'] }),
    o('Saved too early', 'bad', 'The load failed after saving. Those rows are never read again.', { lines: ['save 12-02 00:00', 'load fails', 'next run starts from 12-02'] }),
    o('Deleted row', 'warn', 'A watermark cannot see it. Use CDC or change tracking.', { lines: ['source deletes order 101', 'no modified_at to find', 'target still has 101'] }),
  ]],
]);

const PARTS = ['partition', 'read'];

export const PartitionExplorer = makeExplorer('Partition Explorer', [
  ['Pruning', 'Filter on the partition key to skip the rest.', [
    o('Filter by date', 'ok', 'Only February is read.', { lines: ["WHERE sale_date >= '2026-02-01'", "  AND sale_date < '2026-03-01'"], cols: PARTS, rows: [['Jan', 'skipped'], ['Feb', 'yes'], ['Mar', 'skipped']], good: [1] }),
    o('Filter by amount', 'warn', 'The key is not filtered, so every partition is read.', { lines: ['WHERE amount > 100'], cols: PARTS, rows: [['Jan', 'yes'], ['Feb', 'yes'], ['Mar', 'yes']] }),
  ]],
  ['Purge', 'Removing a whole partition is far cheaper than deleting rows.', [
    o('DELETE rows', 'bad', 'Millions of rows are logged one by one, holding locks.', { lines: ["DELETE FROM sales WHERE sale_date < '2026-02-01'"] }),
    o('TRUNCATE partition', 'ok', 'Done in seconds.', { lines: ['TRUNCATE TABLE sales WITH (PARTITIONS (1))'] }),
  ]],
  ['Delta files', 'Too many small files slow every read.', [
    o('Partition by customer', 'bad', 'Millions of tiny files to open.', { lines: ['customer=1/ 2 KB', 'customer=2/ 1 KB', '... millions more'] }),
    o('Partition by date', 'warn', 'Better, but frequent loads still leave small files.', { lines: ['sale_date=12-01/ 40 small files'] }),
    o('After OPTIMIZE', 'ok', 'A few large files.', { lines: ['sale_date=12-01/ 1 compacted file'] }),
  ]],
]);

const BATCH = ['order_id', 'customer', 'amount'];
const ROWS = [[101, 'C1', 200], [102, null, 500], [103, 'C2', -50], [101, 'C1', 200]];

export const QualityExplorer = makeExplorer('Quality Explorer', [
  ['Checks', 'Each rule tests one dimension.', [
    o('Completeness', 'bad', 'Order 102 has no customer.', { cols: BATCH, rows: ROWS, bad: [1] }),
    o('Validity', 'bad', 'A negative amount is not allowed.', { cols: BATCH, rows: ROWS, bad: [2] }),
    o('Uniqueness', 'bad', 'Order 101 appears twice.', { cols: BATCH, rows: ROWS, bad: [0, 3] }),
  ]],
  ['Action', 'Fail, quarantine or warn. Never drop silently.', [
    o('Quarantine', 'ok', 'Good rows load. Bad rows are kept with a reason.', { cols: ['order_id', 'reason'], rows: [[102, 'no customer'], [103, 'amount < 0'], [101, 'duplicate']] }),
    o('Fail the run', 'warn', 'Nothing loads until it is fixed. Right for critical rules.', { lines: ['THROW 50020, \'duplicate keys\', 1;', 'orchestrator: FAILED, alert sent'] }),
    o('Drop silently', 'bad', 'Rows disappear and nobody knows why the total is short.', { lines: ['DELETE FROM stg.orders WHERE ...'] }),
  ]],
  ['Reconcile', 'Compare counts and sums.', [
    o('Match', 'ok', 'Counts and totals agree. Publish.', { cols: ['check', 'source', 'target'], rows: [['rows', 10000, 10000], ['sum', 52400, 52400]] }),
    o('Mismatch', 'bad', 'Same count, different sum. Stop and investigate.', { cols: ['check', 'source', 'target'], rows: [['rows', 10000, 10000], ['sum', 52400, 5240000]], bad: [1] }),
  ]],
]);
