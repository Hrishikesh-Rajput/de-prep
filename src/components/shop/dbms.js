// DBMS theory lessons on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, products, orders, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips, Meter } from './kit';

const C3 = customers.map((c) => ({ cust_id: c.cust_id, name: c.name, city: c.city }));

// 1. Files vs DBMS
export function Files() {
  const [db, setDb] = useState(false);
  const [moved, setMoved] = useState(false);
  const city = (n, fresh) => (n === 'Asha' && moved && fresh ? 'Delhi' : customers.find((c) => c.name === n).city);
  const file = (name, fresh, color) => <Table name={name} color={color} tilt={fresh ? 'left' : 'right'} cols={['name', 'city']} rows={customers.map((c) => ({ name: c.name, city: city(c.name, fresh) }))} mark={(r) => (moved && r.name === 'Asha' ? (fresh ? 'good' : 'bad') : undefined)} />;
  return (
    <View>
      <Story t="Asha moves to Delhi. Who finds out?" />
      {db ? (
        <View>
          {file('DBMS: customers (one copy)', true, '#2563eb')}
          <Side><Half><Table name="delivery view" color="#0f766e" cols={['name', 'city']} rows={[{ name: 'Asha', city: city('Asha', true) }]} /></Half><Half><Table name="billing view" color="#7c3aed" cols={['name', 'city']} rows={[{ name: 'Asha', city: city('Asha', true) }]} /></Half></Side>
        </View>
      ) : (
        <Side><Half>{file('delivery.csv', true, '#b45309')}</Half><Half>{file('billing.csv', false, '#b45309')}</Half></Side>
      )}
      <Acts rows={[[['Separate files', () => { setDb(false); setMoved(false); }, !db], ['One DBMS', () => { setDb(true); setMoved(false); }, db]], [['Asha moves', () => setMoved(true), moved]]]} />
      {moved ? <Msg tone={db ? 'ok' : 'bad'} text={db ? 'One change, and every program sees Delhi.' : 'Delivery says Delhi, billing says Pune: inconsistent data.'} /> : null}
    </View>
  );
}

// 2. Three-schema architecture
export function Levels() {
  const [ch, setCh] = useState(null);
  const cols = ch === 'column' ? ['cust_id', 'name', 'city', 'email'] : ['cust_id', 'name', 'city'];
  return (
    <View>
      <Story t="Change one level and watch which others notice." />
      <Table name="External: what the rider sees" color="#0f766e" tilt="left" cols={['name', 'city']} rows={C3} mark={() => (ch ? 'good' : undefined)} note={ch ? 'unchanged' : ''} />
      <Flow t="mapping" />
      <Table name="Conceptual: customers" cols={cols} rows={C3.map((c) => ({ ...c, email: null }))} hot={ch === 'column' ? ['email'] : []} note={ch === 'column' ? 'changed' : ''} />
      <Flow t="mapping" />
      <Table name="Internal: storage" color="#475569" cols={['file', 'structure']} rows={ch === 'index' ? [{ file: 'page 1', structure: 'heap' }, { file: 'ix_city', structure: 'B+ tree' }] : [{ file: 'page 1', structure: 'heap' }]} mark={(r) => (r.file === 'ix_city' ? 'new' : undefined)} />
      <Acts rows={[[['Add a column', () => setCh('column'), ch === 'column'], ['Add an index', () => setCh('index'), ch === 'index'], ['Reset', () => setCh(null)]]]} />
      {ch ? <Msg tone="ok" text={ch === 'column' ? 'Logical data independence: the table changed, the rider view did not.' : 'Physical data independence: storage changed, neither the table nor the view did.'} /> : null}
    </View>
  );
}

// 3. Data models: one order, four shapes
export function Models() {
  const [m, setM] = useState(0);
  return (
    <View>
      <Story t="Order 101: Asha, 5 pens and 1 book. Draw the same facts four ways." />
      <Acts rows={[['Tree', 'Network', 'Relational', 'Document'].map((n, i) => [n, () => setM(i), m === i])]} />
      {m === 0 ? <Table name="hierarchy: one parent each" color="#b45309" tilt="flat" cols={['node', 'parent']} rows={[{ node: 'Asha', parent: '-' }, { node: 'order 101', parent: 'Asha' }, { node: 'Pen x5', parent: 'order 101' }, { node: 'Book x1', parent: 'order 101' }]} /> : null}
      {m === 1 ? <Table name="network: pointers" color="#be185d" tilt="flat" cols={['record', 'points to']} rows={[{ record: 'Asha', 'points to': 'order 101' }, { record: 'order 101', 'points to': 'Pen, Book' }, { record: 'Pen', 'points to': 'order 101, 103' }]} hot={['points to']} /> : null}
      {m === 2 ? <Side><Half><Table name="orders" cols={['order_id', 'cust_id']} rows={[{ order_id: 101, cust_id: 1 }]} hot={['cust_id']} /></Half><Half><Table name="items" color="#0f766e" cols={['order_id', 'item', 'qty']} rows={sales.slice(0, 2)} hot={['order_id']} /></Half></Side> : null}
      {m === 3 ? <Sql t={'{ "order_id": 101,\n  "customer": "Asha",\n  "items": [ {"item": "Pen", "qty": 5},\n             {"item": "Book", "qty": 1} ] }'} /> : null}
      <Msg tone="ok" text={['A tree is quick to walk downward, but a pen sold in many orders must be repeated.', 'Links allow many parents, but programs must follow the pointers.', 'Tables join by matching values, so new questions need no new pointers.', 'One read returns the whole order.'][m]} />
    </View>
  );
}

// 4. Relational model vocabulary
export function Relation() {
  const [word, setWord] = useState('Tuple');
  const [extra, setExtra] = useState(false);
  const rows = extra ? [...C3, { cust_id: 4, name: 'Kiran', city: 'Pune' }] : C3;
  const text = { Tuple: 'A tuple is one row, such as Asha.', Attribute: 'An attribute is a column, such as city.', Domain: 'The domain of city is the set of allowed city names.', Degree: 'Degree is the number of columns: 3.', Cardinality: 'Cardinality is the number of rows: ' + rows.length + '.' };
  return (
    <View>
      <Story t="Tap a formal word and see what it points at." />
      <Chips>{Object.keys(text).map((w) => <Chip key={w} t={w} tone={w === word ? 'hot' : undefined} onPress={() => setWord(w)} />)}</Chips>
      <Table name="relation: customers" note={'degree 3, cardinality ' + rows.length} cols={['cust_id', 'name', 'city']} rows={rows} hot={word === 'Attribute' || word === 'Domain' ? ['city'] : word === 'Degree' ? ['cust_id', 'name', 'city'] : []} mark={(r, i) => (word === 'Tuple' && i === 0 ? 'good' : word === 'Cardinality' ? 'new' : undefined)} />
      <Acts rows={[[['Add a customer', () => setExtra(true), false, extra], ['Reset', () => setExtra(false)]]]} />
      <Msg tone="ok" text={text[word]} />
    </View>
  );
}

// 5. Relational algebra
const OPS = [
  ['σ city=Pune', 'σ city = \'Pune\' (customers)', ['cust_id', 'name', 'city'], C3.filter((c) => c.city === 'Pune'), 'Selection keeps rows.'],
  ['π city', 'π city (customers)', ['city'], C3.map((c) => ({ city: c.city })), 'Projection keeps columns, and removes duplicates.'],
  ['⋈', 'customers ⋈ orders', ['name', 'order_id', 'status'], orders.map((o) => ({ name: customers.find((c) => c.cust_id === o.cust_id).name, order_id: o.order_id, status: o.status })), 'Join keeps matching pairs. Meera has no order, so she is not here.'],
  ['−', 'π cust_id (customers) − π cust_id (orders)', ['cust_id'], [{ cust_id: 3 }], 'Difference: customers who never ordered.'],
  ['×', 'π name, item (customers × products)', ['name', 'item'], customers.flatMap((c) => products.map((p) => ({ name: c.name, item: p.item }))), 'Product pairs everything: 3 × 3 = 9 rows.'],
];
export function Algebra() {
  const [op, setOp] = useState(0);
  const [, expr, cols, rows, msg] = OPS[op];
  return (
    <View>
      <Story t="Operators take tables in and give a table out." />
      <Table name="customers" tilt="left" cols={['cust_id', 'name', 'city']} rows={C3} />
      <Flow t={expr} />
      <Table name={'result: ' + rows.length + ' row(s)'} color="#7c3aed" cols={cols} rows={rows} />
      <Acts rows={[OPS.map(([t], i) => [t, () => setOp(i), op === i])]} />
      <Msg tone="ok" text={msg} />
    </View>
  );
}

// 6. DDL, DML, DCL, TCL
export function Languages() {
  const [n, setN] = useState(0);
  const sql = ['-- press Next', 'CREATE TABLE coupons (code VARCHAR(10), off INT);', "INSERT INTO coupons VALUES ('CHAI10', 10);", 'GRANT SELECT ON coupons TO clerk;', 'BEGIN TRAN; DELETE FROM coupons;', 'ROLLBACK;'][n];
  const rows = n === 2 || n === 3 || n === 5 ? [{ code: 'CHAI10', off: 10 }] : [];
  return (
    <View>
      <Story t="Five commands, four language groups. Watch the coupons table." />
      <Chips>{['DDL', 'DML', 'DCL', 'TCL'].map((g, i) => <Chip key={g} t={g} tone={[[1], [2, 4], [3], [5]][i].includes(n) ? 'good' : undefined} />)}</Chips>
      <Sql t={sql} />
      {n >= 1 ? <Table name="coupons" note={n >= 3 ? 'clerk may read' : ''} cols={['code', 'off']} rows={rows} mark={() => (n === 5 ? 'good' : 'new')} /> : <Table name="(no table yet)" color="#475569" cols={['-']} rows={[]} />}
      <Acts rows={[[['Next command', () => setN(n + 1), false, n >= 5], ['Start again', () => setN(0)]]]} />
    </View>
  );
}

// 7. Closure of attributes
const FDS = [[['order_id'], 'cust_id'], [['cust_id'], 'city'], [['order_id', 'prod_id'], 'qty']];
const ATTR = ['order_id', 'prod_id', 'cust_id', 'city', 'qty'];
export function Closure() {
  const [start, setStart] = useState(['order_id']);
  const [have, setHave] = useState(['order_id']);
  const pick = (s) => { setStart(s); setHave(s); };
  const next = FDS.find(([from, to]) => from.every((a) => have.includes(a)) && !have.includes(to));
  return (
    <View>
      <Story t="Start with some columns and apply the rules until nothing new appears." />
      <Table name="rules" color="#7c3aed" tilt="flat" cols={['if you know', 'you know']} rows={FDS.map(([f, t]) => ({ 'if you know': f.join(' + '), 'you know': t }))} mark={(r, i) => (have.includes(FDS[i][1]) && !start.includes(FDS[i][1]) ? 'good' : undefined)} />
      <Chips>{ATTR.map((a) => <Chip key={a} t={(have.includes(a) ? '✔ ' : '') + a} tone={have.includes(a) ? 'good' : 'dim'} />)}</Chips>
      <Acts rows={[[['order_id', () => pick(['order_id']), start.length === 1 && start[0] === 'order_id'], ['order_id + prod_id', () => pick(['order_id', 'prod_id']), start.length === 2], ['city', () => pick(['city']), start[0] === 'city']], [['Apply a rule', () => setHave([...have, next[1]]), false, !next]]]} />
      {next ? null : <Msg tone={have.length === 5 ? 'ok' : 'warn'} text={'Closure = {' + have.join(', ') + '}. ' + (have.length === 5 ? 'Everything is reached: this is a key.' : 'Not everything, so this is not a key.')} />}
    </View>
  );
}

// 8. Fourth normal form
export function FourNf() {
  const [split, setSplit] = useState(false);
  const [more, setMore] = useState(false);
  const phones = more ? ['98220', '90000', '77000'] : ['98220', '90000'];
  const likes = ['Pen', 'Book'];
  return (
    <View>
      <Story t="Asha has phones and favourite items. The two lists have nothing to do with each other." />
      {split ? (
        <Side>
          <Half><Table name="phones" tilt="left" cols={['name', 'phone']} rows={phones.map((p) => ({ name: 'Asha', phone: p }))} /></Half>
          <Half><Table name="likes" color="#0f766e" cols={['name', 'item']} rows={likes.map((i) => ({ name: 'Asha', item: i }))} /></Half>
        </Side>
      ) : (
        <Table name="asha_everything" color="#b91c1c" cols={['name', 'phone', 'item']} rows={phones.flatMap((p) => likes.map((i) => ({ name: 'Asha', phone: p, item: i })))} mark={(r) => (r.phone === '77000' ? 'new' : undefined)} />
      )}
      <Acts rows={[[['One table', () => setSplit(false), !split], ['4NF: split', () => setSplit(true), split]], [['Asha gets a phone', () => setMore(true), more], ['Reset', () => setMore(false)]]]} />
      <Msg tone={split ? 'ok' : 'warn'} text={split ? 'Each fact once: ' + (phones.length + likes.length) + ' rows.' : phones.length + ' phones × ' + likes.length + ' items = ' + phones.length * likes.length + ' rows.'} />
    </View>
  );
}

// 9. Schedules and serializability
const PLANS = {
  serial: [['read 40', ''], ['write 39', ''], ['', 'read 39'], ['', 'write 38']],
  mixed: [['read 40', ''], ['', 'read 40'], ['write 39', ''], ['', 'write 39']],
};
export function Schedules() {
  const [k, setK] = useState('mixed');
  const [n, setN] = useState(0);
  const done = PLANS[k].slice(0, n);
  const writes = done.flat().filter((x) => x.startsWith('write'));
  const stock = writes.length ? Number(writes[writes.length - 1].split(' ')[1]) : 40;
  return (
    <View>
      <Story t="Two checkouts each sell one pen. Stock starts at 40, so it should end at 38." />
      <Table name="schedule" color="#334155" tilt="flat" cols={['T1 (Asha)', 'T2 (Ravi)']} rows={done.map(([a, b]) => ({ 'T1 (Asha)': a, 'T2 (Ravi)': b }))} />
      <Table name="stock" cols={['item', 'qty']} rows={[{ item: 'Pen', qty: stock }]} mark={() => (n === 4 ? (stock === 38 ? 'good' : 'bad') : undefined)} />
      <Chips><Chip t="T1 → T2" tone={n >= 3 ? 'good' : 'dim'} />{k === 'mixed' ? <Chip t="T2 → T1" tone={n >= 3 ? 'bad' : 'dim'} /> : null}</Chips>
      <Acts rows={[[['Serial', () => { setK('serial'); setN(0); }, k === 'serial'], ['Interleaved', () => { setK('mixed'); setN(0); }, k === 'mixed']], [['Next step', () => setN(n + 1), false, n >= 4]]]} />
      {n === 4 ? <Msg tone={stock === 38 ? 'ok' : 'bad'} text={stock === 38 ? 'Arrows go one way only: serializable, and the count is right.' : 'The arrows form a cycle: not serializable. One sale was lost.'} /> : null}
    </View>
  );
}

// 10. Two-phase locking
const STEPS = {
  strict: [['T1', 'lock pen', 'T1'], ['T2', 'wants pen: waits', 'T1'], ['T1', 'update', 'T1'], ['T1', 'commit, release', '-'], ['T2', 'lock pen', 'T2']],
  early: [['T1', 'lock pen', 'T1'], ['T1', 'update', 'T1'], ['T1', 'release early', '-'], ['T2', 'reads uncommitted value', 'T2'], ['T1', 'rolls back', 'T2']],
};
export function Protocols() {
  const [k, setK] = useState('strict');
  const [n, setN] = useState(1);
  const shown = STEPS[k].slice(0, n);
  const holder = shown[shown.length - 1][2];
  return (
    <View>
      <Story t="When should a checkout give its lock back?" />
      <Table name="pen stock row" note={holder === '-' ? 'unlocked' : 'locked by ' + holder} color={holder === '-' ? '#0f766e' : '#b45309'} cols={['item', 'lock']} rows={[{ item: 'Pen', lock: holder }]} />
      <Flow t="what happens" />
      <Table name="timeline" color="#334155" tilt="flat" cols={['who', 'action']} rows={shown.map(([who, action]) => ({ who, action }))} mark={(r) => (r.action.includes('uncommitted') || r.action.includes('rolls') ? 'bad' : r.action.includes('waits') ? 'hot' : undefined)} />
      <Acts rows={[[['Strict 2PL', () => { setK('strict'); setN(1); }, k === 'strict'], ['Release early', () => { setK('early'); setN(1); }, k === 'early']], [['Next step', () => setN(n + 1), false, n >= 5]]]} />
      {n === 5 ? <Msg tone={k === 'strict' ? 'ok' : 'bad'} text={k === 'strict' ? 'T2 waited, then saw only committed data.' : 'T2 used a value that never existed, so it must be rolled back too.'} /> : null}
    </View>
  );
}

// 11. Log-based recovery
const LOGROWS = [['T1', 'insert order 104'], ['T2', 'stock 40 → 39'], ['T1', 'COMMIT'], ['--', 'CRASH']];
export function Recovery() {
  const [n, setN] = useState(0);
  return (
    <View>
      <Story t="The power fails in the middle of the afternoon. Read the log and repair the data." />
      <Table name="transaction log" color="#334155" tilt="flat" cols={['tx', 'record']} rows={LOGROWS.map(([tx, record]) => ({ tx, record }))} mark={(r) => (n >= 1 && r.tx === 'T1' ? 'good' : n >= 2 && r.tx === 'T2' ? 'bad' : r.tx === '--' ? 'hot' : undefined)} />
      <Side>
        <Half><Table name="orders" tilt="left" cols={['order_id']} rows={n >= 1 ? [{ order_id: 103 }, { order_id: 104 }] : [{ order_id: 103 }]} mark={(r) => (r.order_id === 104 ? 'new' : undefined)} /></Half>
        <Half><Table name="stock" color="#0f766e" cols={['item', 'qty']} rows={[{ item: 'Pen', qty: n >= 2 ? 40 : 39 }]} mark={() => (n >= 2 ? 'good' : 'bad')} /></Half>
      </Side>
      <Acts rows={[[['Redo committed', () => setN(1), n === 1, n !== 0], ['Undo uncommitted', () => setN(2), n === 2, n !== 1], ['Crash again', () => setN(0)]]]} />
      <Msg tone={n === 2 ? 'ok' : 'warn'} text={['After the crash: order 104 is not yet on disk, but the half-done stock change is.', 'T1 committed, so its order is redone.', 'T2 never committed, so the stock goes back to 40. The database is consistent.'][n]} />
    </View>
  );
}

// 12. File organization
const IDS = [104, 101, 106, 103, 105, 102];
export function Organize() {
  const [how, setHow] = useState('heap');
  const [q, setQ] = useState(null);
  const rows = (how === 'tree' ? [...IDS].sort() : how === 'hash' ? [...IDS].sort((a, b) => (a % 3) - (b % 3)) : IDS).map((id) => ({ order_id: id, bucket: id % 3 }));
  const want = (id) => (q === 'one' ? id === 105 : id >= 103 && id <= 105);
  const read = (id) => (how === 'heap' || (how === 'hash' && q === 'range') ? true : how === 'hash' ? id % 3 === 105 % 3 : want(id));
  return (
    <View>
      <Story t="Six orders, three ways to arrange them. Ask for one order, then for a range." />
      <Table name={{ heap: 'heap: arrival order', hash: 'hash: order_id mod 3', tree: 'B+ tree leaves: sorted' }[how]} cols={how === 'hash' ? ['order_id', 'bucket'] : ['order_id']} rows={rows} mark={(r) => (!q ? undefined : want(r.order_id) ? 'good' : read(r.order_id) ? 'hot' : 'dim')} />
      <Meter t="Rows touched" value={q ? rows.filter((r) => read(r.order_id)).length : 0} max={6} tone={q && rows.filter((r) => read(r.order_id)).length > 3 ? 'bad' : 'good'} />
      <Acts rows={[[['Heap', () => { setHow('heap'); setQ(null); }, how === 'heap'], ['Hash', () => { setHow('hash'); setQ(null); }, how === 'hash'], ['B+ tree', () => { setHow('tree'); setQ(null); }, how === 'tree']], [['Find 105', () => setQ('one'), q === 'one'], ['103 to 105', () => setQ('range'), q === 'range']]]} />
      {q ? <Msg tone={read(101) && !want(101) && how === 'heap' ? 'warn' : how === 'hash' && q === 'range' ? 'bad' : 'ok'} text={how === 'heap' ? 'No order to follow, so every row is checked.' : how === 'hash' ? (q === 'one' ? 'The hash points straight to one bucket.' : 'Hashing scatters neighbours, so a range must read everything.') : 'Descend to the first match, then follow the sorted leaves.'} /> : null}
    </View>
  );
}
