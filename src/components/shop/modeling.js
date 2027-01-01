// Data modeling lessons on the ChaiKart tables.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { customers, sales } from '../../data/shop';
import { Table, Flow, Sql, Story, Acts, Side, Half, Meter } from './kit';

const total = (rows, key = 'amount') => rows.reduce((sum, r) => sum + r[key], 0);

// 1. Conceptual, logical, physical
export function Stages() {
  const [stage, setStage] = useState(0);
  const names = ['Conceptual', 'Logical', 'Physical'];
  return (
    <View>
      <Story t="Kabir says: customers place orders. Turn that sentence into a database." />
      <Acts rows={[names.map((n, i) => [n, () => setStage(i), stage === i])]} />
      {stage === 0 ? <Table name="business sketch" color="#b45309" tilt="flat" cols={['thing', 'does', 'what']} rows={[{ thing: 'Customer', does: 'places', what: 'Order' }, { thing: 'Order', does: 'contains', what: 'Product' }]} /> : null}
      {stage === 1 ? (
        <Side>
          <Half><Table name="customer" cols={['column', 'key']} rows={[{ column: 'cust_id', key: 'PK' }, { column: 'name', key: '' }, { column: 'city', key: '' }]} /></Half>
          <Half><Table name="order" color="#0f766e" cols={['column', 'key']} rows={[{ column: 'order_id', key: 'PK' }, { column: 'cust_id', key: 'FK' }, { column: 'day', key: '' }]} /></Half>
        </Side>
      ) : null}
      {stage === 2 ? <Sql t={'CREATE TABLE orders (\n  order_id INT NOT NULL PRIMARY KEY,\n  cust_id  INT NOT NULL REFERENCES customers,\n  day      DATE NOT NULL\n);\nCREATE INDEX ix_orders_cust ON orders(cust_id);'} /> : null}
      <Msg tone="ok" text={['Business words only. Kabir can check this.', 'Columns and keys, with no database product chosen.', 'Data types and an index: ready to run.'][stage]} />
    </View>
  );
}

// 2. Business rules
export function Rules() {
  const [price, setPrice] = useState(10);
  const [copy, setCopy] = useState(true);
  const paid = copy ? 10 : price;
  return (
    <View>
      <Story t="Order 101 bought 5 pens at 10. Then the pen price goes up." />
      <Table name="products" color="#b45309" tilt="left" cols={['item', 'price']} rows={[{ item: 'Pen', price }]} mark={() => (price !== 10 ? 'hot' : undefined)} />
      <Flow t={copy ? 'price copied onto the line' : 'line looks the price up'} />
      <Table name="order 101 line" cols={copy ? ['item', 'qty', 'unit_price', 'amount'] : ['item', 'qty', 'amount']} rows={[{ item: 'Pen', qty: 5, unit_price: 10, amount: 5 * paid }]} mark={() => (price === 10 ? undefined : copy ? 'good' : 'bad')} />
      <Acts rows={[[['Copy the price', () => setCopy(true), copy], ['Look it up', () => setCopy(false), !copy]], [['Raise pen price', () => setPrice(12), price === 12], ['Reset', () => setPrice(10)]]]} />
      {price !== 10 ? <Msg tone={copy ? 'ok' : 'bad'} text={copy ? 'History holds: Asha paid 50 for the pens.' : 'An old order now says 60. The past was rewritten.'} /> : null}
    </View>
  );
}

// 3. Natural vs surrogate keys
export function Keys() {
  const [natural, setNatural] = useState(true);
  const [changed, setChanged] = useState(false);
  const phone = changed ? '90000' : '98220';
  const broken = natural && changed;
  return (
    <View>
      <Story t="Asha changes phone number. Do the orders still find their owner?" />
      <Table name="customers" tilt="left" cols={natural ? ['phone', 'name'] : ['cust_key', 'phone', 'name']} rows={[{ cust_key: 1, phone, name: 'Asha' }]} hot={[natural ? 'phone' : 'cust_key']} />
      <Flow t={broken ? 'no match' : 'join'} on={!broken} />
      <Table name="orders" color="#0f766e" cols={['order_id', natural ? 'phone' : 'cust_key']} rows={[101, 103].map((id) => ({ order_id: id, phone: '98220', cust_key: 1 }))} mark={() => (broken ? 'bad' : changed ? 'good' : undefined)} />
      <Acts rows={[[['Phone as key', () => { setNatural(true); setChanged(false); }, natural], ['Surrogate key', () => { setNatural(false); setChanged(false); }, !natural]], [['Change phone', () => setChanged(true), changed]]]} />
      {changed ? <Msg tone={natural ? 'bad' : 'ok'} text={natural ? 'Both orders are orphaned: they still carry the old number.' : 'The key is still 1, so nothing else had to change.'} /> : null}
    </View>
  );
}

// 4. Grain
export function Grain() {
  const [g, setG] = useState(0);
  const group = (key) => [...new Set(sales.map((r) => r[key]))].map((v) => ({ [key]: v, amount: total(sales.filter((r) => r[key] === v)) }));
  const views = [
    { name: 'one row per order line', cols: ['order_id', 'item', 'qty', 'amount'], rows: sales },
    { name: 'one row per order', cols: ['order_id', 'amount'], rows: group('order_id') },
    { name: 'one row per day', cols: ['day', 'amount'], rows: group('day') },
  ];
  const v = views[g];
  return (
    <View>
      <Story t="How many pens were sold? It depends on what one row means." />
      <Acts rows={[[['Line', () => setG(0), g === 0], ['Order', () => setG(1), g === 1], ['Day', () => setG(2), g === 2]]]} />
      <Table name={v.name} tilt="flat" cols={v.cols} rows={v.rows} mark={(r) => (r.item === 'Pen' ? 'good' : undefined)} note={'total ' + total(v.rows)} />
      <Msg tone={g === 0 ? 'ok' : 'bad'} text={g === 0 ? 'Pens: 5 + 2 = 7. The finest grain can answer it.' : 'The total is right, but the pens can no longer be counted.'} />
    </View>
  );
}

// 5. Additive and semi-additive facts
export function Facts() {
  const [kind, setKind] = useState('sold');
  const [added, setAdded] = useState(false);
  const rows = [{ day: 'Mon', sold: 5, stock: 40 }, { day: 'Tue', sold: 2, stock: 38 }];
  return (
    <View>
      <Story t="Add up two days of pens. Is the answer meaningful?" />
      <Table name="fact_pen_daily" tilt="flat" cols={['day', 'sold', 'stock']} rows={rows} hot={[kind]} />
      <Acts rows={[[['Pens sold', () => { setKind('sold'); setAdded(false); }, kind === 'sold'], ['Pens in stock', () => { setKind('stock'); setAdded(false); }, kind === 'stock']], [['Add the days', () => setAdded(true), added]]]} />
      {added ? <Msg tone={kind === 'sold' ? 'ok' : 'bad'} text={kind === 'sold' ? '5 + 2 = 7 pens sold. Additive.' : '40 + 38 = 78 pens never existed. Stock is semi-additive: take the latest, 38.'} /> : null}
    </View>
  );
}

// 6. Dimensions
export function Dimensions() {
  const [by, setBy] = useState('city');
  const keys = [...new Set(sales.map((r) => r[by]))];
  const dim = { city: 'dim_customer', item: 'dim_product', day: 'dim_date' }[by];
  return (
    <View>
      <Story t="The same sales numbers, sliced by different dimensions." />
      <Acts rows={[[['Where', () => setBy('city'), by === 'city'], ['What', () => setBy('item'), by === 'item'], ['When', () => setBy('day'), by === 'day']]]} />
      <Table name={'fact_sales joined to ' + dim} tilt="left" cols={['order_id', by, 'amount']} rows={sales} hot={[by]} />
      <Flow t={'GROUP BY ' + by} />
      <Table name="report" color="#7c3aed" cols={[by, 'amount']} rows={keys.map((v) => ({ [by]: v, amount: total(sales.filter((r) => r[by] === v)) }))} note={'total ' + total(sales)} />
      <Msg tone="ok" text="order_id stays in the fact with no table of its own: a degenerate dimension." />
    </View>
  );
}

// 7. Star vs snowflake
export function Shapes() {
  const [snow, setSnow] = useState(false);
  const [renamed, setRenamed] = useState(false);
  const cat = renamed ? 'Office' : 'Stationery';
  const products = [{ item: 'Pen', cat_id: 1, category: cat }, { item: 'Pencil', cat_id: 1, category: cat }, { item: 'Bag', cat_id: 2, category: 'Travel' }];
  return (
    <View>
      <Story t="Rename the category Stationery to Office. How many rows change?" />
      <Table name="dim_product" tilt="left" cols={snow ? ['item', 'cat_id'] : ['item', 'category']} rows={products} mark={(r) => (!snow && renamed && r.cat_id === 1 ? 'hot' : undefined)} />
      {snow ? (
        <View>
          <Flow t="one more join" />
          <Table name="dim_category" color="#0f766e" cols={['cat_id', 'category']} rows={[{ cat_id: 1, category: cat }, { cat_id: 2, category: 'Travel' }]} mark={(r) => (renamed && r.cat_id === 1 ? 'hot' : undefined)} />
        </View>
      ) : null}
      <Acts rows={[[['Star', () => { setSnow(false); setRenamed(false); }, !snow], ['Snowflake', () => { setSnow(true); setRenamed(false); }, snow]], [['Rename category', () => setRenamed(true), renamed]]]} />
      {renamed ? <Msg tone="ok" text={snow ? '1 row changed, but every report needs the extra join.' : '2 rows changed, and reports stay one join away.'} /> : null}
    </View>
  );
}

// 8. Slowly changing dimensions
export function History() {
  const [type, setType] = useState(2);
  const [moved, setMoved] = useState(false);
  const base = { cust_key: 1, city: 'Pune', previous: '-', current: 'yes' };
  let rows = [base];
  if (moved && type === 1) rows = [{ ...base, city: 'Delhi' }];
  if (moved && type === 2) rows = [{ ...base, current: 'no' }, { cust_key: 4, city: 'Delhi', previous: '-', current: 'yes' }];
  if (moved && type === 3) rows = [{ ...base, city: 'Delhi', previous: 'Pune' }];
  const saleCity = rows.find((r) => r.cust_key === 1).city;
  return (
    <View>
      <Story t="Asha bought for 250 while living in Pune, then moved to Delhi." />
      <Acts rows={[[1, 2, 3].map((t) => ['Type ' + t, () => { setType(t); setMoved(false); }, type === t])]} />
      <Table name="dim_customer: Asha" tilt="left" cols={type === 2 ? ['cust_key', 'city', 'current'] : type === 3 ? ['cust_key', 'city', 'previous'] : ['cust_key', 'city']} rows={rows} mark={(r, i) => (!moved ? undefined : i === 1 || type !== 2 ? 'new' : 'dim')} />
      <Flow t="old sale joins on cust_key 1" />
      <Table name="order 101 reports as" color="#7c3aed" cols={['order_id', 'city', 'amount']} rows={[{ order_id: 101, city: saleCity, amount: 250 }]} mark={() => (moved ? (saleCity === 'Pune' ? 'good' : 'bad') : undefined)} />
      <Acts rows={[[['Asha moves', () => setMoved(true), moved]]]} />
      {moved ? <Msg tone={type === 2 ? 'ok' : type === 3 ? 'warn' : 'bad'} text={type === 2 ? 'A new row was added. The old sale stays in Pune.' : type === 3 ? 'Pune is remembered in a column, but the join still reads Delhi.' : 'Overwritten: the Pune sale silently became a Delhi sale.'} /> : null}
    </View>
  );
}

// 9. Bridge tables and fan-out
export function Bridge() {
  const [weighted, setWeighted] = useState(false);
  const [joined, setJoined] = useState(false);
  const rows = ['Asha', 'Ravi'].map((name) => (weighted ? { name, amount: 250, weight: 0.5, credit: 125 } : { name, amount: 250, credit: 250 }));
  return (
    <View>
      <Story t="Asha and Ravi share order 101, worth 250." />
      <Table name="fact_sales" tilt="left" cols={['order_id', 'amount']} rows={[{ order_id: 101, amount: 250 }]} />
      <Flow t="join through the bridge" on={joined} />
      {joined ? <Table name="result" color="#7c3aed" cols={weighted ? ['name', 'amount', 'weight', 'credit'] : ['name', 'credit']} rows={rows} mark={() => (weighted ? 'good' : 'bad')} note={'total ' + total(rows, 'credit')} /> : null}
      <Acts rows={[[['No weights', () => setWeighted(false), !weighted], ['Weighted bridge', () => setWeighted(true), weighted]], [['Run the join', () => setJoined(true), joined]]]} />
      {joined ? <Msg tone={weighted ? 'ok' : 'bad'} text={weighted ? '125 + 125 = 250. The total is preserved.' : 'The join fanned out: 500 reported for a 250 order.'} /> : null}
    </View>
  );
}

// 10. Bus matrix
export function Bus() {
  const [n, setN] = useState(1);
  const all = [
    { process: 'Sales', date: 'yes', customer: 'yes', product: 'yes' },
    { process: 'Stock', date: 'yes', customer: '-', product: 'yes' },
    { process: 'Delivery', date: 'yes', customer: 'yes', product: '-' },
  ];
  const rows = all.slice(0, n);
  const shared = ['date', 'customer', 'product'].filter((d) => rows.filter((r) => r[d] === 'yes').length > 1);
  return (
    <View>
      <Story t="Build ChaiKart's warehouse one process at a time." />
      <Table name="bus matrix" tilt="flat" cols={['process', 'date', 'customer', 'product']} rows={rows} hot={shared} />
      <Meter t="Marts built, out of 3" value={n} max={3} tone="ok" />
      <Acts rows={[[['Add next mart', () => setN((x) => x + 1), false, n === 3], ['Start again', () => setN(1)]]]} />
      <Msg tone="ok" text={shared.length ? 'Reuse, do not rebuild: ' + shared.join(', ') + '.' : 'The first mart defines date, customer and product for the rest.'} />
    </View>
  );
}

// 11. Data Vault
export function Vault() {
  const [moved, setMoved] = useState(false);
  const sat = [{ cust_id: 1, city: 'Pune', loaded: '1 Jan' }];
  if (moved) sat.push({ cust_id: 1, city: 'Delhi', loaded: '10 Mar' });
  return (
    <View>
      <Story t="One customer, split into identity, relationship and description." />
      <Side>
        <Half><Table name="hub_customer" cols={['cust_id']} rows={customers.slice(0, 2)} /></Half>
        <Half><Table name="link_order" color="#0f766e" cols={['cust_id', 'order_id']} rows={[{ cust_id: 1, order_id: 101 }, { cust_id: 2, order_id: 102 }]} /></Half>
      </Side>
      <Table name="sat_customer" color="#b45309" cols={['cust_id', 'city', 'loaded']} rows={sat} mark={(r) => (r.city === 'Delhi' ? 'new' : undefined)} />
      <Acts rows={[[['Asha moves', () => setMoved(true), false, moved], ['Reset', () => setMoved(false)]]]} />
      {moved ? <Msg tone="ok" text="Only the satellite gained a row. Hub and link did not change." /> : null}
    </View>
  );
}

// 12. Wide table vs star
export function Wide() {
  const [wide, setWide] = useState(false);
  const [fix, setFix] = useState(false);
  const city = (r) => (r.name === 'Asha' && fix ? 'Delhi' : r.city);
  const rows = sales.map((r) => ({ ...r, city: city(r) }));
  const touched = sales.filter((r) => r.name === 'Asha').length;
  return (
    <View>
      <Story t="Correct Asha's city. Compare the work in each design." />
      {wide ? (
        <Table name="sales_wide" tilt="flat" cols={['name', 'city', 'item', 'amount']} rows={rows} mark={(r) => (fix && r.name === 'Asha' ? 'hot' : undefined)} />
      ) : (
        <Side>
          <Half><Table name="dim_customer" color="#0f766e" cols={['name', 'city']} rows={customers.slice(0, 2).map((c) => ({ name: c.name, city: city(c) }))} mark={(r) => (fix && r.name === 'Asha' ? 'hot' : undefined)} /></Half>
          <Half><Table name="fact_sales" cols={['item', 'amount']} rows={sales} /></Half>
        </Side>
      )}
      <Acts rows={[[['Star', () => { setWide(false); setFix(false); }, !wide], ['One Big Table', () => { setWide(true); setFix(false); }, wide]], [['Correct the city', () => setFix(true), fix]]]} />
      {fix ? <Msg tone={wide ? 'warn' : 'ok'} text={wide ? touched + ' rows rewritten, but readers never join.' : '1 row changed, and every report joins to find the city.'} /> : null}
    </View>
  );
}
