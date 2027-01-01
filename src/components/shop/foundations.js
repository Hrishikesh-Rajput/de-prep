// Foundations lessons on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, orders, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips, Meter } from './kit';

const total = (rows) => rows.reduce((a, r) => a + r.amount, 0);
const byCity = (rows) => [...new Set(rows.map((r) => r.city))].map((city) => ({ city, total: total(rows.filter((r) => r.city === city)) }));

// 1. Who does what
const JOBS = [
  ['Software engineer', 'app writes a sale', ['order_id', 'cust_id', 'status'], orders, 'Builds checkout, which creates the rows.'],
  ['Data engineer', 'pipeline moves and joins', ['name', 'city', 'item', 'amount'], sales, 'Builds the job that turns app rows into clean sales.'],
  ['Data analyst', 'asks what happened', ['city', 'total'], byCity(sales), 'Reports sales by city from the clean data.'],
  ['Data scientist', 'asks what comes next', ['item', 'forecast'], [{ item: 'Pen', forecast: 9 }, { item: 'Bag', forecast: 2 }], 'Predicts tomorrow from history. The numbers are estimates.'],
];
export function Role() {
  const [j, setJ] = useState(1);
  const [, how, cols, rows, msg] = JOBS[j];
  return (
    <View>
      <Story t="One sale, four jobs. Tap a role and see which table they work on." />
      <Chips>{JOBS.map(([n], i) => <Chip key={n} t={n} tone={i === j ? 'good' : undefined} onPress={() => setJ(i)} />)}</Chips>
      <Flow t={how} />
      <Table name={JOBS[j][0] + "'s table"} cols={cols} rows={rows} />
      <Msg tone="ok" text={msg} />
    </View>
  );
}

// 2. Data lifecycle
export function Life() {
  const [n, setN] = useState(1);
  const steps = ['Generate', 'Ingest', 'Store', 'Transform', 'Serve'];
  return (
    <View>
      <Story t="Follow Asha's order 101 from the checkout button to Kabir's screen." />
      <Chips>{steps.map((x, i) => <Chip key={x} t={x} tone={i < n ? 'good' : undefined} />)}</Chips>
      <Table name="app: order 101" color="#b45309" tilt="left" cols={['order_id', 'item', 'qty']} rows={sales.slice(0, 2)} />
      {n >= 2 ? <Flow t="nightly copy" /> : null}
      {n >= 3 ? <Table name="raw.orders (kept as is)" color="#475569" cols={['order_id', 'item', 'qty']} rows={sales.slice(0, 2)} /> : null}
      {n >= 4 ? <Table name="clean.sales" color="#0f766e" tilt="left" cols={['order_id', 'item', 'qty', 'amount']} rows={sales.slice(0, 2)} hot={['amount']} /> : null}
      {n >= 5 ? <Table name="dashboard" color="#7c3aed" cols={['city', 'total']} rows={byCity(sales.slice(0, 2))} hot={['total']} /> : null}
      <Acts rows={[[['Next stage', () => setN(n + 1), false, n >= 5], ['Start again', () => setN(1)]]]} />
    </View>
  );
}

// 3. Data types
export function Types() {
  const [t, setT] = useState(0);
  const [flat, setFlat] = useState(false);
  return (
    <View>
      <Story t="The same purchase arrives in three shapes." />
      <Acts rows={[[['Table', () => setT(0), t === 0], ['JSON', () => setT(1), t === 1], ['Photo', () => setT(2), t === 2]]]} />
      {t === 0 ? <Table name="orders: structured" cols={['order_id', 'cust_id', 'status']} rows={orders} /> : null}
      {t === 1 ? (
        <View>
          <Sql t={'{"order_id": 101, "name": "Asha",\n "items": [{"item":"Pen","qty":5},\n           {"item":"Book","qty":1}]}'} />
          <Acts rows={[[['Flatten it', () => setFlat(!flat), flat]]]} />
          {flat ? <Table name="flattened" color="#0f766e" cols={['order_id', 'name', 'item', 'qty']} rows={sales.slice(0, 2)} /> : null}
        </View>
      ) : null}
      {t === 2 ? <Table name="object storage: unstructured" color="#b45309" tilt="left" cols={['file', 'size']} rows={[{ file: 'pen.jpg', size: '200 KB' }, { file: 'asha_voice.mp3', size: '1 MB' }]} note="no fields inside" /> : null}
      <Msg tone="ok" text={['Fixed columns: easy to query with SQL.', 'Semi-structured: it has keys, and the item list can be any length.', 'Unstructured: you can store it, but there are no columns to filter.'][t]} />
    </View>
  );
}

// 4. File formats
export function Formats() {
  const [col, setCol] = useState(false);
  const [run, setRun] = useState(false);
  const rows = sales.map((r) => ({ name: r.name, item: r.item, amount: r.amount }));
  return (
    <View>
      <Story t="The report needs only the amount column. How much of the file must be read?" />
      <Table name={col ? 'sales.parquet (by column)' : 'sales.csv (by row)'} color={col ? '#0f766e' : '#b45309'} cols={['name', 'item', 'amount']} rows={rows} hot={run ? (col ? ['amount'] : ['name', 'item', 'amount']) : []} />
      <Sql t="SELECT SUM(amount) FROM sales;" />
      <Meter t="Values read" value={run ? (col ? rows.length : rows.length * 3) : 0} max={rows.length * 3} tone={col ? 'good' : 'bad'} />
      <Acts rows={[[['CSV', () => { setCol(false); setRun(false); }, !col], ['Parquet', () => { setCol(true); setRun(false); }, col]], [['Run the query', () => setRun(true)]]]} />
      {run ? <Msg tone={col ? 'ok' : 'warn'} text={'Total ' + total(sales) + '. ' + (col ? 'Only the amount column was read.' : 'Every value of every row was read.')} /> : null}
    </View>
  );
}

// 5. OLTP and OLAP
export function Workloads() {
  const [m, setM] = useState(null);
  const extra = { order_id: 104, cust_id: 3, status: 'paid' };
  return (
    <View>
      <Story t="The same shop does two very different kinds of work." />
      <Table name="OLTP: app database" cols={['order_id', 'cust_id', 'status']} rows={m === 'buy' ? [...orders, extra] : orders} mark={(r) => (m === 'buy' ? (r.order_id === 104 ? 'new' : 'dim') : m === 'report' ? 'hot' : undefined)} />
      {m === 'report' ? <Table name="OLAP: warehouse answer" color="#7c3aed" tilt="left" cols={['city', 'total']} rows={byCity(sales)} hot={['total']} /> : null}
      <Sql t={m === 'report' ? 'SELECT city, SUM(amount) FROM fact_sales GROUP BY city;' : "INSERT INTO orders VALUES (104, 3, 'paid');"} />
      <Acts rows={[[['Meera checks out', () => setM('buy'), m === 'buy'], ['Kabir runs a report', () => setM('report'), m === 'report']]]} />
      {m ? <Msg tone="ok" text={m === 'buy' ? 'OLTP: one tiny write, done in milliseconds.' : 'OLAP: every row is read and summed. It runs on a copy, so checkout stays fast.'} /> : null}
    </View>
  );
}

// 6. Storage systems
const HOMES = [
  ['A new order', 'Database'],
  ['Product photos', 'Data lake'],
  ['Clean sales history', 'Warehouse'],
];
export function Homes() {
  const [pick, setPick] = useState(0);
  const [put, setPut] = useState([]);
  const [warn, setWarn] = useState('');
  const drop = (home) => {
    const [thing, right] = HOMES[pick];
    if (home !== right) setWarn(thing + ' is better kept in the ' + right.toLowerCase() + '.');
    else { setWarn(''); if (!put.includes(thing)) setPut([...put, thing]); }
  };
  return (
    <View>
      <Story t="Choose a piece of ChaiKart data, then tap where it should live." />
      <Chips>{HOMES.map(([n], i) => <Chip key={n} t={n} tone={i === pick ? 'hot' : put.includes(n) ? 'good' : undefined} onPress={() => { setPick(i); setWarn(''); }} />)}</Chips>
      {['Database', 'Data lake', 'Warehouse'].map((h, i) => (
        <Table key={h} name={h} color={['#2563eb', '#0891b2', '#7c3aed'][i]} tilt={i === 1 ? 'left' : 'right'} cols={['holds']} rows={HOMES.filter(([n, r]) => r === h && put.includes(n)).map(([n]) => ({ holds: n }))} />
      ))}
      <Acts rows={[['Database', 'Data lake', 'Warehouse'].map((h) => ['Put in ' + h, () => drop(h)])]} />
      {warn ? <Msg tone="bad" text={warn} /> : null}
      {put.length === 3 ? <Msg tone="ok" text="Each kind of data is where it works best. A lakehouse would add table rules on top of the lake." /> : null}
    </View>
  );
}

// 7. Batch and streaming
export function Timing() {
  const [stream, setStream] = useState(false);
  const [n, setN] = useState(0);
  const [ran, setRan] = useState(0);
  const events = orders.map((o, i) => ({ time: ['10:00', '14:30', '22:15'][i], order_id: o.order_id })).slice(0, n);
  const done = stream ? n : ran;
  return (
    <View>
      <Story t="Orders arrive through the day. When does the report learn about them?" />
      <Table name="events arriving" color="#b45309" tilt="left" cols={['time', 'order_id']} rows={events} />
      <Flow t={stream ? 'processed as each arrives' : 'waits for the 01:00 job'} on={stream || ran > 0} />
      <Table name="report" color="#0f766e" cols={['time', 'order_id']} rows={events.slice(0, done)} mark={() => 'good'} />
      <Acts rows={[[['Batch', () => { setStream(false); setN(0); setRan(0); }, !stream], ['Streaming', () => { setStream(true); setN(0); setRan(0); }, stream]], [['New order arrives', () => setN(n + 1), false, n >= 3], ['Run night job', () => setRan(n), false, stream || ran === n]]]} />
      <Msg tone={done < n ? 'warn' : 'ok'} text={done < n ? n - done + ' order(s) not in the report yet.' : 'The report is up to date.'} />
    </View>
  );
}

// 8. ETL and ELT
const RAW = [{ order_id: 101, city: 'pune ' }, { order_id: 102, city: 'Mumbai' }, { order_id: 102, city: 'Mumbai' }, { order_id: 103, city: 'PUNE' }];
const CLEAN = [{ order_id: 101, city: 'Pune' }, { order_id: 102, city: 'Mumbai' }, { order_id: 103, city: 'Pune' }];
export function Etl() {
  const [elt, setElt] = useState(false);
  const [n, setN] = useState(0);
  return (
    <View>
      <Story t="The feed is messy. Clean it before loading, or after?" />
      <Table name="source" color="#b45309" cols={['order_id', 'city']} rows={RAW} />
      <Flow t={elt ? 'E then L: load as it is' : 'E then T: clean in the pipeline'} on={n >= 1} />
      <Table name={elt ? 'warehouse: raw.orders' : 'pipeline memory (not kept)'} color={elt ? '#2563eb' : '#475569'} tilt="left" cols={['order_id', 'city']} rows={n >= 1 ? (elt ? RAW : CLEAN) : []} />
      <Flow t={elt ? 'T: SQL inside the warehouse' : 'L: load clean rows'} on={n >= 2} />
      <Table name="warehouse: orders" color="#0f766e" cols={['order_id', 'city']} rows={n >= 2 ? CLEAN : []} mark={() => 'good'} />
      <Acts rows={[[['ETL', () => { setElt(false); setN(0); }, !elt], ['ELT', () => { setElt(true); setN(0); }, elt]], [['Next step', () => setN(n + 1), false, n >= 2]]]} />
      {n >= 2 ? <Msg tone="ok" text={elt ? 'Same result, and the raw rows are still there to reprocess.' : 'Same result. Only clean data ever reached the warehouse.'} /> : null}
    </View>
  );
}

// 9. Ingestion
const FIRST = [{ order_id: 101, status: 'paid' }, { order_id: 102, status: 'new' }, { order_id: 103, status: 'shipped' }];
export function Ingest() {
  const [changed, setChanged] = useState(false);
  const [how, setHow] = useState(null);
  const source = changed ? [{ order_id: 101, status: 'paid' }, { order_id: 103, status: 'shipped' }, { order_id: 104, status: 'new' }] : FIRST;
  const target = !changed || !how ? FIRST : how === 'date' ? [...FIRST, { order_id: 104, status: 'new' }] : source;
  return (
    <View>
      <Story t="Since yesterday order 102 was deleted and 104 was added. Which method notices both?" />
      <Table name="shop database" cols={['order_id', 'status']} rows={source} mark={(r) => (r.order_id === 104 ? 'new' : undefined)} />
      <Flow t={how === 'cdc' ? 'change log: +104, -102' : how === 'date' ? 'modified since yesterday: 104' : how === 'full' ? 'copy every row' : 'choose a method'} on={!!how} />
      <Table name="our copy" color="#0f766e" tilt="left" cols={['order_id', 'status']} rows={target} mark={(r) => (how === 'date' && r.order_id === 102 ? 'bad' : undefined)} />
      <Acts rows={[[['Change the shop', () => { setChanged(true); setHow(null); }, changed], ['Reset', () => { setChanged(false); setHow(null); }]], [['Full load', () => setHow('full'), how === 'full', !changed], ['By modified date', () => setHow('date'), how === 'date', !changed], ['CDC', () => setHow('cdc'), how === 'cdc', !changed]]]} />
      {how ? <Msg tone={how === 'date' ? 'bad' : 'ok'} text={how === 'date' ? 'Order 102 is still in the copy: a date filter cannot see a deleted row.' : how === 'full' ? 'Correct, but it copied every row to find two changes.' : 'Correct, and only the two changes moved.'} /> : null}
    </View>
  );
}

// 10. Distributed systems
export function Cluster() {
  const [down, setDown] = useState(false);
  const [copy, setCopy] = useState(false);
  const nodes = [['node A', ['Asha']], ['node B', ['Ravi', 'Meera']]];
  return (
    <View>
      <Story t="Customers are split across two machines. Break one and see what is left." />
      <Side>
        {nodes.map(([n, names], i) => {
          const dead = down && i === 0;
          const rows = customers.filter((c) => names.includes(c.name) || (copy && !names.includes(c.name)));
          return (
            <Half key={n}>
              <Table name={dead ? n + ' DOWN' : n} color={dead ? '#7f1d1d' : '#2563eb'} tilt={i ? 'right' : 'left'} cols={['name', 'copy']} rows={rows.map((c) => ({ name: c.name, copy: names.includes(c.name) ? 'main' : 'replica' }))} mark={() => (dead ? 'dim' : undefined)} />
            </Half>
          );
        })}
      </Side>
      <Acts rows={[[['Partition only', () => setCopy(false), !copy], ['Add replicas', () => setCopy(true), copy]], [['Break node A', () => setDown(true), down], ['Repair', () => setDown(false)]]]} />
      <Msg tone={down && !copy ? 'bad' : 'ok'} text={down ? (copy ? 'Node B has a replica of Asha, so nothing is lost.' : "Asha's row is unavailable: partitioning alone gives no safety.") : copy ? 'Each node holds its own rows and a copy of the other.' : 'Each node holds different rows and shares the work.'} />
    </View>
  );
}

// 11. Linux
const LOG = ['01:00 INFO start', '01:02 INFO copied 3 orders', '01:03 ERROR stock update failed', '01:04 INFO retry', '01:05 ERROR stock update failed'];
const CMDS = [
  ['cat job.log', LOG],
  ['head -n 2 job.log', LOG.slice(0, 2)],
  ['grep ERROR job.log', LOG.filter((l) => l.includes('ERROR'))],
  ['grep -c ERROR job.log', ['2']],
  ['wc -l job.log', ['5 job.log']],
];
export function Shell() {
  const [c, setC] = useState(0);
  return (
    <View>
      <Story t="The 01:00 load failed. Find out why from the server's log file." />
      <Sql t={'$ ' + CMDS[c][0]} />
      <Table name="terminal output" color="#334155" tilt="flat" cols={['line']} rows={CMDS[c][1].map((line) => ({ line }))} mark={(r) => (r.line.includes('ERROR') && !r.line.startsWith('$') ? 'bad' : undefined)} />
      <Acts rows={[CMDS.map(([t], i) => [t.replace(' job.log', ''), () => setC(i), c === i])]} />
    </View>
  );
}

// 12. Orchestration and idempotency
export function Dag() {
  const [n, setN] = useState(0);
  const [fail, setFail] = useState(false);
  const [merge, setMerge] = useState(true);
  const [runs, setRuns] = useState(0);
  const tasks = ['extract', 'check', 'load', 'report'];
  const stop = fail ? 1 : 4;
  const rows = merge ? (runs ? orders : []) : Array.from({ length: runs }, () => orders).flat();
  const step = () => {
    setN(n + 1);
    if (n === 2) setRuns(runs + 1);
  };
  return (
    <View>
      <Story t="Run the nightly pipeline. Then run it again, as a retry would." />
      <Chips>{tasks.map((t, i) => <Chip key={t} t={t} tone={fail && i === 1 && n > 1 ? 'bad' : i < Math.min(n, stop) ? 'good' : undefined} />)}</Chips>
      <Table name="warehouse.orders" note={'loads done: ' + runs} color={rows.length > 3 ? '#b91c1c' : '#0f766e'} cols={['order_id', 'cust_id']} rows={rows.slice(0, 9)} mark={(r, i) => (i >= 3 ? 'bad' : undefined)} />
      <Sql t={merge ? 'MERGE INTO orders USING stage ON order_id ...' : 'INSERT INTO orders SELECT * FROM stage;'} />
      <Acts rows={[[['MERGE load', () => { setMerge(true); setN(0); setRuns(0); }, merge], ['Append load', () => { setMerge(false); setN(0); setRuns(0); }, !merge]], [['Run next task', step, false, n >= 4 || (fail && n >= 2)], ['New run', () => setN(0)], ['Check fails', () => { setFail(!fail); setN(0); }, fail]]]} />
      <Msg tone={rows.length > 3 ? 'bad' : fail && n >= 2 ? 'warn' : 'ok'} text={rows.length > 3 ? 'The rerun duplicated rows. An append is not idempotent.' : fail && n >= 2 ? 'The check failed, so load and report never ran. Alert someone.' : runs > 1 ? 'Run again, same three rows: idempotent.' : 'Tasks run one after another, in order.'} />
    </View>
  );
}
