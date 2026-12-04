import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';


const g = StyleSheet.create({
  th: { flex: 1, padding: 5 },
  thActive: { borderWidth: 2, borderColor: '#fff' },
  thText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  td: { flex: 1, padding: 5 },
  tdText: { color: C.text, fontSize: 10 },
  title: { color: C.accent, fontSize: 12, fontWeight: '800', marginTop: 10, marginBottom: 6 },
  legendRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6, marginRight: 12, marginBottom: 4 },
  legendBox: { width: 12, height: 12, borderRadius: 3 },
  legendText: { color: C.sub, fontSize: 11 },
});

const show = (v) => (v === null || v === undefined ? 'NULL' : String(v));

export const Grid = ({ cols, rows, colors = {}, active, onCol, good = [], bad = [] }) => (
  <View style={k.tbl}>
    <View style={k.tr}>
      {cols.map((c) => (
        <Pressable
          key={c}
          disabled={!onCol}
          onPress={() => onCol && onCol(c)}
          style={[g.th, { backgroundColor: colors[c] || C.card2 }, active === c && g.thActive]}
        >
          <Text style={g.thText} numberOfLines={1}>{c}</Text>
        </Pressable>
      ))}
    </View>
    {rows.map((r, i) => (
      <View
        key={i}
        style={[
          k.tr,
          i % 2 === 1 && { backgroundColor: C.card2 },
          good.includes(i) && { backgroundColor: '#14532d' },
          bad.includes(i) && { backgroundColor: '#7f1d1d' },
        ]}
      >
        {cols.map((c) => (
          <View key={c} style={g.td}>
            <Text style={g.tdText} numberOfLines={1}>{show(r[c])}</Text>
          </View>
        ))}
      </View>
    ))}
  </View>
);

export const Title = ({ t }) => <Text style={g.title}>{t}</Text>;

export const Legend = ({ items }) => (
  <View style={g.legendRow}>
    {items.map(([c, t]) => (
      <View key={t} style={g.legendItem}>
        <View style={[g.legendBox, { backgroundColor: c }]} />
        <Text style={g.legendText}>{t}</Text>
      </View>
    ))}
  </View>
);

export const Box = ({ title, lines, bad }) => (
  <View style={[k.box, { marginBottom: 8 }, bad && { borderColor: C.red, backgroundColor: '#7f1d1d33' }]}>
    <Text style={k.boxTitle}>{title}</Text>
    {lines.map((l, i) => (
      <Text key={i} style={k.boxLine}>{l}</Text>
    ))}
  </View>
);

const ABBR = 'order = order_id · prod = product_id · cust = customer_id';

/* ---------- data ---------- */
const FLAT_COLS = ['order', 'prod', 'product', 'qty', 'cust', 'name', 'city'];
const FLAT = [
  { order: 101, prod: 'P1', product: 'Pen', qty: 2, cust: 'C1', name: 'Asha', city: 'Pune' },
  { order: 101, prod: 'P2', product: 'Book', qty: 1, cust: 'C1', name: 'Asha', city: 'Pune' },
  { order: 102, prod: 'P3', product: 'Laptop', qty: 1, cust: 'C2', name: 'Ravi', city: 'Mumbai' },
  { order: 103, prod: 'P1', product: 'Pen', qty: 5, cust: 'C1', name: 'Asha', city: 'Pune' },
  { order: 103, prod: 'P4', product: 'Mouse', qty: 1, cust: 'C1', name: 'Asha', city: 'Pune' },
];
const RAW = [
  { order: 101, customer: 'Asha', items: 'Pen, Book' },
  { order: 102, customer: 'Ravi', items: 'Laptop' },
  { order: 103, customer: 'Asha', items: 'Mouse, Pen' },
];
const ONE = [
  { order: 101, customer: 'Asha', item: 'Pen' },
  { order: 101, customer: 'Asha', item: 'Book' },
  { order: 102, customer: 'Ravi', item: 'Laptop' },
  { order: 103, customer: 'Asha', item: 'Mouse' },
  { order: 103, customer: 'Asha', item: 'Pen' },
];
const LINES = FLAT.map(({ order, prod, qty }) => ({ order, prod, qty }));
const PRODUCTS = [
  { prod: 'P1', product: 'Pen' },
  { prod: 'P2', product: 'Book' },
  { prod: 'P3', product: 'Laptop' },
  { prod: 'P4', product: 'Mouse' },
];
const ORDERS2 = [
  { order: 101, cust: 'C1', name: 'Asha', city: 'Pune' },
  { order: 102, cust: 'C2', name: 'Ravi', city: 'Mumbai' },
  { order: 103, cust: 'C1', name: 'Asha', city: 'Pune' },
];

/* ---------- 1. Why: anomalies ---------- */
function AnomalyView() {
  const [rows, setRows] = useState(FLAT);
  const [msg, setMsg] = useState(null);
  const [good, setGood] = useState([]);
  const [bad, setBad] = useState([]);

  const ashaIdx = rows.map((r, i) => (r.cust === 'C1' ? i : -1)).filter((i) => i >= 0);

  const moveOne = () => {
    if (!ashaIdx.length) {
      setMsg({ tone: 'warn', text: 'Asha has no rows left.' });
      return;
    }
    const first = ashaIdx[0];
    setRows(rows.map((r, i) => (i === first ? { ...r, city: 'Delhi' } : r)));
    setGood([first]);
    setBad(ashaIdx.slice(1));
    setMsg({ tone: 'bad', text: `Update anomaly: Asha now lives in Delhi AND Pune. Her city is stored in ${ashaIdx.length} rows and you changed only 1.` });
  };
  const moveAll = () => {
    if (!ashaIdx.length) {
      setMsg({ tone: 'warn', text: 'Asha has no rows left.' });
      return;
    }
    setRows(rows.map((r) => (r.cust === 'C1' ? { ...r, city: 'Delhi' } : r)));
    setGood(ashaIdx);
    setBad([]);
    setMsg({ tone: 'warn', text: `Consistent now, but you changed ${ashaIdx.length} rows. With 5,000 orders that is 5,000 rows.` });
  };
  const addProduct = () => {
    setGood([]);
    setBad([]);
    setMsg({ tone: 'bad', text: 'Insert anomaly: you cannot add the Keyboard. Every row needs an order_id (part of the key), and nobody has ordered a Keyboard yet.' });
  };
  const delOrder = () => {
    if (!rows.some((r) => r.order === 102)) {
      setMsg({ tone: 'warn', text: 'Order 102 is already deleted.' });
      return;
    }
    setRows(rows.filter((r) => r.order !== 102));
    setGood([]);
    setBad([]);
    setMsg({ tone: 'bad', text: 'Delete anomaly: deleting order 102 also erased Ravi and the Laptop. No other row mentions them.' });
  };
  const reset = () => {
    setRows(FLAT);
    setGood([]);
    setBad([]);
    setMsg(null);
  };

  return (
    <View>
      <Text style={k.hint}>{ABBR}</Text>
      <View style={{ height: 8 }} />
      <Grid cols={FLAT_COLS} rows={rows} good={good} bad={bad} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Asha moves: update 1 row" onPress={moveOne} />
        <Btn t="Update all Asha rows" onPress={moveAll} />
        <Btn t="Add product Keyboard" onPress={addProduct} />
        <Btn t="Delete order 102" onPress={delOrder} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Everything about Asha is repeated in 4 rows. Try the buttons.</Text>}
    </View>
  );
}

/* ---------- 2. 1NF ---------- */
function FirstNfView() {
  const [one, setOne] = useState(false);
  const [msg, setMsg] = useState(null);
  const [hit, setHit] = useState([]);
  const rows = one ? ONE : RAW;
  const cols = one ? ['order', 'customer', 'item'] : ['order', 'customer', 'items'];

  const pick = (v) => {
    setOne(v);
    setMsg(null);
    setHit([]);
  };
  const find = () => {
    const idx = rows
      .map((r, i) => ((one ? r.item === 'Pen' : r.items.includes('Pen')) ? i : -1))
      .filter((i) => i >= 0);
    setHit(idx);
    setMsg(
      one
        ? { tone: 'ok', text: "WHERE item = 'Pen' finds orders 101 and 103. Exact, and it can use an index." }
        : { tone: 'warn', text: "You must use LIKE '%Pen%'. It also matches 'Pencil' and 'Open', and it cannot use an index." }
    );
  };
  const count = () => {
    if (one) {
      setHit(rows.map((r, i) => (r.order === 101 ? i : -1)).filter((i) => i >= 0));
      setMsg({ tone: 'ok', text: 'SELECT COUNT(*) WHERE order_id = 101 returns 2. Simple.' });
    } else {
      setHit([0]);
      setMsg({ tone: 'warn', text: "There is no simple COUNT. You must first split the text 'Pen, Book' in code." });
    }
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Not in 1NF" on={!one} onPress={() => pick(false)} />
        <Btn t="In 1NF" on={one} onPress={() => pick(true)} />
      </View>
      <Grid cols={cols} rows={rows} colors={{ items: C.red, item: C.green }} good={hit} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Find orders with Pen" onPress={find} />
        <Btn t="Count items in order 101" onPress={count} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Run both actions, then switch the table.</Text>}
    </View>
  );
}

/* ---------- 3. 2NF ---------- */
const DEP = {
  order: 'order is half of the composite key (order + prod).',
  prod: 'prod is the other half of the composite key.',
  product: 'product depends on prod alone. Knowing the product id is enough. That is a PARTIAL dependency, so 2NF breaks.',
  qty: 'qty needs BOTH order and prod (how many of this product in this order). It depends on the whole key. Good.',
  cust: 'cust depends on order alone (an order belongs to one customer). PARTIAL dependency, so 2NF breaks.',
  name: 'name depends on order alone (through the customer). PARTIAL dependency, so 2NF breaks.',
  city: 'city depends on order alone (through the customer). PARTIAL dependency, so 2NF breaks.',
};
const DEP_TONE = { order: 'warn', prod: 'warn', product: 'bad', qty: 'ok', cust: 'bad', name: 'bad', city: 'bad' };

function SecondNfView() {
  const [split, setSplit] = useState(false);
  const [sel, setSel] = useState(null);
  const colors = { order: C.primary, prod: C.primary, product: C.purple, qty: C.green, cust: C.orange, name: C.orange, city: C.orange };

  return (
    <View>
      <Text style={k.label}>Composite key: (order_id, product_id)</Text>
      {!split ? (
        <View>
          <Legend
            items={[
              [C.primary, 'key'],
              [C.green, 'needs the whole key'],
              [C.purple, 'needs only prod'],
              [C.orange, 'needs only order'],
            ]}
          />
          <Grid cols={FLAT_COLS} rows={FLAT} colors={colors} active={sel} onCol={setSel} />
          {sel ? <Msg tone={DEP_TONE[sel]} text={DEP[sel]} /> : <Text style={k.hint}>Tap a column header to see what it depends on.</Text>}
        </View>
      ) : (
        <View>
          <Title t="order_lines (key: order + prod)" />
          <Grid cols={['order', 'prod', 'qty']} rows={LINES} colors={{ order: C.primary, prod: C.primary, qty: C.green }} />
          <Title t="products (key: prod)" />
          <Grid cols={['prod', 'product']} rows={PRODUCTS} colors={{ prod: C.primary, product: C.purple }} />
          <Title t="orders (key: order)" />
          <Grid cols={['order', 'cust', 'name', 'city']} rows={ORDERS2} colors={{ order: C.primary, cust: C.orange, name: C.orange, city: C.orange }} />
          <Msg tone="ok" text="Every column now depends on the whole key of its own table. Pen is stored once. But orders still hides a problem: name and city depend on cust. That is the 3NF step." />
        </View>
      )}
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn
          t={split ? 'Undo split' : 'Split into 3 tables'}
          on={split}
          onPress={() => {
            setSplit(!split);
            setSel(null);
          }}
        />
      </View>
    </View>
  );
}

/* ---------- 4. 3NF ---------- */
function ThirdNfView() {
  const [after, setAfter] = useState(false);
  const [moved, setMoved] = useState(false);
  const city = moved ? 'Delhi' : 'Pune';

  const before = ORDERS2.map((r) => (r.cust === 'C1' ? { ...r, city } : r));
  const orders = ORDERS2.map(({ order, cust }) => ({ order, cust }));
  const customers = [
    { cust: 'C1', name: 'Asha', city },
    { cust: 'C2', name: 'Ravi', city: 'Mumbai' },
  ];
  const pick = (v) => {
    setAfter(v);
    setMoved(false);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Before: orders (2NF)" on={!after} onPress={() => pick(false)} />
        <Btn t="After: split (3NF)" on={after} onPress={() => pick(true)} />
      </View>

      {!after ? (
        <View>
          <Legend
            items={[
              [C.primary, 'key'],
              [C.orange, 'depends on order'],
              [C.purple, 'depends on cust, not the key'],
            ]}
          />
          <Grid
            cols={['order', 'cust', 'name', 'city']}
            rows={before}
            colors={{ order: C.primary, cust: C.orange, name: C.purple, city: C.purple }}
            good={moved ? [0, 2] : []}
          />
          <Text style={k.hint}>order → cust → name, city (name and city hang off cust: transitive)</Text>
        </View>
      ) : (
        <View>
          <Title t="orders (key: order)" />
          <Grid cols={['order', 'cust']} rows={orders} colors={{ order: C.primary, cust: C.orange }} />
          <Title t="customers (key: cust)" />
          <Grid cols={['cust', 'name', 'city']} rows={customers} colors={{ cust: C.primary, name: C.orange, city: C.orange }} good={moved ? [0] : []} />
        </View>
      )}

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Asha moves to Delhi" disabled={moved} onPress={() => setMoved(true)} />
        <Btn t="Reset" onPress={() => setMoved(false)} />
      </View>

      {moved ? (
        after ? (
          <Msg tone="ok" text="Rows changed: 1 (Asha in customers). Every order sees the new city automatically." />
        ) : (
          <Msg tone="bad" text="Rows changed: 2 (orders 101 and 103). With 5,000 orders it is 5,000 rows, and one missed row puts Asha in two cities." />
        )
      ) : (
        <Text style={k.hint}>Try the move in both versions.</Text>
      )}
    </View>
  );
}

/* ---------- 5. In production ---------- */
function ProductionView() {
  const [step, setStep] = useState(1);
  const rows2 = [
    { order: 101, customer: 'Asha', item: 'Pen' },
    { order: 101, customer: 'Asha', item: 'Book' },
  ];
  const rows3 = [
    { order: 101, name: 'Asha', city: 'Pune', product: 'Pen' },
    { order: 101, name: 'Asha', city: 'Pune', product: 'Book' },
  ];
  return (
    <View>
      <View style={k.row}>
        <Btn t="1 Raw event" on={step === 1} onPress={() => setStep(1)} />
        <Btn t="2 Explode" on={step === 2} onPress={() => setStep(2)} />
        <Btn t="3 Join" on={step === 3} onPress={() => setStep(3)} />
      </View>

      {step === 1 && (
        <View>
          <Box title="Raw event from an API (nested JSON, not 1NF)" lines={['{ "order_id": 101, "customer": "Asha",', '  "items": ["Pen", "Book"] }']} bad />
          <Msg tone="warn" text="An array inside one record breaks 1NF. It cannot be joined or counted row by row." />
        </View>
      )}
      {step === 2 && (
        <View>
          <Box title="Spark: explode the array" lines={['df.select("order_id", "customer",', '  explode("items").alias("item"))']} />
          <Grid cols={['order', 'customer', 'item']} rows={rows2} colors={{ item: C.green }} />
          <Msg tone="ok" text="1NF: one row per item. Now it behaves like a normal table." />
        </View>
      )}
      {step === 3 && (
        <View>
          <Box title="Join to the normalized tables" lines={['JOIN customers ON customer_id', 'JOIN products ON product_id']} />
          <Grid cols={['order', 'name', 'city', 'product']} rows={rows3} />
          <Msg tone="ok" text="Source systems are normalized, nested events get exploded, and reports join it all back together." />
        </View>
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'why', label: 'Why', take: 'Storing a fact in many places breaks updates, inserts and deletes.', Comp: AnomalyView },
  { key: '1nf', label: '1NF', take: 'One value per cell. Lists in a cell cannot be searched or counted properly.', Comp: FirstNfView },
  { key: '2nf', label: '2NF', take: 'Each column must depend on the whole key, not just part of it.', Comp: SecondNfView },
  { key: '3nf', label: '3NF', take: 'Each column must depend on nothing but the key. Move customer facts to a customer table.', Comp: ThirdNfView },
  { key: 'prod', label: 'In production', take: 'Sources are normalized, nested events are exploded, and reports join it back.', Comp: ProductionView },
];

export default function NormalizationExplorer() {
  return <ConceptExplorer title="Normalization Explorer" views={VIEWS} />;
}