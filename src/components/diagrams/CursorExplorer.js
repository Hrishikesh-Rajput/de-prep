import { useState } from 'react';
import { View, Text } from 'react-native';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Box } from './NormalizationExplorer';

const ORD = [
  { order_id: 101, customer_id: 1, amount: 200 },
  { order_id: 102, customer_id: 2, amount: 500 },
  { order_id: 103, customer_id: 1, amount: 300 },
  { order_id: 104, customer_id: 1, amount: 100 },
];
const label = (amount) => (amount >= 300 ? 'priority' : 'normal');

/* ---------- 1. step through ---------- */
function StepView() {
  const [step, setStep] = useState(0);
  const rows = ORD.map((o, i) => ({ order_id: o.order_id, amount: o.amount, status: i < step ? label(o.amount) : 'open' }));

  return (
    <View>
      <Box title="Loop" lines={['FETCH NEXT INTO @id, @amount', 'UPDATE that one order', 'repeat while @@FETCH_STATUS = 0']} />
      <Grid cols={['order_id', 'amount', 'status']} rows={rows} good={step ? [step - 1] : []} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="FETCH NEXT" disabled={step >= ORD.length} onPress={() => setStep(step + 1)} />
        <Btn t="Reset" onPress={() => setStep(0)} />
      </View>
      <Text style={k.hint}>
        Statements run: {step}. {step >= ORD.length ? 'No more rows: CLOSE and DEALLOCATE.' : '@@FETCH_STATUS = 0'}
      </Text>
    </View>
  );
}

/* ---------- 2. set based ---------- */
function SetView() {
  const [ran, setRan] = useState(false);
  const rows = ORD.map((o) => ({ order_id: o.order_id, amount: o.amount, status: ran ? label(o.amount) : 'open' }));

  return (
    <View>
      <Box title="One statement" lines={['UPDATE orders', "SET status = CASE WHEN amount >= 300", "  THEN 'priority' ELSE 'normal' END;"]} />
      <Grid cols={['order_id', 'amount', 'status']} rows={rows} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Run the UPDATE" onPress={() => setRan(true)} />
        <Btn t="Reset" onPress={() => setRan(false)} />
      </View>
      {ran ? <Msg tone="ok" text="1 statement changed all 4 rows. The cursor needed 4 updates plus the fetches." /> : null}
    </View>
  );
}

/* ---------- 3. running total ---------- */
function RunningView() {
  const [part, setPart] = useState(true);
  const sorted = part ? [...ORD].sort((a, b) => a.customer_id - b.customer_id || a.order_id - b.order_id) : ORD;
  const rows = sorted.map((o, i) => ({
    ...o,
    running: sorted.slice(0, i + 1).filter((x) => !part || x.customer_id === o.customer_id).reduce((s, x) => s + x.amount, 0),
  }));

  return (
    <View>
      <View style={k.row}>
        <Btn t="PARTITION BY customer_id" on={part} onPress={() => setPart(true)} />
        <Btn t="No partition" on={!part} onPress={() => setPart(false)} />
      </View>
      <Box title="Window" lines={['SUM(amount) OVER (', part ? '  PARTITION BY customer_id' : '  -- one group for everything', '  ORDER BY order_id ROWS UNBOUNDED PRECEDING)']} />
      <Grid cols={['order_id', 'customer_id', 'amount', 'running']} rows={rows} />
      <Msg tone="ok" text={part ? 'The total restarts for each customer.' : 'The total keeps growing across all orders.'} />
    </View>
  );
}

/* ---------- 4. batching ---------- */
const TOTAL = 20000;
const BATCH = 5000;

function BatchView() {
  const [batched, setBatched] = useState(true);
  const [left, setLeft] = useState(TOTAL);
  const pick = (b) => {
    setBatched(b);
    setLeft(TOTAL);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Batches of 5,000" on={batched} onPress={() => pick(true)} />
        <Btn t="One giant DELETE" on={!batched} onPress={() => pick(false)} />
      </View>
      <Box
        title="Old log rows"
        lines={['Remaining: ' + left.toLocaleString(), 'Rows locked per transaction: ' + (batched ? BATCH : TOTAL).toLocaleString()]}
        bad={!batched}
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t={batched ? 'Delete next batch' : 'Run DELETE'} disabled={left === 0} onPress={() => setLeft(batched ? left - BATCH : 0)} />
        <Btn t="Reset" onPress={() => setLeft(TOTAL)} />
      </View>
      {left === 0 ? (
        <Msg
          tone={batched ? 'ok' : 'warn'}
          text={batched ? '4 short transactions. Other users could work between them.' : '1 long transaction. Others wait, and a failure rolls back everything.'}
        />
      ) : (
        <Text style={k.hint}>Numbers are shrunk for the demo.</Text>
      )}
    </View>
  );
}

/* ---------- 5. pick a tool ---------- */
const JOBS = [
  { t: 'Give 10% to every gold customer', a: 'One UPDATE', why: 'A WHERE clause selects the set.' },
  { t: 'Difference from the previous order', a: 'LAG()', why: 'A window function reads the earlier row.' },
  { t: 'All items of an order as one text', a: 'STRING_AGG()', why: 'It is an aggregate, so no loop is needed.' },
  { t: 'Rebuild indexes on every table', a: 'A cursor', why: 'Each table needs its own command.' },
  { t: 'Purge 50 million old rows', a: 'Batched DELETE', why: 'Short transactions keep the system usable.' },
];

function PickView() {
  const [open, setOpen] = useState(null);
  return (
    <View>
      <Title t="Tap a job" />
      {JOBS.map((j, i) => (
        <View key={j.t} style={k.row}>
          <Btn t={j.t} on={open === i} onPress={() => setOpen(i)} />
        </View>
      ))}
      {open === null ? null : <Msg tone="ok" text={JOBS[open].a + ': ' + JOBS[open].why} />}
    </View>
  );
}

const VIEWS = [
  { key: 'step', label: 'Row by row', take: 'A cursor does one row per step.', Comp: StepView },
  { key: 'set', label: 'Set-based', take: 'One statement can do the work of the whole loop.', Comp: SetView },
  { key: 'running', label: 'Running total', take: 'Window functions look back without looping.', Comp: RunningView },
  { key: 'batch', label: 'Batching', take: 'Loop over chunks, not rows.', Comp: BatchView },
  { key: 'pick', label: 'Pick a tool', take: 'Think of the set first. Use a cursor last.', Comp: PickView },
];

export default function CursorExplorer() {
  return <ConceptExplorer title="Cursor Explorer" views={VIEWS} />;
}
