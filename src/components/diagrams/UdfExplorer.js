import { useState } from 'react';
import { View, Text } from 'react-native';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Box } from './NormalizationExplorer';

const Gap = () => <View style={{ height: 8 }} />;

const ORD = [
  { order_id: 101, customer_id: 1, amount: 200 },
  { order_id: 102, customer_id: 2, amount: 500 },
  { order_id: 103, customer_id: 1, amount: 300 },
  { order_id: 104, customer_id: 1, amount: 100 },
];
const CUST = [
  { id: 1, name: 'Asha' },
  { id: 2, name: 'Ravi' },
  { id: 3, name: 'Meera' },
];

/* ---------- 1. Kinds ---------- */
const KINDS = {
  scalar: {
    label: 'Scalar',
    code: ['SELECT order_id, dbo.fn_WithTax(amount)', 'FROM orders;'],
    cols: ['order_id', 'with_tax'],
    rows: ORD.map((o) => ({ order_id: o.order_id, with_tax: (o.amount * 1.18).toFixed(2) })),
    text: 'One value per row. Fine for a few rows; check inlining for millions.',
    tone: 'warn',
  },
  inline: {
    label: 'Inline table',
    code: ['SELECT * FROM dbo.fn_CustomerOrders(1);'],
    cols: ['order_id', 'amount'],
    rows: ORD.filter((o) => o.customer_id === 1),
    text: 'A view with parameters. The optimizer folds it into your query.',
    tone: 'ok',
  },
  multi: {
    label: 'Multi-statement',
    code: ['SELECT * FROM dbo.fn_CustomerSummary();', '-- fills a table in 2 steps, then returns it'],
    cols: ['customer_id', 'total', 'band'],
    rows: [
      { customer_id: 1, total: 600, band: 'gold' },
      { customer_id: 2, total: 500, band: 'silver' },
    ],
    text: 'Works, but the optimizer guesses the row count (100). Prefer a single SELECT.',
    tone: 'warn',
  },
};

function KindsView() {
  const [kind, setKind] = useState('scalar');
  const x = KINDS[kind];
  return (
    <View>
      <View style={k.row}>
        {Object.keys(KINDS).map((key) => (
          <Btn key={key} t={KINDS[key].label} on={kind === key} onPress={() => setKind(key)} />
        ))}
      </View>
      <Box title="Call" lines={x.code} />
      <Title t="Result" />
      <Grid cols={x.cols} rows={x.rows} />
      <Msg tone={x.tone} text={x.text} />
    </View>
  );
}

/* ---------- 2. Row by row ---------- */
const SIZES = [1000, 1000000, 20000000];

function CostView() {
  const [n, setN] = useState(1000);
  const [inlined, setInlined] = useState(false);
  const calls = inlined ? 0 : n;
  const secs = inlined ? n / 10000000 : n / 100000;

  return (
    <View>
      <Text style={k.label}>Rows in the query</Text>
      <View style={k.row}>
        {SIZES.map((v) => (
          <Btn key={v} t={v.toLocaleString()} on={n === v} onPress={() => setN(v)} />
        ))}
      </View>
      <View style={k.row}>
        <Btn t="Row by row" on={!inlined} onPress={() => setInlined(false)} />
        <Btn t="Inlined (2019+)" on={inlined} onPress={() => setInlined(true)} />
      </View>
      <Box
        title="What happens"
        lines={['Separate function calls: ' + calls.toLocaleString(), 'Parallel plan possible: ' + (inlined ? 'yes' : 'no'), 'Time: about ' + (secs < 1 ? 'under 1 second' : Math.round(secs) + ' seconds')]}
        bad={!inlined && n > 1000}
      />
      <Msg
        tone={inlined || n <= 1000 ? 'ok' : 'bad'}
        text={inlined ? 'The function body became part of the query. No per-row calls.' : n <= 1000 ? 'Small input: you will not notice the per-row cost.' : 'One call per row. This is the classic slow report.'}
      />
      <Text style={k.hint}>Times are illustrative. The pattern is real.</Text>
    </View>
  );
}

/* ---------- 3. APPLY ---------- */
function ApplyView() {
  const [outer, setOuter] = useState(false);
  const rows = CUST.flatMap((c) => {
    const o = ORD.filter((x) => x.customer_id === c.id);
    if (!o.length) return outer ? [{ name: c.name, order_id: null, amount: null }] : [];
    return o.map((x) => ({ name: c.name, order_id: x.order_id, amount: x.amount }));
  });

  return (
    <View>
      <View style={k.row}>
        <Btn t="CROSS APPLY" on={!outer} onPress={() => setOuter(false)} />
        <Btn t="OUTER APPLY" on={outer} onPress={() => setOuter(true)} />
      </View>
      <Box title="Query" lines={['FROM customers c', (outer ? 'OUTER' : 'CROSS') + ' APPLY dbo.fn_CustomerOrders(c.customer_id) o']} />
      <Gap />
      <Grid cols={['name', 'order_id', 'amount']} rows={rows} good={outer ? [rows.length - 1] : []} />
      <Msg tone={outer ? 'ok' : 'warn'} text={outer ? 'Meera has no orders but stays, with NULLs (like a left join).' : 'Meera has no orders, so she disappears (like an inner join).'} />
    </View>
  );
}

/* ---------- 4. SARGability ---------- */
const DATES = ['2025-03-10', '2025-11-02', '2026-01-15', '2026-06-20', '2027-02-01'];

function SargView() {
  const [bare, setBare] = useState(false);
  const match = DATES.map((d) => d.startsWith('2026'));
  const rows = DATES.map((d, i) => ({ order_date: d, read: bare ? (match[i] ? 'yes' : 'skipped') : 'yes' }));

  return (
    <View>
      <View style={k.row}>
        <Btn t="WHERE YEAR(order_date) = 2026" on={!bare} onPress={() => setBare(false)} />
        <Btn t="WHERE order_date in a range" on={bare} onPress={() => setBare(true)} />
      </View>
      <Title t="Index on order_date (sorted)" />
      <Grid cols={['order_date', 'read']} rows={rows} good={match.map((m, i) => (m ? i : -1)).filter((i) => i >= 0)} />
      <Msg
        tone={bare ? 'ok' : 'bad'}
        text={bare ? 'Index seek: jump to 2026-01-01 and stop at 2027-01-01. Only 2 rows are read.' : 'Index scan: every row is read so YEAR() can be worked out first.'}
      />
    </View>
  );
}

/* ---------- 5. Function or procedure ---------- */
const TASKS = [
  { t: 'Add tax to a price inside SELECT', a: 'Function', why: 'A calculation used inside a query.' },
  { t: 'Move money between two accounts', a: 'Procedure', why: 'It changes data and needs a transaction.' },
  { t: 'Orders for a given customer, used in FROM', a: 'Function', why: 'An inline table-valued function.' },
  { t: 'Load a file and log any errors', a: 'Procedure', why: 'It needs TRY/CATCH and DML.' },
];

function ChooseView() {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState(null);
  const task = TASKS[i];
  const next = () => {
    setI((i + 1) % TASKS.length);
    setGuess(null);
  };

  return (
    <View>
      <Box title={'Task ' + (i + 1) + ' of ' + TASKS.length} lines={[task.t]} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Function" on={guess === 'Function'} onPress={() => setGuess('Function')} />
        <Btn t="Procedure" on={guess === 'Procedure'} onPress={() => setGuess('Procedure')} />
        <Btn t="Next task" onPress={next} />
      </View>
      {guess ? <Msg tone={guess === task.a ? 'ok' : 'bad'} text={(guess === task.a ? 'Right. ' : 'Not quite: use a ' + task.a.toLowerCase() + '. ') + task.why} /> : <Text style={k.hint}>Which one fits?</Text>}
    </View>
  );
}

const VIEWS = [
  { key: 'kinds', label: 'Kinds', take: 'Scalar returns a value. Table functions return rows. Inline is the fast one.', Comp: KindsView },
  { key: 'cost', label: 'Row by row', take: 'A scalar function can run once per row unless SQL Server inlines it.', Comp: CostView },
  { key: 'apply', label: 'APPLY', take: 'CROSS APPLY drops empty results. OUTER APPLY keeps them.', Comp: ApplyView },
  { key: 'sarg', label: 'Index use', take: 'Keep the column bare in WHERE so the index can seek.', Comp: SargView },
  { key: 'choose', label: 'Pick one', take: 'Functions calculate. Procedures act.', Comp: ChooseView },
];

export default function UdfExplorer() {
  return <ConceptExplorer title="Function Explorer" views={VIEWS} />;
}
