import { useState } from 'react';
import { View, Text } from 'react-native';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Box } from './NormalizationExplorer';

const P0 = [
  { product_id: 1, name: 'Pen', price: 10 },
  { product_id: 2, name: 'Book', price: 200 },
  { product_id: 3, name: 'Bag', price: 500 },
];
const COLS = ['product_id', 'name', 'price'];

/* ---------- 1. inserted / deleted ---------- */
const OPS = {
  insert: { label: 'INSERT Cup', del: [], ins: [{ product_id: 4, name: 'Cup', price: 80 }] },
  update: { label: 'UPDATE Pen to 15', del: [P0[0]], ins: [{ ...P0[0], price: 15 }] },
  delete: { label: 'DELETE Bag', del: [P0[2]], ins: [] },
};

const Pseudo = ({ title, rows }) => (
  <View>
    <Title t={title} />
    {rows.length ? <Grid cols={COLS} rows={rows} /> : <Text style={k.hint}>(empty)</Text>}
  </View>
);

function TablesView() {
  const [op, setOp] = useState('update');
  const x = OPS[op];
  return (
    <View>
      <View style={k.row}>
        {Object.keys(OPS).map((key) => (
          <Btn key={key} t={OPS[key].label} on={op === key} onPress={() => setOp(key)} />
        ))}
      </View>
      <Pseudo title="deleted (before)" rows={x.del} />
      <Pseudo title="inserted (after)" rows={x.ins} />
    </View>
  );
}

/* ---------- 2. one row vs set ---------- */
function SetView() {
  const [good, setGood] = useState(false);
  const [ran, setRan] = useState(false);
  const all = P0.map((p) => ({ product_id: p.product_id, old_price: p.price, new_price: p.price + 5 }));
  const audit = ran ? (good ? all : all.slice(0, 1)) : [];

  return (
    <View>
      <View style={k.row}>
        <Btn t="Trigger reads one row into variables" on={!good} onPress={() => { setGood(false); setRan(false); }} />
        <Btn t="Trigger uses the whole set" on={good} onPress={() => { setGood(true); setRan(false); }} />
      </View>
      <View style={k.row}>
        <Btn t="UPDATE products SET price = price + 5" onPress={() => setRan(true)} />
      </View>
      <Title t="price_audit" />
      {audit.length ? <Grid cols={['product_id', 'old_price', 'new_price']} rows={audit} /> : <Text style={k.hint}>(empty)</Text>}
      {ran ? (
        <Msg
          tone={good ? 'ok' : 'bad'}
          text={good ? '3 rows changed, 3 rows audited.' : '3 rows changed but only 1 audited. No error was raised. (Which row you get is not guaranteed.)'}
        />
      ) : null}
    </View>
  );
}

/* ---------- 3. rollback ---------- */
function RollbackView() {
  const [price, setPrice] = useState(200);
  const [res, setRes] = useState(null);

  const update = (next) => {
    if (next > price * 2) {
      setRes({ tone: 'bad', text: 'Trigger raised THROW. The UPDATE to ' + next + ' was rolled back. Price is still ' + price + '.' });
    } else {
      setPrice(next);
      setRes({ tone: 'ok', text: 'Rule passed. The UPDATE committed.' });
    }
  };

  return (
    <View>
      <Box title="Trigger rule" lines={['IF new price > old price * 2', "  THROW 50010, 'Price cannot more than double', 1;"]} />
      <Title t="products" />
      <Grid cols={COLS} rows={[{ ...P0[1], price }]} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Set price to 250" onPress={() => update(250)} />
        <Btn t="Set price to 5000" onPress={() => update(5000)} />
        <Btn t="Reset" onPress={() => { setPrice(200); setRes(null); }} />
      </View>
      {res ? <Msg tone={res.tone} text={res.text} /> : <Text style={k.hint}>The trigger is inside the same transaction as the update.</Text>}
    </View>
  );
}

/* ---------- 4. INSTEAD OF ---------- */
function InsteadView() {
  const [instead, setInstead] = useState(true);
  const [done, setDone] = useState(false);
  const base = P0.map((p) => ({ ...p, is_active: 1 }));
  const rows = !done ? base : instead ? base.map((p) => (p.product_id === 3 ? { ...p, is_active: 0 } : p)) : base.filter((p) => p.product_id !== 3);

  return (
    <View>
      <View style={k.row}>
        <Btn t="No trigger" on={!instead} onPress={() => { setInstead(false); setDone(false); }} />
        <Btn t="INSTEAD OF DELETE" on={instead} onPress={() => { setInstead(true); setDone(false); }} />
      </View>
      <View style={k.row}>
        <Btn t="DELETE FROM products WHERE product_id = 3" onPress={() => setDone(true)} />
        <Btn t="Reset" onPress={() => setDone(false)} />
      </View>
      <Grid cols={['product_id', 'name', 'price', 'is_active']} rows={rows} bad={done && instead ? [2] : []} />
      {done ? (
        <Msg tone={instead ? 'ok' : 'warn'} text={instead ? 'The row is kept and marked inactive: a soft delete.' : 'The row is really gone.'} />
      ) : null}
    </View>
  );
}

/* ---------- 5. alternatives ---------- */
const NEEDS = [
  { t: 'Price must be above 0', a: 'CHECK constraint', why: 'A one-row rule needs no code.' },
  { t: 'Keep every old version of a row', a: 'Temporal table', why: 'SQL Server maintains the history for you.' },
  { t: 'Send changed rows to the warehouse', a: 'Change Data Capture', why: 'It reads the log without slowing writes the way a trigger does.' },
  { t: 'Record who dropped a table', a: 'DDL trigger', why: 'Schema events are exactly what DDL triggers are for.' },
];

function AltView() {
  const [open, setOpen] = useState(null);
  return (
    <View>
      {NEEDS.map((n, i) => (
        <View key={n.t} style={k.row}>
          <Btn t={n.t} on={open === i} onPress={() => setOpen(i)} />
        </View>
      ))}
      {open === null ? <Text style={k.hint}>Tap a need to see the best tool.</Text> : <Msg tone="ok" text={'Use a ' + NEEDS[open].a + '. ' + NEEDS[open].why} />}
    </View>
  );
}

const VIEWS = [
  { key: 'tables', label: 'Before and after', take: 'deleted is the old picture, inserted is the new one.', Comp: TablesView },
  { key: 'set', label: 'Many rows', take: 'A trigger fires once per statement. Think in sets.', Comp: SetView },
  { key: 'roll', label: 'Rollback', take: 'An error in the trigger undoes the change that fired it.', Comp: RollbackView },
  { key: 'instead', label: 'INSTEAD OF', take: 'It replaces the action, for example with a soft delete.', Comp: InsteadView },
  { key: 'alt', label: 'Alternatives', take: 'Use a constraint or a built-in feature when one fits.', Comp: AltView },
];

export default function TriggerExplorer() {
  return <ConceptExplorer title="Trigger Explorer" views={VIEWS} />;
}
