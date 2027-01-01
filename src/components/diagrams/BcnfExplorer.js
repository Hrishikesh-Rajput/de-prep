import { useState } from 'react';
import { View, Text } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Legend, Box } from './NormalizationExplorer';

/* ---------- data ---------- */
const TCOLS = ['customer', 'category', 'agent'];
const TEACH = [
  { customer: 'Asha', category: 'Stationery', agent: 'Kiran' },
  { customer: 'Asha', category: 'Travel', agent: 'Sana' },
  { customer: 'Ravi', category: 'Stationery', agent: 'Kiran' },
  { customer: 'Meera', category: 'Stationery', agent: 'Dev' },
];
const TS0 = [
  { agent: 'Kiran', category: 'Stationery' },
  { agent: 'Sana', category: 'Travel' },
  { agent: 'Dev', category: 'Stationery' },
];
const ST = [
  { customer: 'Asha', agent: 'Kiran' },
  { customer: 'Asha', agent: 'Sana' },
  { customer: 'Ravi', agent: 'Kiran' },
  { customer: 'Meera', agent: 'Dev' },
];
const WIDE = [
  { order: 101, name: 'Asha', city: 'Pune', product: 'Pen', amount: 20 },
  { order: 101, name: 'Asha', city: 'Pune', product: 'Book', amount: 150 },
  { order: 102, name: 'Ravi', city: 'Mumbai', product: 'Laptop', amount: 50000 },
  { order: 103, name: 'Asha', city: 'Pune', product: 'Pen', amount: 50 },
  { order: 103, name: 'Asha', city: 'Pune', product: 'Mouse', amount: 500 },
];

const dupRows = (rows, cols) => {
  const seen = {};
  const bad = new Set();
  rows.forEach((r, i) => {
    const key = JSON.stringify(cols.map((c) => r[c]));
    if (seen[key] !== undefined) {
      bad.add(i);
      bad.add(seen[key]);
    } else seen[key] = i;
  });
  return [...bad];
};

const FDS = [
  { left: ['customer', 'category'], right: 'agent' },
  { left: ['customer', 'agent'], right: 'category' },
  { left: ['agent'], right: 'category' },
];
const fdLabel = (f) => `{${f.left.join(', ')}} → ${f.right}`;

/* ---------- 1. Determinant ---------- */
function DeterminantView() {
  const [n, setN] = useState(2);
  const f = FDS[n];
  const bad = dupRows(TEACH, f.left);
  const colors = {};
  f.left.forEach((c) => {
    colors[c] = C.primary;
  });
  colors[f.right] = C.green;

  return (
    <View>
      <Text style={k.label}>Rules: each agent delivers one category, and a customer has one agent per category. Pick a dependency:</Text>
      <View style={k.row}>
        {FDS.map((x, i) => (
          <Btn key={i} t={fdLabel(x)} on={n === i} onPress={() => setN(i)} />
        ))}
      </View>
      <Legend items={[[C.primary, 'determinant (decides)'], [C.green, 'decided']]} />
      <Grid cols={TCOLS} rows={TEACH} colors={colors} bad={bad} />
      {bad.length ? (
        <Msg
          tone="bad"
          text={`Rows ${bad.map((i) => i + 1).join(' and ')} share the same ${f.left.join(' + ')}, so it cannot identify a row. It decides ${f.right} but is not a key: BCNF violation.`}
        />
      ) : (
        <Msg tone="ok" text={`${f.left.join(' + ')} is different in every row, so it is a key. This dependency is fine for BCNF.`} />
      )}
    </View>
  );
}

/* ---------- 2. BCNF split ---------- */
function BcnfSplitView() {
  const [after, setAfter] = useState(false);
  const [ts, setTs] = useState(TS0);
  const [msg, setMsg] = useState(null);
  const [good, setGood] = useState([]);
  const [bad, setBad] = useState([]);
  const [joined, setJoined] = useState(false);

  const pick = (a) => {
    setAfter(a);
    setTs(TS0);
    setMsg(null);
    setGood([]);
    setBad([]);
    setJoined(false);
  };

  const raoPhysics = () => {
    if (!after) {
      setBad([0, 2]);
      setGood([]);
      setMsg({ tone: 'bad', text: '2 rows to change (Asha and Ravi, both with Kiran). Miss one and Kiran delivers two categories at once.' });
    } else {
      setTs(ts.map((t) => (t.agent === 'Kiran' ? { ...t, category: 'Travel' } : t)));
      setGood([0]);
      setBad([]);
      setMsg({ tone: 'ok', text: '1 row changed in agent_category. Every customer of Kiran follows automatically.' });
    }
  };
  const addDas = () => {
    if (!after) {
      setBad([]);
      setGood([]);
      setMsg({ tone: 'bad', text: 'Insert anomaly: you cannot record that Imran delivers Study until a customer is assigned to him.' });
    } else if (ts.some((t) => t.agent === 'Imran')) {
      setMsg({ tone: 'warn', text: 'Imran is already added.' });
    } else {
      setTs([...ts, { agent: 'Imran', category: 'Study' }]);
      setGood([ts.length]);
      setBad([]);
      setMsg({ tone: 'ok', text: 'Added to agent_category. No customer needed.' });
    }
  };
  const join = () => {
    setJoined(true);
    setMsg({ tone: 'ok', text: 'Joining the two tables rebuilds the full list. Nothing is lost (lossless).' });
  };

  const joinedRows = ST.map((s) => ({
    customer: s.customer,
    category: ts.find((t) => t.agent === s.agent)?.category,
    agent: s.agent,
  }));

  return (
    <View>
      <View style={k.row}>
        <Btn t="Before: one table" on={!after} onPress={() => pick(false)} />
        <Btn t="After: BCNF split" on={after} onPress={() => pick(true)} />
      </View>

      {!after ? (
        <Grid cols={TCOLS} rows={TEACH} colors={{ agent: C.purple }} bad={bad} />
      ) : (
        <View>
          <Title t="agent_category (key: agent)" />
          <Grid cols={['agent', 'category']} rows={ts} colors={{ agent: C.primary }} good={good} />
          <Title t="customer_agent (key: customer + agent)" />
          <Grid cols={['customer', 'agent']} rows={ST} colors={{ customer: C.primary, agent: C.primary }} />
          {joined ? (
            <View>
              <Title t="Joined back" />
              <Grid cols={TCOLS} rows={joinedRows} />
            </View>
          ) : null}
        </View>
      )}

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Kiran now delivers Travel" onPress={raoPhysics} />
        <Btn t="Add agent Imran (Study)" onPress={addDas} />
        {after ? <Btn t="Join back" onPress={join} /> : null}
        <Btn t="Reset" onPress={() => pick(after)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try both actions before and after the split.</Text>}
    </View>
  );
}

/* ---------- 3. 3NF vs BCNF ---------- */
function CompareView() {
  const [t, setT] = useState('3nf');
  const is3 = t === '3nf';
  return (
    <View>
      <Text style={k.label}>Dependency to test: agent → category</Text>
      <Text style={k.hint}>{'Candidate keys: {customer, category} and {customer, agent}'}</Text>
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="3NF test" on={is3} onPress={() => setT('3nf')} />
        <Btn t="BCNF test" on={!is3} onPress={() => setT('bcnf')} />
      </View>
      <Box
        title={is3 ? '3NF rule' : 'BCNF rule'}
        lines={is3 ? ['X → Y is allowed if X is a key,', 'OR Y is part of some candidate key.'] : ['X → Y is allowed only if X is a key.', 'No exceptions.']}
      />
      <View style={{ height: 8 }} />
      <Box
        title="Apply it"
        lines={
          is3
            ? ['X = agent: not a key', 'Y = category: part of the key {customer, category} ✔']
            : ['X = agent: not a key ✘']
        }
      />
      <Msg
        tone={is3 ? 'ok' : 'bad'}
        text={is3 ? 'Passes 3NF: the "part of a key" exception lets it through.' : 'Fails BCNF: agent decides category but is not a key.'}
      />
      <Title t="Cost of splitting to BCNF" />
      <Box title="Gained" lines={['✔ No update, insert or delete anomalies on agent → category']} />
      <View style={{ height: 8 }} />
      <Box
        title="Lost"
        lines={['✘ "A customer has one agent per category" is no longer a key rule.', 'It needs a trigger or an application check.']}
        bad
      />
    </View>
  );
}

/* ---------- 4. Denormalize ---------- */
function DenormView() {
  const [wide, setWide] = useState(false);
  const [moved, setMoved] = useState(false);
  const rows = WIDE.map((r) => (moved && r.name === 'Asha' ? { ...r, city: 'Delhi' } : r));
  const ashaRows = rows.map((r, i) => (r.name === 'Asha' ? i : -1)).filter((i) => i >= 0);

  const pick = (w) => {
    setWide(w);
    setMoved(false);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Normalized (4 tables)" on={!wide} onPress={() => pick(false)} />
        <Btn t="Denormalized (1 table)" on={wide} onPress={() => pick(true)} />
      </View>

      {!wide ? (
        <View>
          <Box title="Tables" lines={['customers (2 rows)', 'orders (3 rows)', 'order_lines (5 rows)', 'products (4 rows)']} />
          <View style={{ height: 8 }} />
          <Box
            title="Revenue by city"
            lines={['FROM order_lines l', 'JOIN products p   ON ...', 'JOIN orders o     ON ...', 'JOIN customers c  ON ...', 'GROUP BY c.customer_city']}
          />
          <Msg tone="warn" text="Joins needed: 3. Every report run joins the same tables again." />
        </View>
      ) : (
        <View>
          <Title t="report_sales (rebuilt nightly from the source)" />
          <Grid cols={['order', 'name', 'city', 'product', 'amount']} rows={rows} good={moved ? ashaRows : []} />
          <View style={{ height: 8 }} />
          <Box title="Revenue by city" lines={['SELECT city, SUM(amount)', 'FROM report_sales GROUP BY city']} />
          <Msg tone="ok" text="Joins needed: 0. The report just reads one table." />
        </View>
      )}

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Asha moves to Delhi" disabled={moved} onPress={() => setMoved(true)} />
        <Btn t="Reset" onPress={() => setMoved(false)} />
      </View>
      {moved ? (
        wide ? (
          <Msg tone="warn" text={`${ashaRows.length} rows hold her city. The fix is not to edit them: update customers at the source and rebuild this table every night.`} />
        ) : (
          <Msg tone="ok" text="1 row changed (customers). Every report sees it, because nothing is copied." />
        )
      ) : (
        <Text style={k.hint}>Compare the query, then move Asha in each design.</Text>
      )}
    </View>
  );
}

/* ---------- 5. Snapshot ---------- */
function SnapshotView() {
  const [snap, setSnap] = useState(true);
  const [changed, setChanged] = useState(false);
  const price = changed ? 12 : 10;
  const revenue = snap ? 2 * 10 : 2 * price;

  return (
    <View>
      <View style={k.row}>
        <Btn t="Store price on the line (snapshot)" on={snap} onPress={() => setSnap(true)} />
        <Btn t="Join to the current price" on={!snap} onPress={() => setSnap(false)} />
      </View>
      <Box title="products (catalogue today)" lines={[`Pen: price = ${price}`]} />
      <View style={{ height: 8 }} />
      <Box
        title="order_lines: order 101 (placed last year)"
        lines={snap ? ['qty = 2', 'unit_price = 10 (copied at the time of sale)'] : ['qty = 2', '(no price stored: it joins to the catalogue)']}
      />
      <Text style={{ color: C.text, fontSize: 20, fontWeight: '800', textAlign: 'center', marginVertical: 12 }}>
        Revenue of order 101: {revenue}
      </Text>
      <View style={k.row}>
        <Btn t="Pen price rises to 12" disabled={changed} onPress={() => setChanged(true)} />
        <Btn t="Reset" onPress={() => setChanged(false)} />
      </View>
      {!changed ? (
        <Text style={k.hint}>Raise the price, then switch between the two designs.</Text>
      ) : snap ? (
        <Msg tone="ok" text="Still 20. The copied price is history: a different fact from today's price." />
      ) : (
        <Msg tone="bad" text="Last year's order now shows 24. A price change today rewrote history." />
      )}
    </View>
  );
}

/* ---------- 6. In production ---------- */
function ProductionView() {
  const [hand, setHand] = useState(false);
  return (
    <View>
      <View style={k.row}>
        <Btn t="Rebuilt from the source" on={!hand} onPress={() => setHand(false)} />
        <Btn t="Someone edits the wide table" on={hand} onPress={() => setHand(true)} />
      </View>
      <Box title="App database (3NF, source of truth)" lines={['customers: C1 | Asha | Pune']} />
      <Text style={{ color: C.sub, textAlign: 'center', marginVertical: 4 }}>↓ nightly pipeline rebuilds</Text>
      <Box
        title="Warehouse: report_sales (wide)"
        lines={hand ? ['Asha | Delhi   (hand-edited)', 'Asha | Pune', 'Asha | Pune', 'Asha | Pune'] : ['Asha | Pune (x4, rebuilt from the source)']}
        bad={hand}
      />
      <Text style={{ color: C.sub, textAlign: 'center', marginVertical: 4 }}>↓</Text>
      <Box
        title="Dashboard"
        lines={hand ? ['Asha shows up in two cities'] : ['Numbers match the source']}
        bad={hand}
      />
      {hand ? (
        <Msg tone="bad" text="The copy drifted from the source, and the next rebuild will silently erase the edit. Fix it at the source." />
      ) : (
        <Msg tone="ok" text="Derived data stays correct because it is always rebuilt from the normalized source." />
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'det', label: 'Determinant', take: 'The determinant is the column that decides another column. In BCNF it must be a key.', Comp: DeterminantView },
  { key: 'bcnf', label: 'BCNF split', take: 'Splitting so every determinant is a key removes the update and insert anomalies.', Comp: BcnfSplitView },
  { key: 'cmp', label: '3NF vs BCNF', take: 'They differ only when candidate keys overlap. BCNF may lose a rule.', Comp: CompareView },
  { key: 'den', label: 'Denormalize', take: 'Fewer joins and faster reads, but copies must be rebuilt from the source.', Comp: DenormView },
  { key: 'snap', label: 'Snapshot', take: 'A copied value can be history, not redundancy. Keep the price at the time of sale.', Comp: SnapshotView },
  { key: 'prod', label: 'In production', take: 'Normalized source, derived wide tables, never edited by hand.', Comp: ProductionView },
];

export default function BcnfExplorer() {
  return <ConceptExplorer title="BCNF and Denormalization Explorer" views={VIEWS} />;
}