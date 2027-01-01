// Lessons 25 to 31 on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips, Meter } from './kit';

// 25. Security
const USERS = [
  ['Owner', () => true, [], 'Sees every row and column.'],
  ['Pune rider', (r) => r.city === 'Pune', [], 'Row-level security returns only Pune customers.'],
  ['Analyst', () => true, ['phone', 'name'], 'Personal columns are hidden; the analyst still counts by city.'],
  ['Stranger', () => false, ['name', 'phone', 'city', 'cust_id'], 'No login, no permission: nothing comes back.'],
];
export function Secure() {
  const [u, setU] = useState(0);
  const [name, see, hide, msg] = USERS[u];
  return (
    <View>
      <Story t="Same customers table, four people knocking. Who gets what?" />
      <Chips><Chip t="1 Firewall" tone={u < 3 ? 'good' : 'bad'} /><Chip t="2 Login + MFA" tone={u < 3 ? 'good' : 'dim'} /><Chip t="3 GRANT" tone={u < 3 ? 'good' : 'dim'} /><Chip t="4 Row and column rules" tone={u === 1 || u === 2 ? 'hot' : 'dim'} /></Chips>
      <Table name={'what ' + name + ' sees'} color={u === 3 ? '#b91c1c' : '#2563eb'} cols={['cust_id', 'name', 'city', 'phone']} rows={u === 3 ? [] : customers} hide={hide} mark={(r) => (see(r) ? undefined : 'dim')} />
      <Sql t={["GRANT SELECT ON customers TO owner_role;", "CREATE SECURITY POLICY city_filter\nADD FILTER PREDICATE dbo.same_city(city) ON dbo.customers;", 'GRANT SELECT ON customers(cust_id, city) TO analyst;', '-- connection refused'][u]} />
      <Acts rows={[USERS.map(([t], i) => [t, () => setU(i), u === i])]} />
      <Msg tone={u === 3 ? 'bad' : 'ok'} text={msg} />
    </View>
  );
}

// 26. Historical modeling
const PEN = [{ price: 10, from: 'Jan', to: 'Feb' }, { price: 12, from: 'Mar', to: 'Apr' }, { price: 15, from: 'May', to: 'now' }];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
export function History() {
  const [m, setM] = useState(1);
  const [keep, setKeep] = useState(true);
  const truth = m < 2 ? 0 : m < 4 ? 1 : 2;
  const used = keep ? truth : 2;
  return (
    <View>
      <Story t="The pen price rose twice. Asha bought 100 pens: what did she pay in that month?" />
      <Chips>{MON.map((x, i) => <Chip key={x} t={x} tone={i === m ? 'hot' : undefined} onPress={() => setM(i)} />)}</Chips>
      <Table name={keep ? 'product_price (history kept)' : 'products (overwritten)'} color={keep ? '#7c3aed' : '#b91c1c'} cols={['price', 'from', 'to']} rows={keep ? PEN : [{ price: 15, from: 'May', to: 'now' }]} mark={(r) => (r.price === PEN[used].price ? (used === truth ? 'good' : 'bad') : 'dim')} />
      <Flow t={'sale dated ' + MON[m]} />
      <Table name="invoice" color="#0f766e" tilt="left" cols={['name', 'month', 'qty', 'amount']} rows={[{ name: 'Asha', month: MON[m], qty: 100, amount: 100 * PEN[used].price }]} mark={() => (used === truth ? 'good' : 'bad')} />
      <Acts rows={[[['SCD type 2', () => setKeep(true), keep], ['Overwrite (type 1)', () => setKeep(false), !keep]]]} />
      <Msg tone={used === truth ? 'ok' : 'bad'} text={used === truth ? 'The version valid on the sale date was used.' : 'History was lost: the report overstates this sale.'} />
    </View>
  );
}

// 27. Warehousing
export function Medal() {
  const [l, setL] = useState(0);
  const raw = [{ order_id: 101, city: 'pune ', amount: 250 }, { order_id: 102, city: 'Mumbai', amount: 500 }, { order_id: 102, city: 'Mumbai', amount: 500 }, { order_id: 103, city: 'PUNE', amount: 20 }];
  const silver = [{ order_id: 101, city: 'Pune', amount: 250 }, { order_id: 102, city: 'Mumbai', amount: 500 }, { order_id: 103, city: 'Pune', amount: 20 }];
  const gold = [{ city: 'Pune', total: 270 }, { city: 'Mumbai', total: 500 }];
  return (
    <View>
      <Story t="The same orders pass through three layers before the owner sees a number." />
      <Table name="bronze: as received" color="#92400e" cols={['order_id', 'city', 'amount']} rows={raw} mark={(r, i) => (l >= 1 && (i === 2 || r.city !== r.city.trim() || r.city === 'PUNE') ? 'hot' : undefined)} />
      <Flow t="trim, fix case, remove duplicates" on={l >= 1} />
      <Table name="silver: cleaned" color="#64748b" tilt="left" cols={['order_id', 'city', 'amount']} rows={l >= 1 ? silver : []} />
      <Flow t="group by city" on={l >= 2} />
      <Table name="gold: for the dashboard" color="#a16207" cols={['city', 'total']} rows={l >= 2 ? gold : []} hot={['total']} />
      <Acts rows={[[['Clean to silver', () => setL(1), l === 1, l > 1], ['Build gold', () => setL(2), l === 2, l < 1], ['Reset', () => setL(0)]]]} />
      <Msg tone="ok" text={['Bronze keeps the raw truth, so you can always rebuild.', 'Silver has one correct row per order.', 'Gold answers a business question directly.'][l]} />
    </View>
  );
}

// 28. Scalability
export function Shards() {
  const [load, setLoad] = useState(5000);
  const [m, setM] = useState('one');
  const names = ['Asha', 'Ravi', 'Meera'];
  const per = m === 'one' ? load : m === 'copy' ? Math.round(load * 0.55) : Math.round(load / 3);
  return (
    <View>
      <Story t="Festival sale: can one server hold ChaiKart? Each can take about 10,000 requests a second." />
      {m === 'shard' ? (
        <Side>{names.map((n, i) => <Half key={n}><Table name={'shard ' + (i + 1)} tilt="flat" cols={['name', 'item']} rows={sales.filter((r) => r.name === n)} /></Half>)}</Side>
      ) : (
        <Side>
          <Half><Table name={m === 'copy' ? 'primary (writes)' : 'one server'} tilt="left" cols={['name', 'item']} rows={sales} /></Half>
          {m === 'copy' ? <Half><Table name="read copy" color="#0f766e" cols={['name', 'item']} rows={sales} /></Half> : null}
        </Side>
      )}
      <Meter t="Busiest server, requests per second" value={per} max={20000} tone={per > 10000 ? 'bad' : per > 7000 ? 'hot' : 'good'} />
      <Acts rows={[[5000, 15000, 30000].map((v) => [v / 1000 + 'k', () => setLoad(v), load === v]), [['One server', () => setM('one'), m === 'one'], ['Add read copy', () => setM('copy'), m === 'copy'], ['Shard by customer', () => setM('shard'), m === 'shard']]]} />
      <Msg tone={per > 10000 ? 'bad' : 'ok'} text={per > 10000 ? 'Overloaded: orders start timing out.' : m === 'shard' ? "Each shard holds some customers' rows. Reports across all of them get harder." : 'Healthy.'} />
    </View>
  );
}

// 29. Database DevOps
const CHANGES = [
  ['Add email column', 4, ['cust_id', 'name', 'email'], 'All gates passed. The new column allows NULL, so the old app still works.'],
  ['Drop name column', 2, ['cust_id', 'name'], 'Tests failed: the invoice report still reads name.'],
  ['Typo in script', 1, ['cust_id', 'name'], 'Build failed on a fresh database. Production never saw it.'],
];
export function Ship() {
  const [c, setC] = useState(0);
  const [n, setN] = useState(0);
  const [title, stop, cols, msg] = CHANGES[c];
  const done = n > Math.min(stop, 3);
  return (
    <View>
      <Story t="Change the customers table safely: every script goes through the pipeline." />
      <Sql t={["ALTER TABLE customers ADD email VARCHAR(100) NULL;", 'ALTER TABLE customers DROP COLUMN name;', 'ALTER TABEL customers ADD email VARCHAR(100);'][c]} />
      <Chips>{['Review', 'Build', 'Test', 'Deploy'].map((g, i) => <Chip key={g} t={g} tone={i < Math.min(n, stop) ? 'good' : i === stop && n > stop ? 'bad' : undefined} />)}</Chips>
      <Table name="production: customers" color={done && stop === 4 ? '#16a34a' : '#2563eb'} cols={done && stop === 4 ? cols : ['cust_id', 'name']} rows={customers} hot={done && stop === 4 ? ['email'] : []} />
      <Acts rows={[CHANGES.map(([t], i) => [t, () => { setC(i); setN(0); }, c === i]), [['Next gate', () => setN(n + 1), false, done]]]} />
      {done ? <Msg tone={stop === 4 ? 'ok' : 'bad'} text={msg} /> : <Msg tone="warn" text={'Change waiting: ' + title} />}
    </View>
  );
}

// 30. Monitoring
export function Watch() {
  const [fixed, setFixed] = useState(false);
  const [look, setLook] = useState(false);
  return (
    <View>
      <Story t="2 a.m. ChaiKart's nightly load has not finished. Ask the server what it is waiting for." />
      <Table name="load progress" color="#334155" tilt="flat" cols={['step', 'rows', 'state']} rows={[{ step: 'copy orders', rows: 3, state: 'done' }, { step: 'update stock', rows: fixed ? 3 : 0, state: fixed ? 'done' : 'waiting' }]} mark={(r) => (r.state === 'done' ? 'good' : 'bad')} />
      {look ? <Table name="sys.dm_exec_requests" color="#7c3aed" cols={['session', 'wait', 'blocked_by']} rows={fixed ? [] : [{ session: 61, wait: 'LCK_M_U', blocked_by: 55 }, { session: 55, wait: 'sleeping', blocked_by: 0 }]} hot={['blocked_by']} mark={(r) => (r.session === 55 ? 'hot' : 'bad')} /> : null}
      <Sql t={fixed ? '-- session 55 rolled back' : look ? 'KILL 55;  -- an open transaction left since 01:10' : 'SELECT session_id, wait_type, blocking_session_id\nFROM sys.dm_exec_requests;'} />
      <Acts rows={[[['Check waits', () => setLook(true), look], ['End session 55', () => setFixed(true), fixed, !look], ['Replay night', () => { setFixed(false); setLook(false); }]]]} />
      <Msg tone={fixed ? 'ok' : 'bad'} text={fixed ? 'Load finished. Next, find why that transaction stayed open.' : look ? 'Session 55 holds the lock and is idle: the head blocker.' : 'The load is stuck. Measure before you change anything.'} />
    </View>
  );
}

// 31. Cloud
const WHERE = ['SQL on VM', 'Managed Instance', 'SQL Database'];
const THINGS = [['orders table', 1, 1, 1], ['place_order proc', 1, 1, 1], ['nightly Agent job', 1, 1, 0], ['cross-DB report', 1, 1, 0], ['you patch the OS', 1, 0, 0]];
export function Cloud() {
  const [w, setW] = useState(0);
  const rows = THINGS.map(([what, ...v]) => ({ what, status: what === 'you patch the OS' ? (v[w] ? 'yes, you do' : 'Azure does') : v[w] ? 'moves' : 'redesign' }));
  return (
    <View>
      <Story t="ChaiKart moves to Azure. Check what survives the move for each destination." />
      <Table name="on the shop's own server" color="#475569" tilt="left" cols={['what']} rows={rows} />
      <Flow t={'migrate to ' + WHERE[w]} />
      <Table name={WHERE[w]} color="#2563eb" cols={['what', 'status']} rows={rows} hot={['status']} mark={(r) => (r.status === 'redesign' ? 'bad' : r.status === 'yes, you do' ? 'hot' : 'good')} />
      <Acts rows={[WHERE.map((t, i) => [t, () => setW(i), w === i])]} />
      <Msg tone={w === 2 ? 'warn' : 'ok'} text={['Everything moves, and you keep all the server work.', 'Nearly everything moves, and the platform does the patching.', 'Least to manage, but Agent jobs and cross-database queries need another design.'][w]} />
    </View>
  );
}
