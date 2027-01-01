import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';

const COLS = ['cust_id', 'email', 'name', 'store_id'];
const ROWS = [
  { cust_id: 1, email: 'a@chai.in', name: 'Asha', store_id: 1 },
  { cust_id: 2, email: 'b@chai.in', name: 'Ravi', store_id: 1 },
  { cust_id: 3, email: 'c@chai.in', name: 'Asha', store_id: null },
];

const collisions = (cols) => {
  const seen = {};
  const bad = new Set();
  ROWS.forEach((r, i) => {
    const key = JSON.stringify(cols.map((c) => r[c]));
    if (seen[key] !== undefined) {
      bad.add(i);
      bad.add(seen[key]);
    } else seen[key] = i;
  });
  return [...bad];
};
const setLabel = (cols) => `{${cols.join(', ')}}`;

/* ---------- shared pieces ---------- */
const Tbl = ({ cols, rows, hi = [], bad = [] }) => (
  <View style={k.tbl}>
    <View style={k.tr}>
      {cols.map((c) => (
        <View key={c} style={[k.th, hi.includes(c) && { backgroundColor: C.primary }]}>
          <Text style={k.thText} numberOfLines={1}>{c}</Text>
        </View>
      ))}
    </View>
    {rows.map((r, i) => (
      <View
        key={i}
        style={[k.tr, i % 2 === 1 && { backgroundColor: C.card2 }, bad.includes(i) && { backgroundColor: '#7f1d1d' }]}
      >
        {cols.map((c) => (
          <View key={c} style={[k.td, hi.includes(c) && !bad.includes(i) && { backgroundColor: C.primary + '22' }]}>
            <Text style={k.tdText} numberOfLines={1}>
              {r[c] === null || r[c] === undefined ? 'NULL' : String(r[c])}
            </Text>
          </View>
        ))}
      </View>
    ))}
  </View>
);

const TONE = {
  ok: { bg: '#14532d', sym: '✔' },
  bad: { bg: '#7f1d1d', sym: '✘' },
  warn: { bg: '#78350f', sym: '!' },
};
const Msg = ({ tone, text }) => (
  <View style={[k.msg, { backgroundColor: TONE[tone].bg }]}>
    <Text style={k.msgText}>{TONE[tone].sym} {text}</Text>
  </View>
);

const Btn = ({ t, on, onPress }) => (
  <Pressable style={[k.btn, on && k.btnOn]} onPress={onPress}>
    <Text style={[k.btnText, on && { color: '#fff' }]}>{t}</Text>
  </Pressable>
);

const Tries = ({ tries }) => {
  const [r, setR] = useState(null);
  return (
    <View>
      <View style={k.row}>
        {tries.map((x, i) => (
          <Btn key={i} t={x.t} on={r === x} onPress={() => setR(x)} />
        ))}
      </View>
      {r ? <Msg tone={r.ok ? 'ok' : 'bad'} text={r.m} /> : <Text style={k.hint}>Tap an action to try it.</Text>}
    </View>
  );
};

/* ---------- 1. Super key ---------- */
function SuperView() {
  const [sel, setSel] = useState(['cust_id', 'name']);
  const toggle = (c) => setSel((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));
  const bad = sel.length ? collisions(sel) : [];
  const ids = bad.map((i) => ROWS[i].cust_id).join(', ');
  return (
    <View>
      <Text style={k.label}>Tap columns to build a key</Text>
      <View style={k.row}>
        {COLS.map((c) => (
          <Btn key={c} t={c} on={sel.includes(c)} onPress={() => toggle(c)} />
        ))}
      </View>
      <Tbl cols={COLS} rows={ROWS} hi={sel} bad={bad} />
      {sel.length === 0 ? (
        <Text style={k.hint}>Pick at least one column.</Text>
      ) : bad.length ? (
        <Msg tone="bad" text={`Not unique: customers ${ids} look the same.`} />
      ) : (
        <Msg tone="ok" text="Super key: every row is different. Extra columns are allowed." />
      )}
    </View>
  );
}

/* ---------- 2. Candidate key ---------- */
const SETS = [['cust_id', 'name'], ['email'], ['cust_id'], ['name']];
function CandidateView() {
  const [n, setN] = useState(0);
  const cols = SETS[n];
  const bad = collisions(cols);
  const unique = bad.length === 0;
  const tests = cols.map((c) => {
    const rest = cols.filter((x) => x !== c);
    return { c, rest, ok: rest.length > 0 && collisions(rest).length === 0 };
  });
  const extras = tests.filter((t) => t.ok).map((t) => t.c);
  return (
    <View>
      <Text style={k.label}>Pick a column set to test</Text>
      <View style={k.row}>
        {SETS.map((s, i) => (
          <Btn key={i} t={setLabel(s)} on={n === i} onPress={() => setN(i)} />
        ))}
      </View>
      <Tbl cols={COLS} rows={ROWS} hi={cols} bad={bad} />
      {!unique ? (
        <Msg tone="bad" text="Not unique, so not even a super key." />
      ) : (
        <View>
          <Text style={k.label}>Drop test: remove one column at a time</Text>
          {tests.map((t) => (
            <Text key={t.c} style={k.line}>
              Drop {t.c}:{' '}
              {t.rest.length
                ? `${setLabel(t.rest)} is ${t.ok ? 'still unique ✔' : 'not unique ✘'}`
                : 'nothing left ✘'}
            </Text>
          ))}
          {extras.length ? (
            <Msg tone="warn" text={`Super key only: ${extras.join(', ')} is extra and can be dropped.`} />
          ) : (
            <Msg tone="ok" text="Candidate key: nothing can be dropped." />
          )}
        </View>
      )}
    </View>
  );
}

/* ---------- 3. Primary key ---------- */
function PrimaryView() {
  return (
    <View>
      <View style={k.idCard}>
        <Text style={k.idTitle}>ID CARD · customers</Text>
        <Text style={k.idKey}>cust_id = PRIMARY KEY</Text>
        <Text style={k.idLine}>✔ unique   ✔ never blank   ✔ only one per table</Text>
      </View>
      <Tries
        tries={[
          { t: 'Insert id = 4', ok: true, m: 'Accepted: new, unique and not blank.' },
          { t: 'Insert id = 2', ok: false, m: 'Rejected: id 2 already exists (Violation of PRIMARY KEY constraint).' },
          { t: 'Insert id = NULL', ok: false, m: 'Rejected: a primary key can never be blank (Cannot insert the value NULL).' },
        ]}
      />
    </View>
  );
}

/* ---------- 4. Alternate key ---------- */
function AlternateView() {
  return (
    <View>
      <View style={k.row}>
        <View style={[k.idCard, { flex: 1, marginBottom: 10 }]}>
          <Text style={k.idTitle}>PRIMARY</Text>
          <Text style={k.idKey}>{'{cust_id}'}</Text>
          <Text style={k.idLine}>on the ID card</Text>
        </View>
        <View style={[k.idCard, { flex: 1, marginBottom: 10, borderColor: C.purple }]}>
          <Text style={[k.idTitle, { color: C.purple }]}>ALTERNATE</Text>
          <Text style={k.idKey}>{'{email}'}</Text>
          <Text style={k.idLine}>UNIQUE, the backup</Text>
        </View>
      </View>
      <Tries
        tries={[
          { t: 'Insert email d@chai.in', ok: true, m: 'Accepted: nobody has this email yet.' },
          { t: 'Insert email a@chai.in', ok: false, m: 'Rejected: a@chai.in is taken (Violation of UNIQUE KEY constraint).' },
        ]}
      />
    </View>
  );
}

/* ---------- 5. Composite key ---------- */
function CompositeView() {
  const [pairs, setPairs] = useState([[1, 10], [2, 10]]);
  const [msg, setMsg] = useState(null);
  const add = (s, c) => {
    if (pairs.some(([a, b]) => a === s && b === c)) {
      setMsg({ tone: 'bad', text: `Rejected: the pair (${s}, ${c}) already exists (Violation of PRIMARY KEY constraint).` });
    } else {
      setPairs([...pairs, [s, c]]);
      setMsg({ tone: 'ok', text: `Accepted: (${s}, ${c}) is a new pair. Customer ${s} may repeat with another product.` });
    }
  };
  const reset = () => {
    setPairs([[1, 10], [2, 10]]);
    setMsg(null);
  };
  return (
    <View>
      <Text style={k.label}>order_items, primary key = (cust_id, prod_id)</Text>
      <Tbl
        cols={['cust_id', 'prod_id']}
        rows={pairs.map(([a, b]) => ({ cust_id: a, prod_id: b }))}
        hi={['cust_id', 'prod_id']}
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add (1, 11)" onPress={() => add(1, 11)} />
        <Btn t="Add (3, 10)" onPress={() => add(3, 10)} />
        <Btn t="Add (1, 10)" onPress={() => add(1, 10)} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Theatre: Row C + Seat 5 = exactly one seat.</Text>}
    </View>
  );
}

/* ---------- 6. Foreign key ---------- */
function ForeignView() {
  const [kids, setKids] = useState([1, 1, null]);
  const [stores, setDepts] = useState([1, 2]);
  const [msg, setMsg] = useState(null);

  const insert = (d) => {
    if (d === null || stores.includes(d)) {
      setKids([...kids, d]);
      setMsg({ tone: 'ok', text: d === null ? 'Accepted: NULL means "no store yet". The link is optional.' : `Accepted: store ${d} exists.` });
    } else {
      setMsg({ tone: 'bad', text: `Rejected: store ${d} does not exist (INSERT conflicted with the FOREIGN KEY constraint).` });
    }
  };
  const del = (d) => {
    if (!stores.includes(d)) {
      setMsg({ tone: 'warn', text: `Store ${d} is already deleted.` });
    } else if (kids.includes(d)) {
      setMsg({ tone: 'bad', text: `Blocked: ${kids.filter((x) => x === d).length} customers still use store ${d} (DELETE conflicted with the REFERENCE constraint).` });
    } else {
      setDepts(stores.filter((x) => x !== d));
      setMsg({ tone: 'ok', text: `Deleted: nobody used store ${d}.` });
    }
  };
  const reset = () => {
    setKids([1, 1, null]);
    setDepts([1, 2]);
    setMsg(null);
  };

  return (
    <View>
      <View style={k.row}>
        <View style={{ flex: 1 }}>
          <Text style={k.label}>stores</Text>
          <Tbl cols={['store_id', 'name']} rows={stores.map((id) => ({ store_id: id, name: id === 1 ? 'Pune' : 'Eng' }))} hi={['store_id']} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={k.label}>customers</Text>
          <Tbl cols={['cust_id', 'store_id']} rows={kids.map((d, i) => ({ cust_id: i + 1, store_id: d }))} hi={['store_id']} />
        </View>
      </View>
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Insert store 2" onPress={() => insert(2)} />
        <Btn t="Insert NULL" onPress={() => insert(null)} />
        <Btn t="Insert store 99" onPress={() => insert(99)} />
        <Btn t="Delete store 1" onPress={() => del(1)} />
        <Btn t="Delete store 2" onPress={() => del(2)} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Tap an action to try it.</Text>}
    </View>
  );
}

/* ---------- 7. Surrogate vs natural ---------- */
const CHILD = [['customers', 1], ['orders', 640], ['payments', 410], ['logs', 149]];
function SurrogateView() {
  const [natural, setNatural] = useState(true);
  const rows = CHILD.map(([t, n]) => [t, natural || t === 'customers' ? n : 0]);
  const total = rows.reduce((a, [, n]) => a + n, 0);
  return (
    <View>
      <Text style={k.label}>Asha changes her email. How many rows must be updated?</Text>
      <View style={k.row}>
        <Btn t="Natural PK: email" on={natural} onPress={() => setNatural(true)} />
        <Btn t="Surrogate PK: id" on={!natural} onPress={() => setNatural(false)} />
      </View>
      {rows.map(([t, n]) => (
        <View key={t} style={{ marginBottom: 8 }}>
          <View style={k.between}>
            <Text style={k.line}>{t}</Text>
            <Text style={k.line}>{n}</Text>
          </View>
          <View style={k.barBg}>
            <View style={{ height: 8, borderRadius: 4, width: `${n ? Math.max(2, (n / 640) * 100) : 0}%`, backgroundColor: natural ? C.red : C.green }} />
          </View>
        </View>
      ))}
      <Text style={[k.big, { color: natural ? C.red : C.green }]}>{total.toLocaleString()} rows to update</Text>
      {natural ? (
        <Msg tone="bad" text="Miss one table and the link breaks." />
      ) : (
        <Msg tone="ok" text="Only the customers table changes. Every other table points to the id." />
      )}
    </View>
  );
}

/* ---------- 8. In production ---------- */
const Arrow = () => (
  <View style={{ alignItems: 'center', marginVertical: 2 }}>
    <Ionicons name="arrow-down" size={18} color={C.sub} />
  </View>
);
const Box = ({ title, lines, bad }) => (
  <View style={[k.box, bad && { borderColor: C.red, backgroundColor: '#7f1d1d33' }]}>
    <Text style={k.boxTitle}>{title}</Text>
    {lines.map((l, i) => (
      <Text key={i} style={k.boxLine}>{l}</Text>
    ))}
  </View>
);

function ProductionView() {
  const [dup, setDup] = useState(false);
  return (
    <View>
      <View style={k.row}>
        <Btn t="Normal load" on={!dup} onPress={() => setDup(false)} />
        <Btn t="Source sends customer 1 twice" on={dup} onPress={() => setDup(true)} />
      </View>
      <Box title="CRM source" lines={dup ? ['customer 1 Asha', 'customer 1 Asha (duplicate)'] : ['customer 1 Asha']} bad={dup} />
      <Arrow />
      <Box
        title="Pipeline: MERGE on business key (cust_id)"
        lines={dup ? ['No uniqueness check, so both rows load'] : ['One row per cust_id']}
      />
      <Arrow />
      <Box title="dim_customer" lines={dup ? ['key 1001 | customer 1', 'key 1002 | customer 1'] : ['key 1001 | customer 1']} bad={dup} />
      <Arrow />
      <Box
        title="Dashboard: orders JOIN dim_customer ON cust_id"
        lines={[`An order of 100 matches ${dup ? '2 rows' : '1 row'}`, `Revenue shown: ${dup ? 200 : 100}`]}
        bad={dup}
      />
      {dup ? (
        <Msg tone="bad" text="Revenue doubled! A uniqueness check on cust_id would have stopped the load." />
      ) : (
        <Msg tone="ok" text="Correct: one customer row, one match." />
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'super', label: 'Super', take: 'Any combination that is unique counts. Extras are allowed.', Comp: SuperView },
  { key: 'candidate', label: 'Candidate', take: 'The shortest unique combination: nothing can be dropped.', Comp: CandidateView },
  { key: 'primary', label: 'Primary', take: 'The one official ID: unique, never blank, one per table.', Comp: PrimaryView },
  { key: 'alternate', label: 'Alternate', take: 'A backup ID: also unique, but not the official one.', Comp: AlternateView },
  { key: 'composite', label: 'Composite', take: 'Two columns together make one identifier, like row + seat.', Comp: CompositeView },
  { key: 'foreign', label: 'Foreign', take: 'A link to another table. It must point to something real, or be blank.', Comp: ForeignView },
  { key: 'surrogate', label: 'Surrogate vs natural', take: 'Real-world values change. A meaningless ID never does.', Comp: SurrogateView },
  { key: 'prod', label: 'In production', take: 'A duplicate key upstream silently doubles numbers downstream.', Comp: ProductionView },
];

export default function KeyExplorer() {
  return <ConceptExplorer title="Key Explorer" views={VIEWS} />;
}

const k = StyleSheet.create({
  label: { color: C.sub, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  hint: { color: C.sub, marginTop: 10, fontSize: 13 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  line: { color: '#e2e8f0', fontSize: 13, marginBottom: 4 },
  between: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  barBg: { height: 8, backgroundColor: C.border, borderRadius: 4 },
  big: { fontSize: 22, fontWeight: '800', marginVertical: 10, textAlign: 'center' },

  btn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: C.card2, borderWidth: 1, borderColor: C.border },
  btnOn: { backgroundColor: C.primary, borderColor: C.primary },
  btnText: { color: C.accent, fontSize: 12, fontWeight: '700' },

  msg: { padding: 12, borderRadius: 12, marginTop: 10 },
  msgText: { color: '#fff', lineHeight: 20, fontWeight: '600' },

  tbl: { borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: C.border },
  tr: { flexDirection: 'row' },
  th: { flex: 1, padding: 8, backgroundColor: C.card2 },
  thText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  td: { flex: 1, padding: 8 },
  tdText: { color: C.text, fontSize: 12 },

  idCard: { backgroundColor: C.bg, borderRadius: 12, padding: 12, borderWidth: 1.5, borderColor: C.accent, marginBottom: 10 },
  idTitle: { color: C.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  idKey: { color: C.text, fontSize: 16, fontWeight: '800', marginTop: 4 },
  idLine: { color: C.sub, fontSize: 12, marginTop: 6 },

  box: { backgroundColor: C.bg, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.border },
  boxTitle: { color: C.accent, fontSize: 12, fontWeight: '800', marginBottom: 4 },
  boxLine: { color: '#e2e8f0', fontSize: 13, lineHeight: 19 },
});