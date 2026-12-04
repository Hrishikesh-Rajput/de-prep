import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Title, Box } from './NormalizationExplorer';

const Gap = () => <View style={{ height: 8 }} />;

const pk = StyleSheet.create({
  row: { backgroundColor: C.card2, borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  rowOn: { borderColor: C.primary, backgroundColor: C.primary + '33' },
  text: { color: C.text, fontSize: 13, lineHeight: 18 },
  big: { color: C.text, fontSize: 34, fontWeight: '800', textAlign: 'center' },
  bigLabel: { color: C.sub, fontSize: 12, textAlign: 'center', marginTop: 2 },
  card: { flex: 1, backgroundColor: C.bg, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.border },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1 },
  chipText: { fontSize: 13, fontWeight: '800' },
});

const StateChip = ({ name, alive }) => (
  <View
    style={[
      pk.chip,
      alive ? { backgroundColor: '#14532d', borderColor: C.green } : { backgroundColor: C.card2, borderColor: C.border },
    ]}
  >
    <Text style={[pk.chipText, { color: alive ? '#fff' : C.sub }]}>{name}{alive ? '' : '  gone'}</Text>
  </View>
);

/* ---------- 1. Scope ---------- */
function ScopeView() {
  const [a, setA] = useState({ local: false, global: false, variable: false });
  const [msg, setMsg] = useState(null);
  const names = { local: '#orders', global: '##orders', variable: '@orders' };

  const create = (t) => {
    setA({ ...a, [t]: true });
    const text = {
      local: 'Session A ran CREATE TABLE #orders. It lives in tempdb and belongs to session A.',
      global: 'Session A ran CREATE TABLE ##orders. Any session can see it.',
      variable: 'Session A ran DECLARE @orders TABLE (...). It exists only inside this batch.',
    }[t];
    setMsg({ tone: 'ok', text });
  };
  const readA = (t) => {
    if (a[t]) setMsg({ tone: 'ok', text: `Session A reads ${names[t]}: rows returned.` });
    else if (t === 'variable') setMsg({ tone: 'bad', text: 'Must declare the table variable "@orders".' });
    else setMsg({ tone: 'bad', text: `Invalid object name '${names[t]}'.` });
  };
  const readB = (t) => {
    if (t === 'local') {
      setMsg({ tone: 'bad', text: "Session B: Invalid object name '#orders'. A local temp table is private to the session that made it." });
    } else if (t === 'global') {
      if (a.global) setMsg({ tone: 'ok', text: 'Session B reads ##orders: rows returned. Global temp tables are shared.' });
      else setMsg({ tone: 'bad', text: "Session B: Invalid object name '##orders'. Nobody has created it." });
    } else {
      setMsg({ tone: 'bad', text: 'Session B: Must declare the table variable "@orders". A variable never leaves its own batch.' });
    }
  };
  const endBatch = () => {
    setA({ ...a, variable: false });
    setMsg({ tone: 'warn', text: 'GO: the batch ended, so @orders is gone. #orders and ##orders are still alive.' });
  };
  const disconnect = () => {
    setA({ local: false, global: false, variable: false });
    setMsg({ tone: 'warn', text: 'Session A disconnected. All three are gone (##orders only after other sessions finish using it).' });
  };

  return (
    <View>
      <Box
        title="Session A's objects"
        lines={[
          `#orders    ${a.local ? 'alive (A only)' : 'not created'}`,
          `##orders   ${a.global ? 'alive (everyone)' : 'not created'}`,
          `@orders    ${a.variable ? 'alive (this batch only)' : 'not declared'}`,
        ]}
      />
      <Text style={k.label}>Session A</Text>
      <View style={k.row}>
        <Btn t="CREATE #orders" onPress={() => create('local')} />
        <Btn t="CREATE ##orders" onPress={() => create('global')} />
        <Btn t="DECLARE @orders" onPress={() => create('variable')} />
        <Btn t="Read #orders" onPress={() => readA('local')} />
        <Btn t="Read ##orders" onPress={() => readA('global')} />
        <Btn t="Read @orders" onPress={() => readA('variable')} />
        <Btn t="GO (end batch)" onPress={endBatch} />
        <Btn t="Disconnect A" onPress={disconnect} />
      </View>
      <Text style={k.label}>Session B (another user)</Text>
      <View style={k.row}>
        <Btn t="B reads #orders" onPress={() => readB('local')} />
        <Btn t="B reads ##orders" onPress={() => readB('global')} />
        <Btn t="B reads @orders" onPress={() => readB('variable')} />
        <Btn
          t="Reset"
          onPress={() => {
            setA({ local: false, global: false, variable: false });
            setMsg(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Create all three in session A, then try reading them as B.</Text>}
    </View>
  );
}

/* ---------- 2. Lifetime ---------- */
const NAMES = ['#a', '@d', '#b', '@c'];
const STEPS = [
  { label: 'Session connects', alive: [], tone: 'ok', text: 'Nothing exists yet.' },
  { label: 'Batch 1: CREATE #a; DECLARE @d', alive: ['#a', '@d'], tone: 'ok', text: '#a belongs to the session. @d belongs to this batch.' },
  { label: 'EXEC usp_report (it creates #b and declares @c)', alive: ['#a', '@d', '#b', '@c'], tone: 'ok', text: 'Inside the procedure, #a and @d are still visible, and the procedure makes its own #b and @c.' },
  { label: 'usp_report returns', alive: ['#a', '@d'], tone: 'warn', text: '#b and @c belonged to the procedure and are dropped when it returns.' },
  { label: 'Batch ends (GO)', alive: ['#a'], tone: 'warn', text: '@d belonged to the batch, so it is gone. #a belongs to the session and survives.' },
  { label: 'Session disconnects', alive: [], tone: 'warn', text: 'The session is over, so #a is dropped. Nothing is left in tempdb.' },
];

function LifetimeView() {
  const [n, setN] = useState(0);
  const s = STEPS[n];
  return (
    <View>
      <View style={k.row}>
        <Btn t="Back" disabled={n === 0} onPress={() => setN(n - 1)} />
        <Btn t="Next step" disabled={n === STEPS.length - 1} onPress={() => setN(n + 1)} />
        <Btn t="Restart" onPress={() => setN(0)} />
      </View>
      <Text style={k.label}>Step {n + 1} of {STEPS.length}</Text>
      <Box title={s.label} lines={['']} />
      <View style={pk.chipRow}>
        {NAMES.map((x) => (
          <StateChip key={x} name={x} alive={s.alive.includes(x)} />
        ))}
      </View>
      <Msg tone={s.tone} text={s.text} />
      <Gap />
      <Text style={k.hint}>#a = session temp table · @d = batch variable · #b = procedure temp table · @c = procedure variable</Text>
    </View>
  );
}

/* ---------- 3. Rollback ---------- */
function RollbackView() {
  const [t, setT] = useState(0);
  const [v, setV] = useState(0);
  const [tran, setTran] = useState(null);
  const [msg, setMsg] = useState(null);

  const begin = () => {
    if (tran) {
      setMsg({ tone: 'warn', text: 'A transaction is already open.' });
      return;
    }
    setTran({ t, v });
    setMsg({ tone: 'ok', text: 'BEGIN TRAN: the transaction is open. Insert some rows, then roll back or commit.' });
  };
  const insert = () => {
    setT(t + 1);
    setV(v + 1);
    setMsg({ tone: 'ok', text: 'Inserted one row into both #t and @t.' });
  };
  const rollback = () => {
    if (!tran) {
      setMsg({ tone: 'warn', text: 'There is no open transaction to roll back.' });
      return;
    }
    setT(tran.t);
    setTran(null);
    setMsg({ tone: 'warn', text: `ROLLBACK: #t went back to ${tran.t} rows. @t kept all ${v} rows, because table variables ignore rollback.` });
  };
  const commit = () => {
    if (!tran) {
      setMsg({ tone: 'warn', text: 'There is no open transaction to commit.' });
      return;
    }
    setTran(null);
    setMsg({ tone: 'ok', text: 'COMMIT: both tables keep their rows.' });
  };
  const reset = () => {
    setT(0);
    setV(0);
    setTran(null);
    setMsg(null);
  };

  return (
    <View>
      <Text style={k.label}>Transaction: {tran ? 'OPEN' : 'none (each insert saves immediately)'}</Text>
      <View style={k.row}>
        <View style={[pk.card, t !== v && { borderColor: C.orange }]}>
          <Text style={pk.big}>{t}</Text>
          <Text style={pk.bigLabel}>rows in #t (temp table)</Text>
        </View>
        <View style={[pk.card, t !== v && { borderColor: C.orange }]}>
          <Text style={pk.big}>{v}</Text>
          <Text style={pk.bigLabel}>rows in @t (table variable)</Text>
        </View>
      </View>
      <View style={k.row}>
        <Btn t="BEGIN TRAN" onPress={begin} />
        <Btn t="Insert a row into both" onPress={insert} />
        <Btn t="ROLLBACK" onPress={rollback} />
        <Btn t="COMMIT" onPress={commit} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try: BEGIN TRAN, insert twice, ROLLBACK.</Text>}
    </View>
  );
}

/* ---------- 4. Statistics ---------- */
const SIZES = [50, 5000, 500000];
const KINDS = [
  { k: 'old', t: 'Table variable (before 2019)' },
  { k: 'v19', t: 'Table variable (2019 and later)' },
  { k: 'tmp', t: '#temp table' },
];
const fmt = (x) => (x >= 1000 ? `${(x / 1000).toFixed(1)} s` : `${Math.round(x)} ms`);
const num = (n) => n.toLocaleString();

function StatsView() {
  const [kind, setKind] = useState('old');
  const [n, setN] = useState(2);
  const N = SIZES[n];
  const est = kind === 'old' ? 1 : N;
  const plan = est <= 1000 ? 'Nested loops' : 'Hash join';
  const nested = N * 0.05;
  const hash = 100 + N * 0.01;
  const ms = plan === 'Nested loops' ? nested : hash;
  const best = Math.min(nested, hash);
  const slow = ms > best * 1.5;

  return (
    <View>
      <Text style={k.label}>What holds the rows?</Text>
      <View style={k.row}>
        {KINDS.map((x) => (
          <Btn key={x.k} t={x.t} on={kind === x.k} onPress={() => setKind(x.k)} />
        ))}
      </View>
      <Text style={k.label}>How many rows?</Text>
      <View style={k.row}>
        {SIZES.map((x, i) => (
          <Btn key={x} t={num(x)} on={n === i} onPress={() => setN(i)} />
        ))}
      </View>
      <Box
        title="Optimizer"
        lines={[
          `Estimated rows: ${num(est)}`,
          `Actual rows: ${num(N)}`,
          `Plan chosen: ${plan}`,
          `Join time (illustrative): ${fmt(ms)}`,
        ]}
        bad={slow}
      />
      {slow ? (
        <Msg tone="bad" text={`Bad plan: it expected ${num(est)} row${est === 1 ? '' : 's'} but got ${num(N)}. The best plan would take ${fmt(best)}.`} />
      ) : (
        <Msg tone="ok" text={N <= 5000 && kind !== 'tmp' ? 'Fine: for a small set the guess does not hurt. This is why table variables suit small sets.' : 'Good plan: the estimate is close to the truth.'} />
      )}
      <Text style={k.hint}>Numbers are illustrative. The pattern is real: a wrong row estimate leads to a wrong join choice.</Text>
    </View>
  );
}

/* ---------- 5. Pick one ---------- */
const SCENARIOS = [
  { t: 'Hold 2 million staged rows, join them several times and add an index', a: '#temp table', why: 'It has statistics and indexes, so the optimizer plans well for large sets.' },
  { t: 'Pass a list of 20 product ids from the app to a procedure', a: 'Table variable as a table-valued parameter (READONLY)', why: 'It is the clean, typed way to pass a list. A comma string would break 1NF.' },
  { t: 'Walk an org chart: manager, then reports, then their reports', a: 'Recursive CTE', why: 'Only a CTE can recurse. Nothing needs to be stored.' },
  { t: 'Make one long SELECT readable. It is used once', a: 'CTE', why: 'A CTE gives a name to part of a query with no storage and no cleanup.' },
  { t: 'Return a small result set from a multi-statement function', a: 'Table variable', why: 'Functions cannot use #temp tables. The returned table is a table variable.' },
  { t: 'Two separate nightly jobs must share intermediate rows', a: 'Permanent staging table with a batch id', why: '##global tables collide and vanish when the creator disconnects. A real table survives restarts.' },
  { t: 'The same expensive subquery is needed 3 times inside one procedure', a: '#temp table', why: 'Compute once, store, reuse. A CTE would run the subquery three times.' },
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
      {s ? <Box title={`Use: ${s.a}`} lines={[s.why]} /> : <Text style={k.hint}>Seven real situations. One tool does not fit all.</Text>}
    </View>
  );
}

/* ---------- 6. In production: staging ---------- */
function StagingView() {
  const [perm, setPerm] = useState(false);
  const [stage, setStage] = useState(0); // 0 start, 1 loaded, 2 crashed

  const pick = (p) => {
    setPerm(p);
    setStage(0);
  };

  const stagingLines =
    stage === 0
      ? ['(empty)']
      : stage === 1
      ? perm
        ? ['stg.sales: 1,000,000 rows, batch_id = 77']
        : ['#stage: 1,000,000 rows (this session only)']
      : perm
      ? ['stg.sales: STILL THERE, 1,000,000 rows, batch_id = 77']
      : ['#stage: GONE. The session died, so tempdb dropped it.'];

  return (
    <View>
      <View style={k.row}>
        <Btn t="Temp staging (#stage)" on={!perm} onPress={() => pick(false)} />
        <Btn t="Permanent staging table" on={perm} onPress={() => pick(true)} />
      </View>
      <Box title="Source file" lines={['sales_2026-12-01.csv', '1,000,000 rows']} />
      <Gap />
      <Box title={perm ? 'Staging: permanent table' : 'Staging: temp table'} lines={stagingLines} bad={stage === 2 && !perm} />
      <Gap />
      <Box title="Target: sales (MERGE after validation)" lines={[stage === 0 ? 'waiting' : 'not loaded yet']} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Run the load" disabled={stage !== 0} onPress={() => setStage(1)} />
        <Btn t="Job crashes before MERGE" disabled={stage !== 1} onPress={() => setStage(2)} />
        <Btn t="Reset" onPress={() => setStage(0)} />
      </View>
      {stage === 2 ? (
        perm ? (
          <Msg tone="ok" text="Rerun resumes at the validate step: about 2 minutes. The staged rows are tagged batch 77, so nothing is loaded twice." />
        ) : (
          <Msg tone="bad" text="Rerun must reload and revalidate the whole file: about 30 minutes, and it needs the source file again." />
        )
      ) : (
        <Text style={k.hint}>Run the load, then crash it, in both modes.</Text>
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'scope', label: 'Scope', take: '# is private to a session, ## is shared, @ lives in one batch.', Comp: ScopeView },
  { key: 'life', label: 'Lifetime', take: 'Each object dies with the thing that created it: batch, procedure or session.', Comp: LifetimeView },
  { key: 'roll', label: 'Rollback', take: 'Temp tables roll back with the transaction. Table variables do not.', Comp: RollbackView },
  { key: 'stats', label: 'Statistics', take: 'A wrong row estimate leads to a wrong plan. Use #temp for big sets.', Comp: StatsView },
  { key: 'pick', label: 'Pick one', take: 'CTE to read, #temp to store and reuse, @variable for small sets and parameters.', Comp: PickView },
  { key: 'prod', label: 'In production', take: 'Temp tables vanish on a crash. Restartable jobs stage into a permanent table.', Comp: StagingView },
];

export default function TempExplorer() {
  return <ConceptExplorer title="Temp Storage Explorer" views={VIEWS} />;
}