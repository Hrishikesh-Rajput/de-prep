// Lessons 1 to 8 on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, orders, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips } from './kit';

const C2 = ['cust_id', 'name', 'city'];
const O = ['order_id', 'cust_id', 'day', 'status'];

// 1. Keys
export function Keys() {
  const [m, setM] = useState(null);
  const extra = m === 'ok' ? [{ order_id: 104, cust_id: 3, day: 'Wed', status: 'new' }] : m === 'dup' ? [{ order_id: 101, cust_id: 3, day: 'Wed', status: 'new' }] : m === 'fk' ? [{ order_id: 104, cust_id: 9, day: 'Wed', status: 'new' }] : [];
  const bad = m === 'dup' || m === 'fk';
  const link = m ? extra[0].cust_id : null;
  return (
    <View>
      <Story t="Meera wants to order. ChaiKart must know which order is which, and who placed it." />
      <Table name="customers" note="PK: cust_id" cols={C2} rows={customers} hot={['cust_id']} mark={(r) => (r.cust_id === link ? 'good' : undefined)} />
      <Flow t="orders.cust_id points here (foreign key)" color={m === 'fk' ? '#ef4444' : undefined} />
      <Table name="orders" note="PK: order_id" tilt="left" color="#7c3aed" cols={O} rows={[...orders, ...extra]} hot={['order_id', 'cust_id']} mark={(r, i) => (i === 3 ? (bad ? 'bad' : 'new') : m === 'dup' && r.order_id === 101 ? 'hot' : undefined)} />
      {m ? <Sql t={'INSERT INTO orders VALUES (' + Object.values(extra[0]).join(', ') + ');'} /> : null}
      <Acts rows={[[['Order 104 for Meera', () => setM('ok'), m === 'ok'], ['Reuse order 101', () => setM('dup'), m === 'dup'], ['Order for customer 9', () => setM('fk'), m === 'fk']]]} />
      {m ? <Msg tone={bad ? 'bad' : 'ok'} text={m === 'ok' ? 'Accepted: a new order number and a real customer.' : m === 'dup' ? 'PRIMARY KEY violation: order 101 already exists.' : 'FOREIGN KEY violation: there is no customer 9.'} /> : null}
    </View>
  );
}

// 2. Constraints
const NEWBIES = [
  ['Kiran', { cust_id: 4, name: 'Kiran', phone: '97000', age: 25 }, -1],
  ['No name', { cust_id: 4, name: null, phone: '97000', age: 25 }, 0],
  ['Age -5', { cust_id: 4, name: 'Kiran', phone: '97000', age: -5 }, 1],
  ["Asha's phone", { cust_id: 4, name: 'Kiran', phone: '98220', age: 25 }, 2],
];
const RULES = ['name NOT NULL', 'CHECK age > 0', 'UNIQUE phone'];
export function Rules() {
  const [p, setP] = useState(null);
  const row = p === null ? null : NEWBIES[p][1];
  const fail = p === null ? null : NEWBIES[p][2];
  const base = customers.map((c, i) => ({ cust_id: c.cust_id, name: c.name, phone: c.phone, age: [29, 34, 41][i] }));
  return (
    <View>
      <Story t="A new customer signs up. The row has to pass every guard before it may join the table." />
      <Table name="sign-up form" color="#b45309" tilt="left" cols={['cust_id', 'name', 'phone', 'age']} rows={row ? [row] : []} mark={() => (fail < 0 ? 'good' : 'bad')} />
      <Chips>{RULES.map((r, i) => <Chip key={r} t={(p === null ? '○ ' : fail === i ? '✘ ' : fail < 0 || i < fail ? '✔ ' : '○ ') + r} tone={fail === i ? 'bad' : p !== null && (fail < 0 || i < fail) ? 'good' : undefined} />)}</Chips>
      <Flow t={p === null ? 'choose a row' : fail < 0 ? 'passes' : 'blocked'} on={p !== null && fail < 0} />
      <Table name="customers" cols={['cust_id', 'name', 'phone', 'age']} rows={fail === -1 ? [...base, row] : base} mark={(r, i) => (i === 3 ? 'new' : fail === 2 && r.phone === '98220' ? 'hot' : undefined)} />
      <Acts rows={[NEWBIES.map(([t], i) => [t, () => setP(i), p === i])]} />
      {p === null ? null : <Msg tone={fail < 0 ? 'ok' : 'bad'} text={fail < 0 ? 'All guards passed: Kiran is a customer.' : 'Rejected by ' + RULES[fail] + '. The table stays clean.'} />}
    </View>
  );
}

// 3. Normalization
export function Normal() {
  const [n, setN] = useState(0);
  const [moved, setMoved] = useState(false);
  const phone = (name) => (name === 'Asha' && moved ? '90000' : customers.find((c) => c.name === name).phone);
  const wide = sales.map((r) => ({ ...r, phone: n === 0 && moved && r.order_id === 101 && r.item === 'Pen' ? '90000' : n === 0 ? customers.find((c) => c.name === r.name).phone : phone(r.name) }));
  return (
    <View>
      <Story t="ChaiKart first kept everything in one sheet. Now Asha changes her phone number." />
      {n === 0 ? (
        <Table name="everything" note="one big sheet" color="#b91c1c" tilt="flat" cols={['order_id', 'name', 'phone', 'item', 'qty']} rows={wide} hot={['phone']} mark={(r) => (r.name === 'Asha' ? (moved && r.phone !== '90000' ? 'bad' : 'hot') : undefined)} />
      ) : (
        <View>
          <Table name="customers" cols={['cust_id', 'name', 'phone']} rows={customers.map((c) => ({ ...c, phone: phone(c.name) }))} hot={['phone']} mark={(r) => (r.name === 'Asha' && moved ? 'good' : undefined)} />
          <Side>
            <Half><Table name="orders" color="#7c3aed" tilt="left" cols={['order_id', 'cust_id']} rows={orders} /></Half>
            <Half><Table name="order_items" color="#0f766e" cols={['order_id', 'prod_id', 'qty']} rows={[{ order_id: 101, prod_id: 10, qty: 5 }, { order_id: 101, prod_id: 12, qty: 1 }, { order_id: 102, prod_id: 11, qty: 1 }, { order_id: 103, prod_id: 10, qty: 2 }]} /></Half>
          </Side>
        </View>
      )}
      <Acts rows={[[['One big sheet', () => { setN(0); setMoved(false); }, n === 0], ['Normalize to 3NF', () => { setN(1); setMoved(false); }, n === 1]], [["Change Asha's phone", () => setMoved(true), moved]]]} />
      {moved ? <Msg tone={n ? 'ok' : 'bad'} text={n ? 'One row changed, and every order of Asha sees it.' : 'Someone updated only one of three rows. Asha now has two phone numbers: an update anomaly.'} /> : null}
    </View>
  );
}

// 4. BCNF and denormalization
export function Copies() {
  const [d, setD] = useState(false);
  const cat = [{ cat_id: 1, category: 'Stationery' }, { cat_id: 2, category: 'Travel' }, { cat_id: 3, category: 'Study' }];
  return (
    <View>
      <Story t="The owner asks every morning: which category earned most? Count the hops the report makes." />
      {d ? (
        <Table name="sales_wide" note="copies on purpose" color="#b45309" tilt="flat" cols={['order_id', 'item', 'category', 'amount']} rows={sales.map((r) => ({ ...r, category: r.item === 'Pen' ? 'Stationery' : r.item === 'Bag' ? 'Travel' : 'Study' }))} hot={['category']} />
      ) : (
        <View>
          <Table name="order_items" color="#0f766e" cols={['order_id', 'prod_id', 'qty']} rows={[{ order_id: 101, prod_id: 10, qty: 5 }, { order_id: 101, prod_id: 12, qty: 1 }, { order_id: 102, prod_id: 11, qty: 1 }]} hot={['prod_id']} />
          <Flow t="JOIN 1 on prod_id" />
          <Table name="products" tilt="left" cols={['prod_id', 'item', 'cat_id']} rows={[{ prod_id: 10, item: 'Pen', cat_id: 1 }, { prod_id: 11, item: 'Bag', cat_id: 2 }, { prod_id: 12, item: 'Book', cat_id: 3 }]} hot={['cat_id']} />
          <Flow t="JOIN 2 on cat_id" />
          <Table name="categories" color="#7c3aed" cols={['cat_id', 'category']} rows={cat} hot={['category']} />
        </View>
      )}
      <Sql t={d ? 'SELECT category, SUM(amount) FROM sales_wide\nGROUP BY category;' : 'SELECT c.category, SUM(i.qty * p.price)\nFROM order_items i JOIN products p ON ...\nJOIN categories c ON ...\nGROUP BY c.category;'} />
      <Acts rows={[[['Normalized (BCNF)', () => setD(false), !d], ['Denormalized report table', () => setD(true), d]]]} />
      <Msg tone={d ? 'warn' : 'ok'} text={d ? 'No joins, faster reads. The load job must now keep every copied category right.' : 'Each fact lives once. Safe to update, but the report needs two joins.'} />
    </View>
  );
}

// 5. ER modeling
const PARTS = {
  customers: { cols: C2, rows: customers, needs: [], color: '#2563eb' },
  products: { cols: ['prod_id', 'item'], rows: [{ prod_id: 10, item: 'Pen' }, { prod_id: 11, item: 'Bag' }], needs: [], color: '#0f766e' },
  orders: { cols: ['order_id', 'cust_id'], rows: orders, needs: ['customers'], color: '#7c3aed' },
  order_items: { cols: ['order_id', 'prod_id', 'qty'], rows: [{ order_id: 101, prod_id: 10, qty: 5 }, { order_id: 102, prod_id: 11, qty: 1 }], needs: ['orders', 'products'], color: '#b45309' },
};
export function Relations() {
  const [in_, setIn] = useState([]);
  const [warn, setWarn] = useState('');
  const load = (n) => {
    const miss = PARTS[n].needs.filter((x) => !in_.includes(x));
    if (miss.length) setWarn(n + ' cannot load yet: load ' + miss.join(' and ') + ' first.');
    else { setWarn(''); if (!in_.includes(n)) setIn([...in_, n]); }
  };
  const t = (n) => <Table name={n} color={PARTS[n].color} tilt="flat" cols={PARTS[n].cols} rows={in_.includes(n) ? PARTS[n].rows : []} />;
  return (
    <View>
      <Story t="Load ChaiKart's four tables. The relationships decide the order." />
      <Side><Half>{t('customers')}</Half><Half>{t('products')}</Half></Side>
      <Chips>
        <Chip t="customer 1 ─< many orders" tone={in_.includes('orders') ? 'good' : undefined} />
        <Chip t="orders >─< products" tone={in_.includes('order_items') ? 'good' : undefined} />
      </Chips>
      <Side><Half>{t('orders')}</Half><Half>{t('order_items')}</Half></Side>
      <Acts rows={[Object.keys(PARTS).map((n) => ['Load ' + n, () => load(n), in_.includes(n)]), [['Empty all', () => { setIn([]); setWarn(''); }]]]} />
      {warn ? <Msg tone="bad" text={warn} /> : null}
      {in_.length === 4 ? <Msg tone="ok" text="Parents first, then children. order_items is the junction table of the many-to-many link." /> : null}
    </View>
  );
}

// 6. Views
const WHO = [
  ['Owner: table', [], () => true, 'SELECT * FROM customers;'],
  ['Marketing view', ['phone'], () => true, 'CREATE VIEW v_marketing AS\nSELECT cust_id, name, city FROM customers;'],
  ['Pune rider view', [], (r) => r.city === 'Pune', "CREATE VIEW v_pune AS\nSELECT * FROM customers WHERE city = 'Pune';"],
];
export function Views() {
  const [w, setW] = useState(0);
  const [, hide, see, sql] = WHO[w];
  return (
    <View>
      <Story t="One customers table, three people. A view is a saved query that decides what each of them sees." />
      <Table name="customers" note="the real data" cols={['cust_id', 'name', 'city', 'phone']} rows={customers} mark={(r) => (see(r) ? undefined : 'dim')} hot={hide} />
      <Flow t="looking through" />
      <Table name={w ? WHO[w][0] : 'same as the table'} color="#0891b2" tilt="left" cols={['cust_id', 'name', 'city', 'phone'].filter((c) => !hide.includes(c))} rows={customers.filter(see)} />
      <Sql t={sql} />
      <Acts rows={[WHO.map(([t], i) => [t, () => setW(i), w === i])]} />
      <Msg tone="ok" text="A view stores the query, not the rows. Change the table and every view shows the new data." />
    </View>
  );
}

// 7. Temp objects and CTEs
const HOLD = [['#today (temp table)', 2], ['@vip (table variable)', 1], ['cte_big (CTE)', 0]];
export function Temps() {
  const [e, setE] = useState(0);
  const data = [sales.filter((r) => r.day === 'Mon'), sales.filter((r) => r.name === 'Asha'), sales.filter((r) => r.amount > 100)];
  return (
    <View>
      <Story t="While building the daily report you park rows in three places. Move time forward." />
      <Table name="sales" note="permanent" cols={['order_id', 'name', 'amount']} rows={sales.slice(0, 3)} />
      {HOLD.map(([n, life], i) => (
        <Table key={n} name={n} note={life >= e ? 'alive' : 'dropped'} color={life >= e ? ['#0891b2', '#7c3aed', '#b45309'][i] : '#334155'} tilt={i % 2 ? 'left' : 'right'} cols={['order_id', 'name', 'amount']} rows={life >= e ? data[i].slice(0, 2) : []} />
      ))}
      <Acts rows={[[['Same statement', () => setE(0), e === 0], ['Next statement', () => setE(1), e === 1], ['Next batch', () => setE(2), e === 2], ['New session', () => setE(3), e === 3]]]} />
      <Msg tone="ok" text={['All three exist, and so does the permanent table.', 'The CTE is gone: it lives for one statement.', 'The table variable is gone: it lives for one batch.', 'The temp table is gone too. Only sales is still there.'][e]} />
    </View>
  );
}

// 8. Stored procedures
export function Proc() {
  const [run, setRun] = useState(null);
  const stock = run === 'ok' ? 7 : 8;
  const newRow = run === 'ok' ? [{ order_id: 104, cust_id: 3, status: 'paid' }] : [];
  return (
    <View>
      <Story t="Meera buys one bag. The procedure must add the order AND reduce stock, or do neither." />
      <Sql t={'EXEC place_order @cust = 3, @prod = 11, @qty = ' + (run === 'bad' ? '20' : '1') + ';'} />
      <Flow t="BEGIN TRAN ... COMMIT" />
      <Side>
        <Half><Table name="orders" color="#7c3aed" tilt="left" cols={['order_id', 'cust_id', 'status']} rows={[...orders, ...newRow]} mark={(r) => (r.order_id === 104 ? 'new' : undefined)} /></Half>
        <Half><Table name="stock" color="#0f766e" cols={['item', 'qty']} rows={[{ item: 'Pen', qty: 40 }, { item: 'Bag', qty: stock }, { item: 'Book', qty: 12 }]} mark={(r) => (r.item === 'Bag' && run ? (run === 'ok' ? 'good' : 'bad') : undefined)} /></Half>
      </Side>
      <Acts rows={[[['Buy 1 bag', () => setRun('ok'), run === 'ok'], ['Buy 20 bags', () => setRun('bad'), run === 'bad'], ['Reset', () => setRun(null)]]]} />
      {run ? <Msg tone={run === 'ok' ? 'ok' : 'bad'} text={run === 'ok' ? 'Both changes committed together.' : 'Only 8 bags. THROW stops the procedure, the CATCH block rolls back: no order, stock unchanged.'} /> : null}
    </View>
  );
}
