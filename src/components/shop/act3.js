// Lessons 17 to 24 on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, orders, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips, Meter } from './kit';

const OS = ['order_id', 'status', 'changed'];

// 17. Incremental load
export function Load() {
  const [src, setSrc] = useState([{ order_id: 101, status: 'paid', changed: 1 }, { order_id: 102, status: 'new', changed: 2 }]);
  const [wh, setWh] = useState(src);
  const mark = Math.max(...wh.map((r) => r.changed));
  const pending = src.filter((r) => r.changed > mark);
  const next = Math.max(...src.map((r) => r.changed)) + 1;
  const load = () => setWh([...wh.filter((r) => !pending.some((p) => p.order_id === r.order_id)), ...pending].sort((a, b) => a.order_id - b.order_id));
  return (
    <View>
      <Story t="Every night the warehouse copies only what changed in the shop since the last run." />
      <Table name="shop.orders" cols={OS} rows={src} hot={['changed']} mark={(r) => (r.changed > mark ? 'new' : 'dim')} />
      <Flow t={'WHERE changed > ' + mark + '  →  ' + pending.length + ' row(s)'} on={pending.length > 0} />
      <Table name="warehouse.orders" color="#0f766e" tilt="left" cols={OS} rows={wh} />
      <Acts rows={[[['New order', () => setSrc([...src, { order_id: 101 + src.length, status: 'new', changed: next }]), false, src.length >= 5], ['Ravi pays 102', () => setSrc(src.map((r) => (r.order_id === 102 ? { ...r, status: 'paid', changed: next } : r)))]], [['Run MERGE', load, false, !pending.length]]]} />
      <Msg tone={pending.length ? 'warn' : 'ok'} text={pending.length ? 'Changed rows are waiting above the watermark.' : 'In step. MERGE updates matching order ids and inserts new ones, so a rerun adds nothing.'} />
    </View>
  );
}

// 18. Partitioning
export function Parts() {
  const [q, setQ] = useState(null);
  const [old, setOld] = useState(false);
  const day = (d) => <Table name={'partition ' + d} tilt="flat" color={q === d || q === 'all' ? '#16a34a' : '#475569'} note={old && d === 'Mon' ? 'switched out' : q === d || q === 'all' ? 'read' : 'skipped'} cols={['order_id', 'name', 'amount']} rows={old && d === 'Mon' ? [] : sales.filter((r) => r.day === d)} />;
  return (
    <View>
      <Story t="ChaiKart splits the sales table by day. It looks like one table, but is stored in pieces." />
      {day('Mon')}
      {day('Tue')}
      {old ? <Table name="sales_archive" color="#b45309" tilt="left" cols={['order_id', 'name', 'amount']} rows={sales.filter((r) => r.day === 'Mon')} /> : null}
      <Sql t={q === 'all' ? 'SELECT SUM(amount) FROM sales;' : q ? "SELECT SUM(amount) FROM sales WHERE day = '" + q + "';" : 'ALTER TABLE sales SWITCH PARTITION 1 TO sales_archive;'} />
      <Acts rows={[[["Only Tue", () => setQ('Tue'), q === 'Tue'], ['All days', () => setQ('all'), q === 'all']], [['Archive Monday', () => { setOld(true); setQ(null); }, old], ['Bring back', () => setOld(false)]]]} />
      <Msg tone={q === 'all' ? 'warn' : 'ok'} text={q === 'Tue' ? 'Partition elimination: Monday was never read.' : q === 'all' ? 'No filter on the partition column, so all pieces are read.' : old ? 'Monday moved as a metadata change, not row by row.' : 'Pick a query or archive a day.'} />
    </View>
  );
}

// 19. Data quality
const FEED = [
  { order_id: 104, cust_id: 3, amount: 500 },
  { order_id: 104, cust_id: 3, amount: 500 },
  { order_id: 105, cust_id: null, amount: 20 },
  { order_id: 106, cust_id: 2, amount: -999 },
  { order_id: 107, cust_id: 1, amount: 200 },
];
const why = (r, i) => (FEED.findIndex((x) => x.order_id === r.order_id) < i ? 'duplicate' : r.cust_id === null ? 'no customer' : r.amount <= 0 ? 'bad amount' : null);
export function Quality() {
  const [on, setOn] = useState(false);
  const good = FEED.filter((r, i) => !why(r, i));
  const bad = FEED.map((r, i) => ({ ...r, reason: why(r, i) })).filter((r) => r.reason);
  return (
    <View>
      <Story t="Tonight's feed from the delivery app looks odd. Test it before it reaches the warehouse." />
      <Table name="stage.orders" color="#b45309" cols={['order_id', 'cust_id', 'amount']} rows={FEED} mark={(r, i) => (on ? (why(r, i) ? 'bad' : 'good') : undefined)} />
      <Flow t="quality gate" on={on} />
      <Table name="warehouse.orders" color="#0f766e" tilt="left" cols={['order_id', 'cust_id', 'amount']} rows={on ? good : []} />
      <Table name="quarantine" color="#b91c1c" cols={['order_id', 'amount', 'reason']} rows={on ? bad : []} hot={['reason']} />
      <Acts rows={[[['Run checks', () => setOn(true), on], ['Reset', () => setOn(false)]]]} />
      {on ? <Msg tone="ok" text={'Reconciled: ' + FEED.length + ' in = ' + good.length + ' loaded + ' + bad.length + ' quarantined.'} /> : null}
    </View>
  );
}

// 20. Advanced SQL
const VERS = [{ order_id: 104, status: 'new', at: '09:00' }, { order_id: 104, status: 'paid', at: '09:05' }, { order_id: 105, status: 'new', at: '09:07' }, { order_id: 104, status: 'shipped', at: '11:00' }];
const rn = (r) => VERS.filter((x) => x.order_id === r.order_id && x.at > r.at).length + 1;
export function Json() {
  const [s, setS] = useState(0);
  const rows = VERS.map((r) => ({ ...r, rn: rn(r) }));
  return (
    <View>
      <Story t="The app sends orders as JSON, with every status change. Reports need one clean row per order." />
      <Sql t={'[{"order_id":104,"status":"new","at":"09:00"},\n {"order_id":104,"status":"paid","at":"09:05"},\n {"order_id":105,"status":"new","at":"09:07"},\n {"order_id":104,"status":"shipped","at":"11:00"}]'} />
      <Flow t={['OPENJSON', 'ROW_NUMBER() per order, newest first', 'WHERE rn = 1'][Math.max(0, s - 1)]} on={s > 0} />
      <Table name={s === 3 ? 'latest_orders' : 'shredded rows'} color={s === 3 ? '#0f766e' : '#2563eb'} cols={s >= 2 ? ['order_id', 'status', 'at', 'rn'] : ['order_id', 'status', 'at']} rows={s === 0 ? [] : s === 3 ? rows.filter((r) => r.rn === 1) : rows} hot={['rn']} mark={(r) => (s === 2 ? (r.rn === 1 ? 'good' : 'dim') : undefined)} />
      <Acts rows={[[['1 Shred', () => setS(1), s === 1], ['2 Number', () => setS(2), s === 2], ['3 Keep latest', () => setS(3), s === 3]]]} />
    </View>
  );
}

// 21. Storage internals
export function Pages() {
  const [mem, setMem] = useState([]);
  const [last, setLast] = useState('');
  const pages = [orders, [{ order_id: 104, cust_id: 3, day: 'Tue' }, { order_id: 105, cust_id: 2, day: 'Wed' }, { order_id: 106, cust_id: 1, day: 'Wed' }]];
  const read = (i) => { setLast(mem.includes(i) ? 'memory' : 'disk'); if (!mem.includes(i)) setMem([...mem, i]); };
  return (
    <View>
      <Story t="The orders table is really a set of 8 KB pages. Tap a row on disk to fetch its whole page." />
      <Side>
        {pages.map((p, i) => <Half key={i}><Table name={'disk page ' + (i + 1)} color="#475569" tilt={i ? 'right' : 'left'} cols={['order_id', 'cust_id']} rows={p} onRow={() => read(i)} mark={() => (mem.includes(i) ? 'dim' : undefined)} /></Half>)}
      </Side>
      <Flow t="whole page copied into memory" on={mem.length > 0} />
      {mem.map((i) => <Table key={i} name={'buffer pool: page ' + (i + 1)} color="#0891b2" cols={['order_id', 'cust_id', 'day']} rows={pages[i]} />)}
      <Acts rows={[[['Read order 102', () => read(0)], ['Read order 105', () => read(1)], ['Restart server', () => { setMem([]); setLast(''); }]]]} />
      {last ? <Msg tone={last === 'disk' ? 'warn' : 'ok'} text={last === 'disk' ? 'Physical read: the page came from disk.' : 'Logical read only: the page was already in memory.'} /> : null}
    </View>
  );
}

// 22. Statistics and parameter sniffing
export function Sniff() {
  const [plan, setPlan] = useState(null);
  const [who, setWho] = useState('Meera');
  const big = who === 'BulkCo';
  const right = big ? 'Hash join' : 'Nested loops';
  return (
    <View>
      <Story t="Meera has 3 orders. BulkCo, a wholesaler, has 90,000. Both use the same procedure." />
      <Table name="histogram of cust_id" color="#7c3aed" cols={['customer', 'orders']} rows={[{ customer: 'Asha', orders: 12 }, { customer: 'Meera', orders: 3 }, { customer: 'BulkCo', orders: 90000 }]} mark={(r) => (r.customer === who ? 'hot' : undefined)} />
      <Sql t={"EXEC get_orders @cust = '" + who + "';"} />
      <Flow t={plan ? 'cached plan: ' + plan : 'no cached plan'} on={!!plan} color={plan && plan !== right ? '#ef4444' : '#22c55e'} />
      <Meter t="Logical reads" value={!plan ? 0 : plan === right ? (big ? 2000 : 8) : big ? 270000 : 2000} max={270000} tone={plan && plan !== right ? 'bad' : 'good'} />
      <Acts rows={[[['Meera', () => setWho('Meera'), !big], ['BulkCo', () => setWho('BulkCo'), big]], [['Execute', () => setPlan(plan || right)], ['Recompile', () => setPlan(right)], ['Clear cache', () => setPlan(null)]]]} />
      {plan ? <Msg tone={plan === right ? 'ok' : 'bad'} text={plan === right ? 'This plan suits ' + who + '.' : 'Parameter sniffing: the plan was built for the other customer and reused.'} /> : null}
    </View>
  );
}

// 23. Backup and recovery
export function Restore() {
  const [at, setAt] = useState('now');
  const all = [...orders, { order_id: 104, cust_id: 3, day: 'Tue', status: 'paid' }];
  const rows = { now: all, gone: [], full: orders.slice(0, 2), log: all }[at];
  return (
    <View>
      <Story t="Full backup Monday night. Log backups all Tuesday. At 15:30 someone deletes every order." />
      <Table name="orders" note={{ now: 'Tue 15:00', gone: 'Tue 15:30', full: 'restored to Mon night', log: 'restored to Tue 15:29' }[at]} color={at === 'gone' ? '#b91c1c' : '#2563eb'} cols={['order_id', 'cust_id', 'day', 'status']} rows={rows} mark={() => (at === 'log' ? 'good' : undefined)} />
      <Table name="backups you have" color="#334155" tilt="flat" cols={['type', 'taken', 'use']} rows={[{ type: 'FULL', taken: 'Mon 23:00', use: at === 'full' || at === 'log' ? 'yes' : '-' }, { type: 'LOG', taken: 'Tue 12:00', use: at === 'log' ? 'yes' : '-' }, { type: 'LOG', taken: 'Tue 16:00', use: at === 'log' ? 'stop 15:29' : '-' }]} hot={['use']} />
      <Acts rows={[[['DELETE FROM orders', () => setAt('gone'), at === 'gone']], [['Restore full only', () => setAt('full'), at === 'full'], ['Full + logs to 15:29', () => setAt('log'), at === 'log']]]} />
      <Msg tone={at === 'gone' || at === 'full' ? 'bad' : 'ok'} text={{ now: 'A normal afternoon.', gone: 'All orders are gone. Back up the tail of the log first, then restore.', full: 'Everything after Monday night is missing: orders 103 and 104.', log: 'Point-in-time restore: every order is back, up to a minute before the mistake.' }[at]} />
    </View>
  );
}

// 24. High availability
export function Replica() {
  const [sync, setSync] = useState(true);
  const [n, setN] = useState(0);
  const [down, setDown] = useState(false);
  const extra = [{ order_id: 104, status: 'paid' }, { order_id: 105, status: 'new' }, { order_id: 106, status: 'paid' }];
  const main = [...orders, ...extra.slice(0, n)];
  const copy = sync ? main : [...orders, ...extra.slice(0, Math.max(0, n - 1))];
  return (
    <View>
      <Story t="ChaiKart keeps a second server. Take orders, then let the first one fail." />
      <Chips><Chip t={down ? 'Server 1: DOWN' : 'Server 1: primary ♥'} tone={down ? 'bad' : 'good'} /><Chip t={down ? 'Server 2: primary ♥' : 'Server 2: replica'} tone={down ? 'good' : undefined} /></Chips>
      <Side>
        <Half><Table name="server 1" tilt="left" color={down ? '#7f1d1d' : '#2563eb'} cols={['order_id', 'status']} rows={main} /></Half>
        <Half><Table name="server 2" color="#0f766e" cols={['order_id', 'status']} rows={copy} mark={(r) => (down ? 'good' : undefined)} /></Half>
      </Side>
      <Acts rows={[[['Synchronous', () => setSync(true), sync, down], ['Asynchronous', () => setSync(false), !sync, down]], [['Take an order', () => setN(n + 1), false, down || n >= 3], ['Pull the plug', () => setDown(true), down], ['Repair', () => { setDown(false); setN(0); }]]]} />
      <Msg tone={down ? (copy.length < main.length ? 'bad' : 'ok') : 'warn'} text={down ? (copy.length < main.length ? 'Forced failover: order ' + main[main.length - 1].order_id + ' never reached server 2.' : 'Failover with no lost order. The app reconnects and retries.') : sync ? 'A commit waits until server 2 has the log.' : 'Server 2 trails behind by a little.'} />
    </View>
  );
}
