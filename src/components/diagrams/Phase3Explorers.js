import makeExplorer from './ScenarioExplorer';

const o = (t, tone, msg, extra = {}) => ({ t, tone, msg, ...extra });
const table = (cols, rows, extra = {}) => ({ cols, rows, ...extra });

export const AdvSqlExplorer = makeExplorer('Advanced SQL Explorer', [
  ['Ranking', 'Choose the ranking by how ties should count.', [
    o('ROW_NUMBER', 'ok', 'Every row gets its own number.', table(['seller', 'amount', 'n'], [['Asha', 500, 1], ['Ravi', 500, 2], ['Meera', 300, 3]])),
    o('RANK', 'ok', 'Ties share, and the next number is skipped.', table(['seller', 'amount', 'n'], [['Asha', 500, 1], ['Ravi', 500, 1], ['Meera', 300, 3]])),
    o('DENSE_RANK', 'ok', 'Ties share, with no gap.', table(['seller', 'amount', 'n'], [['Asha', 500, 1], ['Ravi', 500, 1], ['Meera', 300, 2]])),
  ]],
  ['Recursion', 'Each step finds the next level down.', [
    o('Anchor', 'warn', 'Start with the person who has no manager.', table(['name', 'depth'], [['Asha', 0]])),
    o('Step 1', 'warn', 'Add people who report to the last level.', table(['name', 'depth'], [['Asha', 0], ['Ravi', 1], ['Isha', 1]], { good: [1, 2] })),
    o('Step 2', 'ok', 'Repeat until no rows come back.', table(['name', 'depth'], [['Asha', 0], ['Ravi', 1], ['Isha', 1], ['Dev', 2]], { good: [3] })),
  ]],
  ['Pivot', 'Rows become columns.', [
    o('Long', 'warn', 'One row per month.', table(['seller', 'month', 'amount'], [['Asha', 'Jan', 200], ['Asha', 'Feb', 300]])),
    o('Wide', 'ok', 'One row per person.', table(['seller', 'jan', 'feb'], [['Asha', 200, 300]])),
  ]],
  ['JSON', 'Shred JSON into rows before analysing it.', [
    o('Raw', 'warn', 'One text value with nested items.', { lines: ['{"id":101,"items":[', '  {"p":"Pen","q":2},', '  {"p":"Book","q":1}]}'] }),
    o('OPENJSON', 'ok', 'Each item is now a row.', table(['p', 'q'], [['Pen', 2], ['Book', 1]])),
  ]],
]);

export const StorageExplorer = makeExplorer('Storage Explorer', [
  ['Row width', 'Narrow rows mean fewer pages to read.', [
    o('Wide row', 'bad', 'About 4 rows per page: 1 million rows need 250,000 pages.', { lines: ['row: 2,000 bytes', 'page: 8 KB'] }),
    o('Narrow row', 'ok', 'About 80 rows per page: only 12,500 pages.', { lines: ['row: 100 bytes', 'page: 8 KB'] }),
  ]],
  ['Page split', 'Random inserts split full pages.', [
    o('Full page', 'warn', 'No room for key 25.', table(['page', 'keys'], [['P1', '10 20 30 40']])),
    o('After split', 'bad', 'Half the rows moved. More log and fragmentation.', table(['page', 'keys'], [['P1', '10 20 25'], ['P2', '30 40']], { bad: [1] })),
    o('Increasing key', 'ok', 'New rows go to the end. No middle splits.', table(['page', 'keys'], [['P1', '10 20 30 40'], ['P2', '50']])),
  ]],
  ['Memory', 'Reading from memory is far faster than from disk.', [
    o('First run', 'warn', 'Pages come from disk.', { lines: ['logical reads: 500', 'physical reads: 500'] }),
    o('Second run', 'ok', 'Pages are already in the buffer pool.', { lines: ['logical reads: 500', 'physical reads: 0'] }),
  ]],
  ['Write path', 'Log first, data later.', [
    o('1 Change', 'warn', 'The page changes in memory only.', { lines: ['buffer pool: page is dirty'] }),
    o('2 Commit', 'ok', 'The log record is on disk. The change is safe.', { lines: ['log file: record written'] }),
    o('3 Checkpoint', 'ok', 'The data page is written later.', { lines: ['data file: page updated'] }),
  ]],
]);

export const StatsExplorer = makeExplorer('Optimizer Explorer', [
  ['Histogram', 'Skew changes the best plan.', [
    o('Rare value', 'ok', 'Few rows expected: an index seek is chosen.', table(['customer', 'rows'], [[1, 10], [2, 900000]], { good: [0] })),
    o('Common value', 'warn', 'Most of the table: a scan is cheaper.', table(['customer', 'rows'], [[1, 10], [2, 900000]], { bad: [1] })),
  ]],
  ['Plan reuse', 'Parameters let one plan serve everyone.', [
    o('Concatenated', 'bad', 'Every value compiles a new plan.', { lines: ["'... WHERE id = 1'", "'... WHERE id = 2'", "'... WHERE id = 3'", 'plans cached: 3'] }),
    o('Parameterized', 'ok', 'One plan, reused.', { lines: ["'... WHERE id = @id'", 'plans cached: 1'] }),
  ]],
  ['Sniffing', 'The first value shapes the cached plan.', [
    o('Small first', 'bad', 'A seek plan is cached and is slow for the big customer.', { lines: ['EXEC p @c = 1   (10 rows)', 'EXEC p @c = 2   (900,000 rows, slow)'] }),
    o('RECOMPILE', 'ok', 'Each call gets a fitting plan at some CPU cost.', { lines: ['OPTION (RECOMPILE)'] }),
  ]],
]);

export const BackupExplorer = makeExplorer('Recovery Explorer', [
  ['Backups', 'Each type holds a different slice.', [
    o('Full', 'ok', 'Everything up to 00:00.', table(['backup', 'time'], [['Full', '00:00'], ['Diff', '06:00'], ['Logs', 'every 15 min']], { good: [0] })),
    o('Differential', 'ok', 'Changes since the full.', table(['backup', 'time'], [['Full', '00:00'], ['Diff', '06:00'], ['Logs', 'every 15 min']], { good: [1] })),
    o('Log', 'ok', 'Every change, in order.', table(['backup', 'time'], [['Full', '00:00'], ['Diff', '06:00'], ['Logs', 'every 15 min']], { good: [2] })),
  ]],
  ['Bad DELETE', 'Point-in-time restore needs log backups.', [
    o('FULL model', 'ok', 'Restore to 10:14. Nothing important is lost.', { lines: ['10:15 DELETE without WHERE', 'restore full + diff + logs', 'STOPAT 10:14'] }),
    o('SIMPLE model', 'bad', 'Only the last full or differential: hours of work lost.', { lines: ['last backup: 06:00', 'lost: 06:00 to 10:15'] }),
  ]],
  ['Crash', 'Recovery replays and undoes from the log.', [
    o('Redo', 'warn', 'Committed changes not yet in data files are replayed.', table(['tx', 'state'], [['T1', 'committed'], ['T2', 'open']], { good: [0] })),
    o('Undo', 'ok', 'Open transactions are removed.', table(['tx', 'state'], [['T1', 'committed'], ['T2', 'rolled back']], { bad: [1] })),
  ]],
]);

export const HaExplorer = makeExplorer('Availability Explorer', [
  ['Commit mode', 'Safety costs waiting time.', [
    o('Synchronous', 'ok', 'The app waits for both copies. No loss.', { lines: ['app -> primary', 'primary -> replica (wait)', 'commit OK'] }),
    o('Asynchronous', 'warn', 'Commit returns at once. The last changes may be lost.', { lines: ['app -> primary', 'commit OK', 'replica catches up later'] }),
  ]],
  ['Failure', 'Match the protection to the failure.', [
    o('Server dies', 'ok', 'The secondary takes over and the listener follows.', table(['node', 'role'], [['A', 'down'], ['B', 'primary']], { bad: [0], good: [1] })),
    o('Bad DELETE', 'bad', 'Both copies lose the rows. Use a backup.', table(['node', 'rows'], [['A', 'deleted'], ['B', 'deleted']], { bad: [0, 1] })),
    o('Region lost', 'warn', 'Only a far copy or backup helps.', table(['site', 'state'], [['Region 1', 'down'], ['Region 2', 'async copy']], { bad: [0] })),
  ]],
  ['Nines', 'Each nine costs more.', [
    o('99%', 'bad', 'About 3.7 days down a year.'),
    o('99.9%', 'warn', 'About 8.8 hours a year.'),
    o('99.99%', 'ok', 'About 53 minutes a year.'),
  ]],
]);
