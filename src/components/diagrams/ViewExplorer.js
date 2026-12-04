import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Box } from './NormalizationExplorer';

const Gap = () => <View style={{ height: 8 }} />;

/* ---------- data ---------- */
const CUST = [
  { customer_id: 1, name: 'Asha', city: 'Pune', email: 'asha@x.com' },
  { customer_id: 2, name: 'Ravi', city: 'Mumbai', email: 'ravi@x.com' },
  { customer_id: 3, name: 'Meera', city: 'Pune', email: 'meera@x.com' },
];
const ORD = [
  { order_id: 101, customer_id: 1, amount: 200 },
  { order_id: 102, customer_id: 2, amount: 500 },
  { order_id: 103, customer_id: 3, amount: 300 },
  { order_id: 104, customer_id: 1, amount: 100 },
];
const cityOf = (id) => CUST.find((c) => c.customer_id === id)?.city;
const summarize = (orders) => {
  const m = {};
  orders.forEach((o) => {
    const city = cityOf(o.customer_id);
    m[city] = m[city] || { city, orders: 0, revenue: 0 };
    m[city].orders += 1;
    m[city].revenue += o.amount;
  });
  return Object.values(m);
};
const total = (rows) => rows.reduce((a, r) => a + r.revenue, 0);
const newOrder = (orders, customer_id, amount) => ({ order_id: 101 + orders.length, customer_id, amount });

/* ---------- 1. What is a view ---------- */
function BasicsView() {
  const [orders, setOrders] = useState(ORD);
  const [runs, setRuns] = useState(0);
  const [res, setRes] = useState(null);
  const [msg, setMsg] = useState(null);

  const query = () => {
    setRes(summarize(orders));
    setRuns(runs + 1);
    setMsg({ tone: 'ok', text: `The view holds no data. The database ran its stored SELECT on the orders table just now (run ${runs + 1}).` });
  };
  const add = () => {
    setOrders([...orders, newOrder(orders, 1, 400)]);
    setMsg({ tone: 'warn', text: 'A new order (Asha, 400) was added to the table. Query the view again: it will see it, because it re-reads the table every time.' });
  };
  const reset = () => {
    setOrders(ORD);
    setRes(null);
    setRuns(0);
    setMsg(null);
  };

  return (
    <View>
      <Title t="orders (base table)" />
      <Grid cols={['order_id', 'customer_id', 'amount']} rows={orders} good={orders.length > ORD.length ? [orders.length - 1] : []} />
      <Gap />
      <Box title="vw_sales_by_city (stores no data)" lines={['SELECT city, COUNT(*) AS orders, SUM(amount) AS revenue', 'FROM orders JOIN customers ... GROUP BY city']} />
      <Gap />
      {res ? <Grid cols={['city', 'orders', 'revenue']} rows={res} /> : <Text style={k.hint}>No result yet. Query the view.</Text>}
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="SELECT * FROM the view" onPress={query} />
        <Btn t="Add an order (Asha, 400)" onPress={add} />
        <Btn t="Reset" onPress={reset} />
      </View>
      <Text style={k.hint}>Times the stored query ran: {runs}</Text>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : null}
    </View>
  );
}

/* ---------- 2. Security ---------- */
function SecurityView() {
  const [rows, setRows] = useState(null);
  const [cols, setCols] = useState([]);
  const [msg, setMsg] = useState(null);

  const direct = () => {
    setRows(null);
    setMsg({ tone: 'bad', text: 'The SELECT permission was denied on the object customers. The analyst has no access to the table.' });
  };
  const viaView = () => {
    setCols(['customer_id', 'name', 'city']);
    setRows(CUST.map(({ customer_id, name, city }) => ({ customer_id, name, city })));
    setMsg({ tone: 'ok', text: 'It works. The analyst sees names and cities only. The email column is hidden, and the table was never opened to them.' });
  };
  const admin = () => {
    setCols(['customer_id', 'name', 'city', 'email']);
    setRows(CUST);
    setMsg({ tone: 'ok', text: 'The admin owns the table and sees everything, including email.' });
  };

  return (
    <View>
      <Title t="customers (has email)" />
      <Grid cols={['customer_id', 'name', 'city', 'email']} rows={CUST} />
      <Gap />
      <Box title="Permissions" lines={['REVOKE SELECT ON customers FROM analyst;', 'GRANT  SELECT ON vw_customer_public TO analyst;']} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Analyst: SELECT * FROM customers" onPress={direct} />
        <Btn t="Analyst: SELECT * FROM vw_customer_public" onPress={viaView} />
        <Btn t="Admin: SELECT * FROM customers" onPress={admin} />
      </View>
      {rows ? <Grid cols={cols} rows={rows} /> : null}
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try all three queries.</Text>}
    </View>
  );
}

/* ---------- 3. Updatable ---------- */
const UP0 = [
  { customer_id: 1, name: 'Asha', city: 'Pune' },
  { customer_id: 2, name: 'Ravi', city: 'Mumbai' },
  { customer_id: 3, name: 'Meera', city: 'Pune' },
];

function UpdatableView() {
  const [check, setCheck] = useState(true);
  const [rows, setRows] = useState(UP0);
  const [msg, setMsg] = useState(null);

  const inView = (r) => r.city === 'Pune';
  const visible = rows.filter(inView);
  const goodIdx = rows.map((r, i) => (inView(r) ? i : -1)).filter((i) => i >= 0);

  const pick = (c) => {
    setCheck(c);
    setRows(UP0);
    setMsg(null);
  };
  const moveAsha = () => {
    const a = visible.find((r) => r.customer_id === 1);
    if (!a) {
      setMsg({ tone: 'warn', text: 'Asha is not in the view any more, so the view cannot update her.' });
    } else if (check) {
      setMsg({ tone: 'bad', text: 'Rejected: the row would leave the view (city = Delhi is outside city = Pune). WITH CHECK OPTION stops it.' });
    } else {
      setRows(rows.map((r) => (r.customer_id === 1 ? { ...r, city: 'Delhi' } : r)));
      setMsg({ tone: 'warn', text: 'Accepted, but Asha vanished from the view. She is outside the filter now. Nobody was warned.' });
    }
  };
  const addZoya = () => {
    if (check) {
      setMsg({ tone: 'bad', text: 'Rejected: Mumbai is outside the view filter (city = Pune).' });
    } else {
      setRows([...rows, { customer_id: Math.max(...rows.map((r) => r.customer_id)) + 1, name: 'Zoya', city: 'Mumbai' }]);
      setMsg({ tone: 'warn', text: 'Accepted, but Zoya is invisible in the view. The row went into the table, outside the filter.' });
    }
  };
  const rename = () => {
    const a = visible.find((r) => r.customer_id === 1);
    if (!a) {
      setMsg({ tone: 'warn', text: 'No rows updated: Asha is not in the view any more.' });
    } else {
      setRows(rows.map((r) => (r.customer_id === 1 ? { ...r, name: 'Aisha' } : r)));
      setMsg({ tone: 'ok', text: 'Updated through the view. The base table changed too.' });
    }
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="WITH CHECK OPTION" on={check} onPress={() => pick(true)} />
        <Btn t="No check option" on={!check} onPress={() => pick(false)} />
      </View>
      <Title t="customers (base table). Green rows are visible through the view" />
      <Grid cols={['customer_id', 'name', 'city']} rows={rows} good={goodIdx} />
      <Title t="vw_pune_customers (WHERE city = 'Pune')" />
      <Grid cols={['customer_id', 'name', 'city']} rows={visible} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Set Asha's name to Aisha" onPress={rename} />
        <Btn t="Set Asha's city to Delhi" onPress={moveAsha} />
        <Btn t="Insert Zoya (Mumbai)" onPress={addZoya} />
        <Btn t="Reset" onPress={() => pick(check)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Run the same actions in both modes.</Text>}
    </View>
  );
}

/* ---------- 4. Indexed view ---------- */
function IndexedView() {
  const [idx, setIdx] = useState(true);
  const [orders, setOrders] = useState(ORD);
  const [msg, setMsg] = useState(null);
  const [writes, setWrites] = useState(0);
  const stored = summarize(orders);

  const pick = (v) => {
    setIdx(v);
    setOrders(ORD);
    setMsg(null);
    setWrites(0);
  };
  const run = () =>
    setMsg(
      idx
        ? { tone: 'ok', text: `Reads the ${stored.length} stored rows: instant (milliseconds). No grouping needed.` }
        : { tone: 'warn', text: 'Scans all 1,000,000 order rows and groups them again: slow (seconds). Every report run repeats it.' }
    );
  const add = () => {
    setOrders([...orders, newOrder(orders, 2, 250)]);
    setWrites(writes + (idx ? 2 : 1));
    setMsg(
      idx
        ? { tone: 'warn', text: 'Write cost: 1 table row + 1 stored view row updated automatically in the same transaction. Always current, but every insert pays the extra.' }
        : { tone: 'ok', text: 'Write cost: 1 row (the table). Nothing else to maintain.' }
    );
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Plain view" on={!idx} onPress={() => pick(false)} />
        <Btn t="Indexed view" on={idx} onPress={() => pick(true)} />
      </View>
      <Title t="orders table (imagine 1,000,000 rows, 4 shown)" />
      <Grid cols={['order_id', 'customer_id', 'amount']} rows={orders} good={orders.length > ORD.length ? [orders.length - 1] : []} />
      <Gap />
      {idx ? (
        <View>
          <Title t="vw_sales_by_city: stored on disk, kept current" />
          <Grid cols={['city', 'orders', 'revenue']} rows={stored} />
        </View>
      ) : (
        <Box title="vw_sales_by_city (plain view)" lines={['No stored data. The query runs on the orders table every time.']} />
      )}
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Run the sales report" onPress={run} />
        <Btn t="Insert an order" onPress={add} />
        <Btn t="Reset" onPress={() => pick(idx)} />
      </View>
      <Text style={k.hint}>Rows written so far: {writes}</Text>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Run the report and insert an order in both modes.</Text>}
    </View>
  );
}

/* ---------- 5. Materialized view ---------- */
function MaterializedView() {
  const [orders, setOrders] = useState(ORD);
  const [mv, setMv] = useState(summarize(ORD));
  const [msg, setMsg] = useState(null);

  const live = total(summarize(orders));
  const shown = total(mv);
  const stale = live !== shown;

  const add = () => {
    setOrders([...orders, newOrder(orders, 1, 500)]);
    setMsg({ tone: 'warn', text: 'The table changed (Pune, +500). The materialized view did not. The dashboard still shows the old numbers.' });
  };
  const refresh = () => {
    setMv(summarize(orders));
    setMsg({ tone: 'ok', text: 'Refreshed: the dashboard matches again. The heavy query ran once here, not on every dashboard load.' });
  };
  const reset = () => {
    setOrders(ORD);
    setMv(summarize(ORD));
    setMsg(null);
  };

  return (
    <View>
      <Title t="orders (live table)" />
      <Grid cols={['order_id', 'customer_id', 'amount']} rows={orders} good={orders.length > ORD.length ? [orders.length - 1] : []} />
      <Title t="mv_sales_by_city (stored snapshot)" />
      <Grid cols={['city', 'orders', 'revenue']} rows={mv} bad={stale ? mv.map((_, i) => i) : []} />
      <Gap />
      <View style={[k.box, stale && { borderColor: C.red }]}>
        <Text style={k.boxTitle}>Dashboard shows: {shown}</Text>
        <Text style={k.boxLine}>Truth in the tables: {live}</Text>
        {stale ? <Text style={[k.boxLine, { color: C.red }]}>Stale by {live - shown}</Text> : <Text style={[k.boxLine, { color: C.green }]}>Up to date</Text>}
      </View>
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Insert order (Pune, 500)" onPress={add} />
        <Btn t="REFRESH MATERIALIZED VIEW" onPress={refresh} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Insert an order, then refresh.</Text>}
    </View>
  );
}

/* ---------- 6. Pick one ---------- */
const SCENARIOS = [
  { t: 'Hide the email column from analysts', a: 'Standard view', why: 'A view shows only the columns you choose, and you can grant access on the view alone.' },
  { t: 'Every report must use the same definition of "active customer"', a: 'Standard view', why: 'One definition in one place. Reports reuse it instead of copying the WHERE clause.' },
  { t: 'A dashboard repeats a 6-table join every minute. Data may be 15 minutes old', a: 'Materialized view, refreshed every 15 minutes', why: 'The join runs once per refresh instead of once per dashboard load.' },
  { t: 'SQL Server: sales by city over a huge, mostly-read table, always current', a: 'Indexed view', why: 'It is stored and kept current automatically, so reads are fast. Check the write cost first.' },
  { t: 'The orders table takes 5,000 writes per second and you want a live summary', a: 'Not an indexed view: use an incremental summary table', why: 'Every write would also update the view, and the hot rows would block each other.' },
  { t: 'Let a regional manager edit only Pune customers', a: 'Updatable view WITH CHECK OPTION', why: 'The filter keeps edits inside the region. Row-level security (Lesson 25) is the modern alternative.' },
  { t: 'Rename a column in the source table without breaking 40 dashboards', a: 'Standard view as the contract', why: 'The view maps the new name to the old alias, so dashboards keep working.' },
];

function PickView() {
  const [n, setN] = useState(null);
  const s = n !== null ? SCENARIOS[n] : null;
  return (
    <View>
      <Text style={k.label}>Tap a situation to see which tool fits</Text>
      {SCENARIOS.map((x, i) => (
        <Pressable key={i} style={[pk.row, n === i && pk.rowOn]} onPress={() => setN(i)}>
          <Text style={pk.text}>{x.t}</Text>
        </Pressable>
      ))}
      {s ? (
        <View>
          <Box title={`Use: ${s.a}`} lines={[s.why]} />
        </View>
      ) : (
        <Text style={k.hint}>Seven real situations. One tool does not fit all.</Text>
      )}
    </View>
  );
}

const pk = StyleSheet.create({
  row: { backgroundColor: C.card2, borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  rowOn: { borderColor: C.primary, backgroundColor: C.primary + '33' },
  text: { color: C.text, fontSize: 13, lineHeight: 18 },
});

/* ---------- 7. In production: stable contract ---------- */
function ContractView() {
  const [useView, setUseView] = useState(true);
  const [renamed, setRenamed] = useState(false);
  const col = renamed ? 'total_amount' : 'amount';
  const broken = !useView && renamed;

  const pick = (v) => {
    setUseView(v);
    setRenamed(false);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Dashboards read the table" on={!useView} onPress={() => pick(false)} />
        <Btn t="Dashboards read the view" on={useView} onPress={() => pick(true)} />
      </View>
      <Box title="orders table" lines={[`columns: order_id, customer_id, ${col}`]} />
      <Gap />
      {useView ? (
        <View>
          <Box
            title="vw_sales (the contract)"
            lines={[renamed ? 'SELECT order_id, customer_id, total_amount AS amount' : 'SELECT order_id, customer_id, amount', 'FROM orders']}
          />
          <Gap />
        </View>
      ) : null}
      <Box title="40 dashboards" lines={[`SELECT SUM(amount) FROM ${useView ? 'vw_sales' : 'orders'}`]} bad={broken} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Rename amount to total_amount" disabled={renamed} onPress={() => setRenamed(true)} />
        <Btn t="Reset" onPress={() => setRenamed(false)} />
      </View>
      {renamed ? (
        useView ? (
          <Msg tone="ok" text="Only the view definition changed (one line). All 40 dashboards keep working." />
        ) : (
          <Msg tone="bad" text="Invalid column name 'amount'. All 40 dashboards fail until each one is edited." />
        )
      ) : (
        <Text style={k.hint}>Rename the column in both modes.</Text>
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'basics', label: 'View', take: 'A saved SELECT. It stores no data and re-reads the tables every time.', Comp: BasicsView },
  { key: 'security', label: 'Security', take: 'Grant access on the view, not on the table, and hide what people should not see.', Comp: SecurityView },
  { key: 'updatable', label: 'Updatable', take: 'Simple views can be edited. WITH CHECK OPTION keeps rows inside the filter.', Comp: UpdatableView },
  { key: 'indexed', label: 'Indexed view', take: 'Stored and always current, but every write pays the extra work.', Comp: IndexedView },
  { key: 'mat', label: 'Materialized', take: 'Stored and fast to read, but stale until it is refreshed.', Comp: MaterializedView },
  { key: 'pick', label: 'Pick one', take: 'Match the tool to the situation: simplify, secure, cache or keep current.', Comp: PickView },
  { key: 'prod', label: 'In production', take: 'A view is a stable contract: change the table, keep the consumers working.', Comp: ContractView },
];

export default function ViewExplorer() {
  return <ConceptExplorer title="View Explorer" views={VIEWS} />;
}