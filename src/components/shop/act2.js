// Lessons 9 to 16 on the ChaiKart tables.
import { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, orders, products, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Chip, Chips, Meter } from './kit';

// Counts up from 0 to "end" once started.
function useSteps(end, ms) {
  const [n, setN] = useState(null);
  useEffect(() => {
    if (n === null || n >= end) return undefined;
    const id = setTimeout(() => setN(n + 1), ms);
    return () => clearTimeout(id);
  }, [n, end, ms]);
  return [n, () => setN(0), () => setN(null)];
}

// 9. Functions
export function Funcs() {
  const [m, setM] = useState(null);
  return (
    <View>
      <Story t="The invoice needs each price with 18% tax. Write the rule once as a function and use it everywhere." />
      <Table name="products" cols={['item', 'price']} rows={products} hot={['price']} />
      <Flow t={m === 'inline' ? 'dbo.with_tax_inline(price), expanded into the query' : 'dbo.with_tax(price), called row by row'} on={!!m} />
      <Table name="result" color="#0f766e" tilt="left" cols={['item', 'price', 'with_tax']} rows={m ? products.map((p) => ({ ...p, with_tax: (p.price * 1.18).toFixed(2) })) : []} hot={['with_tax']} />
      <Sql t={m === 'inline' ? 'CREATE FUNCTION dbo.with_tax_inline(@p MONEY)\nRETURNS TABLE AS RETURN (SELECT @p * 1.18 AS v);' : 'CREATE FUNCTION dbo.with_tax(@p MONEY)\nRETURNS MONEY AS BEGIN RETURN @p * 1.18 END;'} />
      <Acts rows={[[['Run scalar function', () => setM('scalar'), m === 'scalar'], ['Run inline table function', () => setM('inline'), m === 'inline']]]} />
      {m ? <Msg tone={m === 'inline' ? 'ok' : 'warn'} text={m === 'inline' ? 'The optimizer folds an inline table function into the query and plans it as a whole.' : 'Same answer. On millions of rows a scalar function can run once per row, unless SQL Server is able to inline it.'} /> : null}
    </View>
  );
}

// 10. Triggers
export function Trigger() {
  const [log, setLog] = useState([]);
  const price = log.length ? log[log.length - 1].new : 10;
  return (
    <View>
      <Story t="Someone keeps changing the pen price. A trigger records every change, without anyone calling it." />
      <Table name="products" cols={['prod_id', 'item', 'price']} rows={products.map((p) => (p.item === 'Pen' ? { ...p, price } : p))} hot={['price']} mark={(r) => (r.item === 'Pen' && log.length ? 'hot' : undefined)} />
      <Flow t="AFTER UPDATE trigger fires" on={log.length > 0} />
      <Table name="price_audit" color="#b45309" tilt="left" cols={['item', 'old', 'new', 'by']} rows={log.slice(-4)} mark={(r, i) => (i === Math.min(log.length, 4) - 1 ? 'new' : undefined)} />
      <Sql t={'UPDATE products SET price = ' + (price + 2) + " WHERE item = 'Pen';"} />
      <Acts rows={[[['Raise pen price by 2', () => setLog([...log, { item: 'Pen', old: price, new: price + 2, by: 'clerk' }])], ['Reset', () => setLog([])]]]} />
      <Msg tone="ok" text={log.length ? 'The old value came from the "deleted" table and the new one from "inserted".' : 'The audit table is empty. Change a price.'} />
    </View>
  );
}

// 11. Cursors
export function Cursor() {
  const [mode, setMode] = useState('cursor');
  const [n, go, reset] = useSteps(mode === 'cursor' ? 4 : 1, 600);
  const rows = [...orders, { order_id: 104, cust_id: 3, day: 'Tue', status: 'new' }];
  const done = (i) => n !== null && (mode === 'set' ? n >= 1 : i < n);
  return (
    <View>
      <Story t="Mark all four orders as packed. One way walks row by row; the other changes the set at once." />
      <Table name="orders" note={'statements run: ' + (n === null ? 0 : n)} cols={['order_id', 'cust_id', 'status']} rows={rows.map((r, i) => ({ ...r, status: done(i) ? 'packed' : r.status }))} mark={(r, i) => (done(i) ? 'good' : mode === 'cursor' && n === i ? 'hot' : undefined)} />
      <Sql t={mode === 'cursor' ? 'FETCH NEXT FROM c INTO @id;\nUPDATE orders SET status = \'packed\' WHERE order_id = @id;' : "UPDATE orders SET status = 'packed';"} />
      <Acts rows={[[['Cursor', () => { setMode('cursor'); reset(); }, mode === 'cursor'], ['Set-based', () => { setMode('set'); reset(); }, mode === 'set']], [['Run', go]]]} />
      {n !== null && n >= (mode === 'cursor' ? 4 : 1) ? <Msg tone={mode === 'set' ? 'ok' : 'warn'} text={mode === 'set' ? 'One statement, all rows.' : 'Four round trips for four rows. A million rows would need a million.'} /> : null}
    </View>
  );
}

// 12. Phase 1 review: one order travels through everything
const STOPS = ['Rules', 'Tables', 'Procedure', 'Trigger', 'View'];
export function Journey() {
  const [n, setN] = useState(0);
  const order = { order_id: 104, cust_id: 3, status: 'paid' };
  return (
    <View>
      <Story t="Follow Meera's order through everything from Phase 1." />
      <Chips>{STOPS.map((x, i) => <Chip key={x} t={(i + 1) + ' ' + x} tone={i < n ? 'good' : undefined} />)}</Chips>
      <Table name="the request" color="#b45309" tilt="left" cols={['order_id', 'cust_id', 'status']} rows={[order]} mark={() => (n >= 1 ? 'good' : undefined)} />
      <Flow t="place_order" on={n >= 3} />
      <Table name="orders" cols={['order_id', 'cust_id', 'status']} rows={n >= 3 ? [...orders, order] : orders} mark={(r) => (r.order_id === 104 ? 'new' : undefined)} />
      {n >= 4 ? <Table name="order_audit" color="#be185d" cols={['order_id', 'action']} rows={[{ order_id: 104, action: 'INSERT' }]} /> : null}
      {n >= 5 ? <Table name="v_today (what staff see)" color="#0891b2" tilt="left" cols={['order_id', 'name', 'status']} rows={[{ order_id: 104, name: 'Meera', status: 'paid' }]} /> : null}
      <Sql t={['-- press Next', 'PRIMARY KEY, FOREIGN KEY, CHECK pass', '-- stored once, in normalized tables', 'EXEC place_order @cust = 3, ...', '-- the trigger logs the insert', 'SELECT * FROM v_today;'][n]} />
      <Acts rows={[[['Next step', () => setN(n + 1), false, n >= 5], ['Start again', () => setN(0)]]]} />
    </View>
  );
}

// 13. Indexes
export function Index() {
  const [ix, setIx] = useState(true);
  const [on, setOn] = useState(false);
  const many = [101, 102, 103, 104, 105, 106].map((id, i) => ({ order_id: id, name: ['Asha', 'Ravi', 'Asha', 'Meera', 'Ravi', 'Asha'][i], day: ['Mon', 'Mon', 'Tue', 'Tue', 'Wed', 'Wed'][i] }));
  return (
    <View>
      <Story t="The counter staff ask for order 105. Watch which rows SQL Server has to touch." />
      {ix ? (
        <View>
          <Chips><Chip t="root: 104" tone={on ? 'good' : undefined} /></Chips>
          <Chips><Chip t="page A: 101-103" tone={on ? 'dim' : undefined} /><Chip t="page B: 104-106" tone={on ? 'good' : undefined} /></Chips>
          <Flow t="follow the key" on={on} />
        </View>
      ) : null}
      <Table name="orders" note={ix ? 'clustered index on order_id' : 'heap, no index'} cols={['order_id', 'name', 'day']} rows={many} hot={['order_id']} mark={(r) => (!on ? undefined : r.order_id === 105 ? 'good' : ix ? 'dim' : 'hot')} />
      <Sql t="SELECT * FROM orders WHERE order_id = 105;" />
      <Acts rows={[[['With index', () => { setIx(true); setOn(false); }, ix], ['Without index', () => { setIx(false); setOn(false); }, !ix]], [['Find order 105', () => setOn(true)]]]} />
      {on ? <Msg tone={ix ? 'ok' : 'bad'} text={ix ? 'Index seek: root, then one leaf page.' : 'Table scan: every row was checked.'} /> : null}
    </View>
  );
}

// 14. Execution plans
export function Plan() {
  const [fresh, setFresh] = useState(false);
  return (
    <View>
      <Story t="After a festival sale ChaiKart has 400,000 Pune orders, but the statistics still remember 50." />
      <Side>
        <Half><Table name="customers" tilt="left" cols={['name', 'city']} rows={customers} mark={(r) => (r.city === 'Pune' ? 'hot' : 'dim')} /></Half>
        <Half><Table name="orders" color="#7c3aed" cols={['order_id', 'cust_id']} rows={orders} mark={(r) => (r.cust_id === 1 ? 'hot' : 'dim')} /></Half>
      </Side>
      <Flow t={fresh ? 'Hash Match join' : 'Nested Loops join'} color={fresh ? '#22c55e' : '#ef4444'} />
      <Table name="actual plan" color="#334155" tilt="flat" cols={['operator', 'estimated', 'actual']} rows={[{ operator: 'Seek city', estimated: 1, actual: 1 }, { operator: fresh ? 'Hash join' : 'Loop join', estimated: fresh ? 400000 : 50, actual: 400000 }]} mark={(r, i) => (i === 1 ? (fresh ? 'good' : 'bad') : undefined)} />
      <Meter t="Logical reads" value={fresh ? 9000 : 1200000} max={1200000} tone={fresh ? 'good' : 'bad'} />
      <Acts rows={[[['Stale statistics', () => setFresh(false), !fresh], ['UPDATE STATISTICS', () => setFresh(true), fresh]]]} />
      <Msg tone={fresh ? 'ok' : 'bad'} text={fresh ? 'Estimate matches actual, so a suitable join is chosen.' : 'Estimated 50, got 400,000: the loop join repeats its lookup far too often.'} />
    </View>
  );
}

// 15. Transactions
const TURNS = [
  ['', ''],
  ['locks Pen stock', 'locks Order 102'],
  ['wants Order 102', 'wants Pen stock'],
  ['finishes', 'chosen as victim'],
];
export function Locks() {
  const [n, setN] = useState(0);
  return (
    <View>
      <Story t="Asha's checkout and Ravi's cancellation run at the same moment. Step through them." />
      <Table name="sessions" color="#334155" tilt="flat" cols={['step', 'Asha (T1)', 'Ravi (T2)']} rows={TURNS.slice(1, n + 1).map(([a, b], i) => ({ step: i + 1, 'Asha (T1)': a, 'Ravi (T2)': b }))} mark={(r) => (r.step === 2 ? 'hot' : r.step === 3 ? 'bad' : undefined)} />
      <Side>
        <Half><Table name="stock" color="#b45309" tilt="left" cols={['item', 'qty', 'lock']} rows={[{ item: 'Pen', qty: n === 3 ? 39 : 40, lock: n === 1 || n === 2 ? 'T1' : '-' }]} mark={() => (n === 1 || n === 2 ? 'hot' : n === 3 ? 'good' : undefined)} /></Half>
        <Half><Table name="orders" color="#7c3aed" cols={['order_id', 'status', 'lock']} rows={[{ order_id: 102, status: 'new', lock: n === 1 || n === 2 ? 'T2' : '-' }]} mark={() => (n === 1 || n === 2 ? 'hot' : undefined)} /></Half>
      </Side>
      <Acts rows={[[['Next step', () => setN(n + 1), false, n >= 3], ['Restart', () => setN(0)]]]} />
      {n >= 2 ? <Msg tone="bad" text={n === 2 ? 'Each waits for what the other holds: a deadlock.' : 'Error 1205: Ravi is rolled back and should retry. Locking tables in the same order avoids this.'} /> : null}
    </View>
  );
}

// 16. Dimensional modeling
const BY = ['item', 'city', 'day'];
export function Star() {
  const [by, setBy] = useState('item');
  const groups = [...new Set(sales.map((r) => r[by]))].map((g) => ({ [by]: g, total: sales.filter((r) => r[by] === g).reduce((a, r) => a + r.amount, 0) }));
  return (
    <View>
      <Story t="For reports ChaiKart splits data into one fact table (what happened) and dimensions (how to describe it)." />
      <Side>
        <Half><Table name="dim_product" color="#0f766e" tilt="left" cols={['prod_key', 'item']} rows={products.map((p, i) => ({ prod_key: i + 1, item: p.item }))} mark={() => (by === 'item' ? 'hot' : undefined)} /></Half>
        <Half><Table name="dim_customer" tilt="right" cols={['cust_key', 'city']} rows={customers.map((c) => ({ cust_key: c.cust_id, city: c.city }))} mark={() => (by === 'city' ? 'hot' : undefined)} /></Half>
      </Side>
      <Table name="fact_sales" note="one row per product per order" color="#b45309" tilt="flat" cols={['day', 'prod_key', 'cust_key', 'qty', 'amount']} rows={sales.map((r) => ({ day: r.day, prod_key: products.findIndex((p) => p.item === r.item) + 1, cust_key: customers.find((c) => c.name === r.name).cust_id, qty: r.qty, amount: r.amount }))} hot={['amount']} />
      <Flow t={'join and group by ' + by} />
      <Table name={'sales by ' + by} color="#7c3aed" cols={[by, 'total']} rows={groups} hot={['total']} />
      <Acts rows={[BY.map((b) => ['By ' + b, () => setBy(b), by === b])]} />
    </View>
  );
}
