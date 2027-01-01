import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Box } from './NormalizationExplorer';

const s = StyleSheet.create({
  step: { flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderRadius: 10, padding: 10, marginBottom: 6 },
  stepText: { color: '#e2e8f0', fontSize: 13, flex: 1, lineHeight: 18 },
  stepTag: { fontSize: 11, fontWeight: '800', marginLeft: 8 },
  big: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginVertical: 10 },
});

const Gap = () => <View style={{ height: 8 }} />;
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

const STEP_COLOR = { done: C.green, failed: C.red, skipped: C.sub, pending: C.border };
const STEP_BG = { done: '#14532d55', failed: '#7f1d1d88', skipped: C.card2, pending: C.card2 };
const StepRow = ({ text, state, tag }) => (
  <View style={[s.step, { borderLeftColor: STEP_COLOR[state], backgroundColor: STEP_BG[state] }]}>
    <Text style={[s.stepText, state === 'pending' || state === 'skipped' ? { color: C.sub } : null]}>{text}</Text>
    {tag ? <Text style={[s.stepTag, { color: STEP_COLOR[state] }]}>{tag}</Text> : null}
  </View>
);

/* ---------- data ---------- */
const ORD = [
  { order_id: 101, customer_id: 1, amount: 200 },
  { order_id: 102, customer_id: 2, amount: 500 },
  { order_id: 103, customer_id: 1, amount: 300 },
  { order_id: 104, customer_id: 1, amount: 100 },
];

/* ---------- 1. Basics + NOCOUNT ---------- */
function BasicsView() {
  const [cid, setCid] = useState(null);
  const [nocount, setNocount] = useState(false);
  const rows = cid ? ORD.filter((o) => o.customer_id === cid).map(({ order_id, amount }) => ({ order_id, amount })) : [];

  return (
    <View>
      <Box
        title="The saved recipe"
        lines={[
          'CREATE PROCEDURE dbo.usp_GetOrders @customer_id INT',
          'AS BEGIN',
          nocount ? '  SET NOCOUNT ON;' : '  -- NOCOUNT is off',
          '  UPDATE audit_log SET hits = hits + 1;',
          '  SELECT order_id, amount FROM orders',
          '  WHERE customer_id = @customer_id;',
          'END',
        ]}
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="SET NOCOUNT ON" on={nocount} onPress={() => setNocount(true)} />
        <Btn t="NOCOUNT off" on={!nocount} onPress={() => setNocount(false)} />
      </View>
      <View style={k.row}>
        <Btn t="EXEC ... @customer_id = 1" on={cid === 1} onPress={() => setCid(1)} />
        <Btn t="EXEC ... @customer_id = 2" on={cid === 2} onPress={() => setCid(2)} />
        <Btn t="Reset" onPress={() => setCid(null)} />
      </View>
      {cid ? (
        <View>
          <Title t={'Result set sent to the caller (customer ' + cid + ')'} />
          <Grid cols={['order_id', 'amount']} rows={rows} />
          <Gap />
          <Box
            title="Messages sent to the client"
            lines={nocount ? ['(none)'] : ['(1 row affected)   <- the UPDATE', '(' + plural(rows.length, 'row') + ' affected)   <- the SELECT']}
            bad={!nocount}
          />
          <Msg
            tone={nocount ? 'ok' : 'warn'}
            text={
              nocount
                ? 'No extra messages. In a loop of 1,000 calls that saves 2,000 messages. @@ROWCOUNT still works.'
                : 'Every statement announced itself. Harmless once, wasteful in loops, and some client libraries get confused by the extra counts.'
            }
          />
        </View>
      ) : (
        <Text style={k.hint}>Call the procedure with NOCOUNT off, then on.</Text>
      )}
    </View>
  );
}

/* ---------- 2. Parameters ---------- */
function ParamView() {
  const [cid, setCid] = useState(1);
  const [min, setMin] = useState(null);
  const [ran, setRan] = useState(false);
  const [missing, setMissing] = useState(false);

  const eff = min === null ? 0 : min;
  const rows = ORD.filter((o) => o.customer_id === cid && o.amount >= eff);
  const total = rows.reduce((a, o) => a + o.amount, 0);
  const call =
    'EXEC dbo.usp_GetOrderTotal @customer_id = ' + cid + (min === null ? '' : ', @min_amount = ' + min) + ', @total = @t OUTPUT;';

  const pick = (fn) => {
    fn();
    setRan(false);
    setMissing(false);
  };

  return (
    <View>
      <Box
        title="Procedure signature"
        lines={[
          '@customer_id INT,          -- required',
          '@min_amount  INT = 0,      -- optional (default 0)',
          '@total       INT OUTPUT    -- sends a value back',
        ]}
      />
      <Text style={[k.label, { marginTop: 10 }]}>@customer_id</Text>
      <View style={k.row}>
        {[1, 2, 3].map((c) => (
          <Btn key={c} t={String(c)} on={cid === c} onPress={() => pick(() => setCid(c))} />
        ))}
      </View>
      <Text style={k.label}>@min_amount</Text>
      <View style={k.row}>
        <Btn t="leave out (default 0)" on={min === null} onPress={() => pick(() => setMin(null))} />
        <Btn t="250" on={min === 250} onPress={() => pick(() => setMin(250))} />
      </View>
      <View style={k.row}>
        <Btn t="Run the call" onPress={() => { setRan(true); setMissing(false); }} />
        <Btn t="Forget @customer_id" onPress={() => { setMissing(true); setRan(false); }} />
      </View>

      {missing ? (
        <Msg tone="bad" text="Procedure or function 'usp_GetOrderTotal' expects parameter '@customer_id', which was not supplied." />
      ) : ran ? (
        <View>
          <Box title="The call" lines={[call]} />
          <Title t="Result rows" />
          {rows.length ? <Grid cols={['order_id', 'customer_id', 'amount']} rows={rows} /> : <Text style={k.hint}>No rows match.</Text>}
          <Text style={[s.big, { color: C.accent }]}>@t = {total}</Text>
          <Msg tone="ok" text={'The OUTPUT parameter carried the total back: ' + total + (min === null ? '. The default @min_amount = 0 was used.' : '.')} />
        </View>
      ) : (
        <Text style={k.hint}>Choose values and run the call.</Text>
      )}
    </View>
  );
}

/* ---------- 3. Return codes ---------- */
const ST0 = [
  { order_id: 101, status: 'open' },
  { order_id: 102, status: 'shipped' },
  { order_id: 103, status: 'open' },
];

function ReturnView() {
  const [rows, setRows] = useState(ST0);
  const [res, setRes] = useState(null);

  const cancel = (id) => {
    const r = rows.find((x) => x.order_id === id);
    let rc;
    let text;
    if (!r) {
      rc = -1;
      text = 'Order not found.';
    } else if (r.status === 'shipped') {
      rc = -2;
      text = 'Already shipped: too late to cancel.';
    } else if (r.status === 'cancelled') {
      rc = -3;
      text = 'Already cancelled.';
    } else {
      rc = 0;
      text = 'Cancelled.';
      setRows(rows.map((x) => (x.order_id === id ? { ...x, status: 'cancelled' } : x)));
    }
    setRes({ id, rc, text });
  };

  return (
    <View>
      <Title t="orders" />
      <Grid cols={['order_id', 'status']} rows={rows} colors={{ status: C.primary }} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Cancel order 101" onPress={() => cancel(101)} />
        <Btn t="Cancel order 102" onPress={() => cancel(102)} />
        <Btn t="Cancel order 999" onPress={() => cancel(999)} />
        <Btn t="Reset" onPress={() => { setRows(ST0); setRes(null); }} />
      </View>
      {res ? (
        <View>
          <Box title="Caller code" lines={['EXEC @rc = dbo.usp_CancelOrder @order_id = ' + res.id + ';', 'IF @rc <> 0 -> handle the problem']} />
          <Text style={[s.big, { color: res.rc === 0 ? C.green : C.red }]}>@rc = {res.rc}</Text>
          <Msg tone={res.rc === 0 ? 'ok' : 'bad'} text={res.text} />
        </View>
      ) : (
        <Text style={k.hint}>Cancel 101 twice to see code -3.</Text>
      )}
      <Gap />
      <Box
        title="Three ways to hand things back"
        lines={['RETURN: one integer status (0 = success)', 'OUTPUT: single values, like a total or a new id', 'Result set: rows for a list or report']}
      />
    </View>
  );
}

/* ---------- 4. TRY / CATCH ---------- */
const SCEN = {
  ok: { label: 'No error', failAt: 0 },
  div: { label: 'Step 2 divides by zero', failAt: 2, num: 8134, msg: 'Divide by zero error encountered.' },
  chk: { label: 'Step 2 breaks a CHECK', failAt: 2, num: 547, msg: 'The UPDATE statement conflicted with the CHECK constraint "CK_stock_qty".' },
};
const TSTEPS = ["INSERT INTO import_log (note) VALUES ('start')", "UPDATE stock SET qty = qty - 5 WHERE item = 'Pen'", "INSERT INTO shipments (item, qty) VALUES ('Pen', 5)"];

function TryCatchView() {
  const [sc, setSc] = useState('div');
  const [rethrow, setRethrow] = useState(true);
  const S = SCEN[sc];

  const state = (i) => {
    if (!S.failAt) return 'done';
    if (i + 1 < S.failAt) return 'done';
    if (i + 1 === S.failAt) return 'failed';
    return 'skipped';
  };
  const tag = (i) => ({ done: 'ran', failed: 'FAILED', skipped: 'skipped', pending: '' }[state(i)]);

  return (
    <View>
      <View style={k.row}>
        {Object.keys(SCEN).map((x) => (
          <Btn key={x} t={SCEN[x].label} on={sc === x} onPress={() => setSc(x)} />
        ))}
      </View>
      <View style={k.row}>
        <Btn t="CATCH ends with THROW" on={rethrow} onPress={() => setRethrow(true)} />
        <Btn t="CATCH swallows the error" on={!rethrow} onPress={() => setRethrow(false)} />
      </View>

      <Title t="BEGIN TRY" />
      {TSTEPS.map((t, i) => (
        <StepRow key={i} text={(i + 1) + '. ' + t} state={state(i)} tag={tag(i)} />
      ))}

      {S.failAt ? (
        <View>
          <Title t="BEGIN CATCH (runs because step 2 failed)" />
          <Box
            title="Inside CATCH"
            lines={[
              'ERROR_NUMBER()  = ' + S.num,
              'ERROR_MESSAGE() = ' + S.msg,
              'INSERT INTO error_log ...   (error recorded)',
              rethrow ? 'THROW;   (re-raises the original error)' : '(nothing more: the error is swallowed)',
            ]}
          />
        </View>
      ) : null}

      {!S.failAt ? (
        <Msg tone="ok" text="All 3 steps ran. CATCH never executed. The caller sees success (return 0)." />
      ) : rethrow ? (
        <Msg tone="ok" text={'The caller receives error ' + S.num + '. The job is marked failed and someone is alerted. That is the right outcome. Step 1 stays saved unless a transaction wraps the steps (next view).'} />
      ) : (
        <Msg tone="bad" text="The caller sees SUCCESS, even though step 2 failed and step 3 never ran. This silent failure is how bad data reaches reports." />
      )}
    </View>
  );
}

/* ---------- 5. Transactions ---------- */
const ACC0 = [
  { account_id: 1, owner: 'Asha', balance: 1000 },
  { account_id: 2, owner: 'Ravi', balance: 500 },
];

function TranView() {
  const [tran, setTran] = useState(true);
  const [acc, setAcc] = useState(ACC0);
  const [msg, setMsg] = useState(null);
  const sum = acc[0].balance + acc[1].balance;

  const transfer = (amount, crash) => {
    const a = acc[0].balance;
    const b = acc[1].balance;
    if (a - amount < 0) {
      setMsg({ tone: 'warn', text: 'The debit would make Asha\'s balance negative and broke CHECK (balance >= 0). The statement failed' + (tran ? ', the transaction rolled back.' : '.') + ' Nothing changed.' });
    } else if (crash) {
      if (tran) {
        setMsg({ tone: 'ok', text: 'Error after the debit. ROLLBACK undid it. Balances are unchanged.' });
      } else {
        setAcc([{ ...acc[0], balance: a - amount }, acc[1]]);
        setMsg({ tone: 'bad', text: 'Error after the debit, with no transaction to undo it. ' + amount + ' vanished: Asha lost it and Ravi never got it.' });
      }
    } else {
      setAcc([{ ...acc[0], balance: a - amount }, { ...acc[1], balance: b + amount }]);
      setMsg({ tone: 'ok', text: 'Debit and credit both done' + (tran ? ' (COMMIT)' : '') + '. The total is unchanged.' });
    }
  };

  const code = tran
    ? ['SET XACT_ABORT ON;', 'BEGIN TRY', '  BEGIN TRAN;', '    UPDATE accounts ... balance - @amount', '    UPDATE accounts ... balance + @amount', '  COMMIT;', 'END TRY', 'BEGIN CATCH', '  IF @@TRANCOUNT > 0 ROLLBACK;', '  THROW;', 'END CATCH']
    : ['UPDATE accounts ... balance - @amount', 'UPDATE accounts ... balance + @amount', '-- no transaction, no TRY/CATCH'];

  return (
    <View>
      <View style={k.row}>
        <Btn t="With transaction" on={tran} onPress={() => { setTran(true); setAcc(ACC0); setMsg(null); }} />
        <Btn t="No transaction" on={!tran} onPress={() => { setTran(false); setAcc(ACC0); setMsg(null); }} />
      </View>
      <Box title="usp_Transfer (Asha to Ravi)" lines={code} />
      <Gap />
      <Title t="accounts" />
      <Grid cols={['account_id', 'owner', 'balance']} rows={acc} colors={{ balance: C.primary }} bad={sum !== 1500 ? [0, 1] : []} />
      <Text style={[s.big, { color: sum === 1500 ? C.green : C.red }]}>Total in the bank: {sum} (should be 1500)</Text>
      <View style={k.row}>
        <Btn t="Transfer 300" onPress={() => transfer(300, false)} />
        <Btn t="Transfer 300, crash after the debit" onPress={() => transfer(300, true)} />
        <Btn t="Transfer 5000" onPress={() => transfer(5000, false)} />
        <Btn t="Reset" onPress={() => { setAcc(ACC0); setMsg(null); }} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Run the crash in both modes.</Text>}
    </View>
  );
}

/* ---------- 6. Dynamic SQL ---------- */
const CUST = [
  { id: 1, name: 'Asha', city: 'Pune' },
  { id: 2, name: 'Ravi', city: 'Mumbai' },
  { id: 3, name: 'Meera', city: 'Pune' },
];
const INPUTS = [
  { k: 'asha', label: 'Asha', v: 'Asha' },
  { k: 'inj', label: "x' OR '1'='1", v: "x' OR '1'='1" },
  { k: 'drop', label: "x'; DROP TABLE customers; --", v: "x'; DROP TABLE customers; --" },
];

function DynView() {
  const [safe, setSafe] = useState(false);
  const [inp, setInp] = useState(INPUTS[0]);

  const sqlText = safe
    ? 'SELECT * FROM customers WHERE name = @name'
    : "SELECT * FROM customers WHERE name = '" + inp.v + "'";

  let rows;
  let tone;
  let text;
  if (safe) {
    rows = CUST.filter((c) => c.name === inp.v);
    tone = rows.length ? 'ok' : 'ok';
    text = rows.length
      ? 'Works as intended: one customer.'
      : 'The input stayed a plain value. No customer has that exact name, so 0 rows. Nothing was run as code.';
  } else if (inp.k === 'asha') {
    rows = CUST.filter((c) => c.name === 'Asha');
    tone = 'ok';
    text = 'Honest input, honest result. The danger only shows when the input is hostile.';
  } else if (inp.k === 'inj') {
    rows = CUST;
    tone = 'bad';
    text = 'The input rewrote the WHERE clause (OR 1=1 is always true). Every customer leaked.';
  } else {
    rows = [];
    tone = 'bad';
    text = 'The input closed the string and ran a second statement: DROP TABLE customers. (Illustrative: the table would be gone.)';
  }

  return (
    <View>
      <View style={k.row}>
        <Btn t="Glue into the string (EXEC)" on={!safe} onPress={() => setSafe(false)} />
        <Btn t="sp_executesql with a parameter" on={safe} onPress={() => setSafe(true)} />
      </View>
      <Text style={k.label}>The user types:</Text>
      <View style={k.row}>
        {INPUTS.map((x) => (
          <Btn key={x.k} t={x.label} on={inp.k === x.k} onPress={() => setInp(x)} />
        ))}
      </View>
      <Box
        title={safe ? 'What runs (the value travels separately)' : 'The SQL string that runs'}
        lines={safe ? [sqlText, "@name = '" + inp.v + "'"] : [sqlText]}
        bad={!safe && tone === 'bad'}
      />
      <Gap />
      {rows.length ? <Grid cols={['id', 'name', 'city']} rows={rows} bad={!safe && tone === 'bad' ? rows.map((_, i) => i) : []} /> : <Text style={k.hint}>0 rows returned.</Text>}
      <Msg tone={tone} text={text} />
      <Gap />
      <Box title="Names cannot be parameters" lines={['For table or column names:', '  1. check against an allowlist', '  2. wrap with QUOTENAME(@col)']} />
    </View>
  );
}

/* ---------- 7. Parameter sniffing ---------- */
const CUSTS = [
  { id: 1, rows: 10 },
  { id: 2, rows: 900000 },
];
const bestPlan = (rows) => (rows < 50000 ? 'seek' : 'scan');
const planMs = (p, rows) => (p === 'seek' ? rows * 0.05 : 2000);
const fmt = (ms) => (ms >= 1000 ? (ms / 1000).toFixed(ms >= 10000 ? 0 : 1) + ' s' : (ms < 10 ? ms.toFixed(1) : String(Math.round(ms))) + ' ms');
const PLAN_NAME = { seek: 'Index seek + key lookups', scan: 'Full table scan' };

function SniffView() {
  const [plan, setPlan] = useState(null);
  const [recompile, setRecompile] = useState(false);
  const [log, setLog] = useState(null);

  const run = (c) => {
    const use = recompile ? bestPlan(c.rows) : plan || bestPlan(c.rows);
    if (!recompile && !plan) setPlan(use);
    setLog({ c, use, ms: planMs(use, c.rows), bestMs: planMs(bestPlan(c.rows), c.rows), reused: !recompile && !!plan });
  };
  const slow = log && log.ms > log.bestMs * 1.5;

  return (
    <View>
      <Text style={k.label}>orders has 1,000,000 rows. Customer 1 has 10. Customer 2 has 900,000.</Text>
      <View style={k.row}>
        <Btn t="Normal" on={!recompile} onPress={() => { setRecompile(false); setLog(null); }} />
        <Btn t="OPTION (RECOMPILE)" on={recompile} onPress={() => { setRecompile(true); setLog(null); }} />
      </View>
      <Box
        title="Plan cache"
        lines={recompile ? ['A fresh plan is built on every call.'] : plan ? ['Cached: ' + PLAN_NAME[plan]] : ['(empty)']}
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="EXEC @customer_id = 1" onPress={() => run(CUSTS[0])} />
        <Btn t="EXEC @customer_id = 2" onPress={() => run(CUSTS[1])} />
        <Btn t="Clear the plan cache" onPress={() => { setPlan(null); setLog(null); }} />
      </View>
      {log ? (
        <View>
          <Box
            title={'Customer ' + log.c.id + ' (' + log.c.rows.toLocaleString() + ' rows)'}
            lines={['Plan used: ' + PLAN_NAME[log.use] + (log.reused ? ' (reused from the cache)' : ' (built for this call)'), 'Time: ' + fmt(log.ms), 'Best plan would take: ' + fmt(log.bestMs)]}
            bad={slow}
          />
          {slow ? (
            <Msg tone="bad" text={'Slow: the cached plan was built for a different value. It takes ' + fmt(log.ms) + ' instead of ' + fmt(log.bestMs) + '.'} />
          ) : (
            <Msg tone="ok" text={log.reused ? 'Fast: the cached plan happens to suit this value too.' : 'Fast: the plan fits this value.'} />
          )}
        </View>
      ) : (
        <Text style={k.hint}>Clear the cache, call customer 1, then customer 2. Then try the other order.</Text>
      )}
      <Text style={k.hint}>Times are illustrative. The pattern is real.</Text>
    </View>
  );
}

/* ---------- 8. In production ---------- */
const PSTEPS = [
  'Orchestrator (ADF, Airflow, Databricks job) calls the procedure: EXEC usp_LoadSales @batch_id = 77',
  'Stage: load the file rows into stg.sales (batch 77)',
  'Validate: row counts, nulls, duplicate keys',
  'MERGE into sales inside one transaction',
  'Write the run log and RETURN 0',
];

function ProdView() {
  const [fail, setFail] = useState(false);
  const [p, setP] = useState(0);
  const last = fail ? 4 : 5;

  const stat = (i) => {
    if (fail && i === 2) return p > 2 ? 'failed' : 'pending';
    if (fail && i > 2) return p > 2 ? 'skipped' : 'pending';
    return i < p ? 'done' : 'pending';
  };
  const tagOf = (st) => ({ done: 'done', failed: 'FAILED', skipped: 'not run', pending: '' }[st]);
  const pick = (f) => {
    setFail(f);
    setP(0);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Everything works" on={!fail} onPress={() => pick(false)} />
        <Btn t="Validation fails" on={fail} onPress={() => pick(true)} />
      </View>
      {PSTEPS.map((t, i) => (
        <StepRow key={i} text={(i + 1) + '. ' + t} state={stat(i)} tag={tagOf(stat(i))} />
      ))}
      {fail && p >= 4 ? <StepRow text="CATCH: ROLLBACK, write the error to error_log, THROW" state="done" tag="ran" /> : null}
      <View style={[k.row, { marginTop: 6 }]}>
        <Btn t="Next step" disabled={p >= last} onPress={() => setP(p + 1)} />
        <Btn t="Restart" onPress={() => setP(0)} />
      </View>
      {p >= last ? (
        fail ? (
          <Msg tone="ok" text="The orchestrator receives the error: the run is marked FAILED and an alert goes out. The target table is untouched (rolled back). Staged rows stay under batch 77, and rerunning with the same batch id is safe." />
        ) : (
          <Msg tone="ok" text="RETURN 0: the run is marked successful. 1,000,000 rows loaded, and the log row records batch 77." />
        )
      ) : (
        <Text style={k.hint}>Step {p} of {last}. Press Next step.</Text>
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'basics', label: 'Call & NOCOUNT', take: 'A procedure is a saved recipe. SET NOCOUNT ON stops the "rows affected" chatter.', Comp: BasicsView },
  { key: 'params', label: 'Parameters', take: 'Required, default and OUTPUT parameters. Always call by name.', Comp: ParamView },
  { key: 'return', label: 'Return codes', take: 'RETURN is a status code. Data goes back by OUTPUT or a result set.', Comp: ReturnView },
  { key: 'trycatch', label: 'TRY/CATCH', take: 'Log the error, then THROW. A swallowed error looks like success.', Comp: TryCatchView },
  { key: 'tran', label: 'Transaction', take: 'All or nothing. Without a transaction, a crash can lose money.', Comp: TranView },
  { key: 'dyn', label: 'Dynamic SQL', take: 'Values go in parameters. Names go through an allowlist and QUOTENAME.', Comp: DynView },
  { key: 'sniff', label: 'Sniffing', take: 'The first parameter values shape the cached plan for everyone.', Comp: SniffView },
  { key: 'prod', label: 'In production', take: 'Orchestrators call procedures that stage, validate, merge and report back.', Comp: ProdView },
];

export default function ProcExplorer() {
  return <ConceptExplorer title="Stored Procedure Explorer" views={VIEWS} />;
}