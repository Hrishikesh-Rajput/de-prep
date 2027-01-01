import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Title, Legend, Box } from './NormalizationExplorer';

const p = StyleSheet.create({
  th: { flex: 1, padding: 6 },
  thText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  td: { flex: 1, padding: 6 },
  tdText: { color: C.text, fontSize: 11 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: C.card2, borderWidth: 1, borderColor: C.border },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { color: C.accent, fontSize: 12, fontWeight: '700' },
  mono: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: 12, lineHeight: 18 },
});

const show = (v) => (v === null || v === undefined ? 'NULL' : String(v));
const Gap = () => <View style={{ height: 8 }} />;

const PickGrid = ({ cols, rows, picked = null, linked = [], onPick, colors = {} }) => (
  <View style={k.tbl}>
    <View style={k.tr}>
      {cols.map((c) => (
        <View key={c} style={[p.th, { backgroundColor: colors[c] || C.card2 }]}>
          <Text style={p.thText} numberOfLines={1}>{c}</Text>
        </View>
      ))}
    </View>
    {rows.map((r, i) => (
      <Pressable
        key={i}
        disabled={!onPick}
        onPress={() => onPick && onPick(i)}
        style={[
          k.tr,
          i % 2 === 1 && { backgroundColor: C.card2 },
          linked.includes(i) && { backgroundColor: '#14532d' },
          picked === i && { backgroundColor: C.primary },
        ]}
      >
        {cols.map((c) => (
          <View key={c} style={p.td}>
            <Text style={p.tdText} numberOfLines={1}>{show(r[c])}</Text>
          </View>
        ))}
      </Pressable>
    ))}
  </View>
);

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- reusable: tap a row, see its links (1:1 and 1:N) ---------- */
function LinkView({ leftTitle, leftCols, left, leftKey, leftLabel, rightTitle, rightCols, right, fkCol, nounLeft, nounRight }) {
  const [sel, setSel] = useState(null);
  let linkedL = [];
  let linkedR = [];
  let text = null;

  if (sel && sel.side === 'L' && left[sel.i]) {
    const key = left[sel.i][leftKey];
    linkedR = right.map((r, i) => (r[fkCol] === key ? i : -1)).filter((i) => i >= 0);
    text = `${left[sel.i][leftLabel]} has ${plural(linkedR.length, nounRight)}.`;
  } else if (sel && sel.side === 'R' && right[sel.i]) {
    const key = right[sel.i][fkCol];
    linkedL = left.map((r, i) => (key !== null && r[leftKey] === key ? i : -1)).filter((i) => i >= 0);
    text = linkedL.length
      ? `This ${nounRight} belongs to ${left[linkedL[0]][leftLabel]}.`
      : `This ${nounRight} has no ${nounLeft}: the link is empty (NULL).`;
  }

  return (
    <View>
      <Legend items={[[C.primary, 'tapped row'], [C.green, 'linked rows']]} />
      <Title t={leftTitle} />
      <PickGrid
        cols={leftCols}
        rows={left}
        colors={{ [leftKey]: C.primary }}
        picked={sel && sel.side === 'L' ? sel.i : null}
        linked={linkedL}
        onPick={(i) => setSel({ side: 'L', i })}
      />
      <Title t={rightTitle} />
      <PickGrid
        cols={rightCols}
        rows={right}
        colors={{ [fkCol]: C.orange }}
        picked={sel && sel.side === 'R' ? sel.i : null}
        linked={linkedR}
        onPick={(i) => setSel({ side: 'R', i })}
      />
      {text ? <Msg tone="ok" text={text} /> : <Text style={k.hint}>Tap any row to see what it links to.</Text>}
    </View>
  );
}

/* ---------- data ---------- */
const CUSTOMERS = [
  { cust_id: 1, name: 'Asha' },
  { cust_id: 2, name: 'Ravi' },
  { cust_id: 3, name: 'Meera' },
];
const COURSES = [
  { prod_id: 10, title: 'Pen' },
  { prod_id: 11, title: 'Bag' },
];

/* ---------- 1. Entities and attributes ---------- */
const ATTRS = [
  { k: 'cust_id', kind: 'Key attribute', tone: 'ok', text: 'cust_id identifies the customer. It becomes the PRIMARY KEY.' },
  { k: 'name', kind: 'Simple', tone: 'ok', text: 'name is a plain value. One column: name.' },
  { k: 'email', kind: 'Simple, unique', tone: 'ok', text: 'email is a plain value that must be unique. One column with a UNIQUE constraint (an alternate key).' },
  { k: 'address', kind: 'Composite', tone: 'warn', text: 'address has parts (street, city, pin). Store the parts as separate columns so you can filter by city.' },
  { k: 'phones', kind: 'Multi-valued', tone: 'bad', text: 'A customer can have many phone numbers. Do not store "999, 888" in one cell (breaks 1NF). Make a table customer_phones(cust_id, phone).' },
  { k: 'age', kind: 'Derived', tone: 'warn', text: 'age can be calculated from birth_date. Store birth_date, not age. A stored age goes stale every year.' },
];

function EntityView() {
  const [sel, setSel] = useState(null);
  const a = ATTRS.find((x) => x.k === sel);
  return (
    <View>
      <Title t="Entity: Customer. Tap an attribute." />
      <View style={k.row}>
        {ATTRS.map((x) => (
          <Pressable key={x.k} style={[p.chip, sel === x.k && p.chipOn]} onPress={() => setSel(x.k)}>
            <Text style={[p.chipText, sel === x.k && { color: '#fff' }]}>{x.k}</Text>
          </Pressable>
        ))}
      </View>
      {a ? <Msg tone={a.tone} text={`${a.kind}: ${a.text}`} /> : <Text style={k.hint}>Each kind of attribute is stored differently.</Text>}
      <Gap />
      <Box
        title="Becomes these tables"
        lines={[
          'customers(cust_id PK, name, email UNIQUE,',
          '         street, city, pin, birth_date)',
          'customer_phones(cust_id FK, phone)',
        ]}
      />
    </View>
  );
}

/* ---------- 2. One to one ---------- */
const PASS0 = [
  { card_no: 'P-111', cust_id: 1 },
  { card_no: 'P-222', cust_id: 2 },
];

function OneToOneView() {
  const [uniq, setUniq] = useState(true);
  const [pass, setPass] = useState(PASS0);
  const [msg, setMsg] = useState(null);

  const pickMode = (u) => {
    setUniq(u);
    setPass(PASS0);
    setMsg(null);
  };
  const addSecond = () => {
    if (uniq && pass.some((x) => x.cust_id === 1)) {
      setMsg({ tone: 'bad', text: 'Rejected: Asha already has a loyalty card. UNIQUE on cust_id allows only one row per customer.' });
    } else {
      setPass([...pass, { card_no: `P-${300 + pass.length + 1}`, cust_id: 1 }]);
      setMsg({ tone: 'warn', text: 'Accepted: without UNIQUE, Asha now has 2 loyalty_cards. This is really a 1:N relationship.' });
    }
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="UNIQUE on" on={uniq} onPress={() => pickMode(true)} />
        <Btn t="UNIQUE off" on={!uniq} onPress={() => pickMode(false)} />
      </View>
      <View style={k.rule}>
        <Text style={p.mono}>{uniq ? 'loyalty_cards.cust_id  NOT NULL UNIQUE  → customers' : 'loyalty_cards.cust_id  NOT NULL  → customers'}</Text>
      </View>
      <LinkView
        leftTitle="customers"
        leftCols={['cust_id', 'name']}
        left={CUSTOMERS}
        leftKey="cust_id"
        leftLabel="name"
        rightTitle="loyalty_cards"
        rightCols={['card_no', 'cust_id']}
        right={pass}
        fkCol="cust_id"
        nounLeft="customer"
        nounRight="loyalty card"
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Give Asha a 2nd loyalty card" onPress={addSecond} />
        <Btn t="Reset" onPress={() => pickMode(uniq)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Meera has no loyalty card. That is allowed: the link is optional.</Text>}
    </View>
  );
}

/* ---------- 3. One to many ---------- */
const DEPTS = [
  { store_id: 1, name: 'Pune' },
  { store_id: 2, name: 'Mumbai' },
  { store_id: 3, name: 'Delhi' },
];
const KIDS0 = [
  { cust_id: 1, name: 'Asha', store_id: 1 },
  { cust_id: 2, name: 'Ravi', store_id: 1 },
  { cust_id: 3, name: 'Meera', store_id: 2 },
];

function OneToManyView() {
  const [kids, setKids] = useState(KIDS0);
  const [msg, setMsg] = useState(null);

  const add = () => {
    const n = kids.length + 1;
    setKids([...kids, { cust_id: n, name: `New${n}`, store_id: 1 }]);
    setMsg({ tone: 'ok', text: 'Accepted: the Pune store simply gets one more customer. The parent row does not change.' });
  };
  const move = () => {
    setKids(kids.map((x) => (x.name === 'Meera' ? { ...x, store_id: 1 } : x)));
    setMsg({ tone: 'ok', text: 'Meera switched to Pune. A child can change parent: just update its store_id.' });
  };
  const two = () =>
    setMsg({ tone: 'bad', text: 'Impossible: a customer row has one store_id cell, so it holds one store. The "one" side is protected by the design.' });

  return (
    <View>
      <View style={k.rule}>
        <Text style={p.mono}>customers.store_id → stores.store_id{'\n'}(the FK lives on the MANY side)</Text>
      </View>
      <LinkView
        leftTitle="stores (one)"
        leftCols={['store_id', 'name']}
        left={DEPTS}
        leftKey="store_id"
        leftLabel="name"
        rightTitle="customers (many)"
        rightCols={['cust_id', 'name', 'store_id']}
        right={kids}
        fkCol="store_id"
        nounLeft="store"
        nounRight="customer"
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add a customer to Pune" onPress={add} />
        <Btn t="Move Meera to Pune" onPress={move} />
        <Btn t="Put Asha in 2 stores" onPress={two} />
        <Btn
          t="Reset"
          onPress={() => {
            setKids(KIDS0);
            setMsg(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>The Delhi store has no customers yet. That is fine.</Text>}
    </View>
  );
}

/* ---------- 4. Many to many ---------- */
const ENR0 = [
  { cust_id: 1, prod_id: 10 },
  { cust_id: 1, prod_id: 11 },
  { cust_id: 2, prod_id: 10 },
];

function ManyToManyView() {
  const [enr, setEnr] = useState(ENR0);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState(null);

  let sIdx = [];
  let cIdx = [];
  let eIdx = [];
  let text = null;

  if (sel && sel.side === 'S') {
    const id = CUSTOMERS[sel.i].cust_id;
    eIdx = enr.map((e, i) => (e.cust_id === id ? i : -1)).filter((i) => i >= 0);
    cIdx = COURSES.map((c, i) => (eIdx.some((j) => enr[j].prod_id === c.prod_id) ? i : -1)).filter((i) => i >= 0);
    text = `${CUSTOMERS[sel.i].name} takes ${plural(cIdx.length, 'product')}.`;
  } else if (sel && sel.side === 'C') {
    const id = COURSES[sel.i].prod_id;
    eIdx = enr.map((e, i) => (e.prod_id === id ? i : -1)).filter((i) => i >= 0);
    sIdx = CUSTOMERS.map((s, i) => (eIdx.some((j) => enr[j].cust_id === s.cust_id) ? i : -1)).filter((i) => i >= 0);
    text = `${COURSES[sel.i].title} has ${plural(sIdx.length, 'customer')}.`;
  }

  const buy = (s, c) => {
    if (enr.some((e) => e.cust_id === s && e.prod_id === c)) {
      setMsg({ tone: 'bad', text: `Rejected: the pair (${s}, ${c}) already exists (Violation of PRIMARY KEY constraint). Same customer, same product, only once.` });
    } else {
      setEnr([...enr, { cust_id: s, prod_id: c }]);
      setMsg({ tone: 'ok', text: `Accepted: new pair (${s}, ${c}). Both the customer and the product stay as they were.` });
    }
  };
  const remove = () => {
    setEnr(enr.filter((e) => !(e.cust_id === 2 && e.prod_id === 10)));
    setMsg({ tone: 'ok', text: 'Removed: only the link row is deleted. Ravi and the Pen product both stay.' });
  };

  return (
    <View>
      <Legend items={[[C.primary, 'tapped row'], [C.green, 'linked rows']]} />
      <Title t="customers" />
      <PickGrid
        cols={['cust_id', 'name']}
        rows={CUSTOMERS}
        colors={{ cust_id: C.primary }}
        picked={sel && sel.side === 'S' ? sel.i : null}
        linked={sIdx}
        onPick={(i) => setSel({ side: 'S', i })}
      />
      <Title t="order_items (junction: key = cust_id + prod_id)" />
      <PickGrid cols={['cust_id', 'prod_id']} rows={enr} colors={{ cust_id: C.orange, prod_id: C.orange }} linked={eIdx} />
      <Title t="products" />
      <PickGrid
        cols={['prod_id', 'title']}
        rows={COURSES}
        colors={{ prod_id: C.primary }}
        picked={sel && sel.side === 'C' ? sel.i : null}
        linked={cIdx}
        onPick={(i) => setSel({ side: 'C', i })}
      />
      {text ? <Msg tone="ok" text={text} /> : <Text style={k.hint}>Tap a customer or a product to follow the links through the junction table.</Text>}

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Sell Meera a Bag" onPress={() => buy(3, 11)} />
        <Btn t="Sell Asha a Pen again" onPress={() => buy(1, 10)} />
        <Btn t="Remove Ravi's Pen" onPress={remove} />
        <Btn
          t="Reset"
          onPress={() => {
            setEnr(ENR0);
            setMsg(null);
            setSel(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Without a junction table a customer row would need "Pen, Bag" in one cell. That breaks 1NF.</Text>}
    </View>
  );
}

/* ---------- 5. Participation ---------- */
const PK0 = [
  { cust_id: 1, name: 'Asha', store_id: 1 },
  { cust_id: 2, name: 'Ravi', store_id: 1 },
];

function ParticipationView() {
  const [mand, setMand] = useState(true);
  const [kids, setKids] = useState(PK0);
  const [fresh, setFresh] = useState([]);
  const [msg, setMsg] = useState(null);

  const pick = (m) => {
    setMand(m);
    setKids(PK0);
    setFresh([]);
    setMsg(null);
  };
  const noDept = () => {
    if (mand) {
      setFresh([]);
      setMsg({ tone: 'bad', text: 'Rejected: store_id is NOT NULL, so every customer must belong to a store.' });
    } else {
      setFresh([kids.length]);
      setKids([...kids, { cust_id: kids.length + 1, name: `New${kids.length + 1}`, store_id: null }]);
      setMsg({ tone: 'ok', text: 'Accepted: store_id may be NULL, so a customer may have no store.' });
    }
  };
  const emptyDept = () => {
    setFresh([]);
    setMsg({
      tone: 'warn',
      text: 'Accepted: a store with no customers is fine. A plain foreign key cannot force "every store must have at least one customer". That needs a trigger, a deferred check or app logic.',
    });
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Mandatory (NOT NULL)" on={mand} onPress={() => pick(true)} />
        <Btn t="Optional (NULL allowed)" on={!mand} onPress={() => pick(false)} />
      </View>
      <Box
        title={mand ? 'Crow\'s foot: every customer has exactly one store' : 'Crow\'s foot: a customer has zero or one store'}
        lines={[mand ? 'stores ||──o< customers' : 'stores o|──o< customers', '|| exactly one · o| zero or one · o< zero or many · |< one or many']}
      />
      <Gap />
      <Grid cols={['cust_id', 'name', 'store_id']} rows={kids} colors={{ store_id: C.orange }} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add customer with no store" onPress={noDept} />
        <Btn t="Add store with no customers" onPress={emptyDept} />
        <Btn t="Reset" onPress={() => pick(mand)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try both actions in both modes.</Text>}
    </View>
  );
}

/* ---------- 6. Self reference ---------- */
const EMP0 = [
  { staff_id: 1, name: 'Kabir', manager_id: null },
  { staff_id: 2, name: 'Asha', manager_id: 1 },
  { staff_id: 3, name: 'Ravi', manager_id: 1 },
  { staff_id: 4, name: 'Meera', manager_id: 2 },
];

const buildTree = (emps) => {
  const lines = [];
  const seen = new Set();
  const walk = (id, depth) => {
    emps
      .filter((e) => e.manager_id === id)
      .forEach((e) => {
        if (seen.has(e.staff_id)) return;
        seen.add(e.staff_id);
        lines.push(`${'    '.repeat(depth)}${depth ? '└ ' : ''}${e.name}`);
        walk(e.staff_id, depth + 1);
      });
  };
  walk(null, 0);
  const lost = emps.filter((e) => !seen.has(e.staff_id)).map((e) => e.name);
  return { lines, lost };
};

function SelfRefView() {
  const [emps, setEmps] = useState(EMP0);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState(null);

  const e = sel !== null ? emps[sel] : null;
  const mgrIdx = e && e.manager_id !== null ? emps.findIndex((x) => x.staff_id === e.manager_id) : -1;
  const repIdx = e ? emps.map((x, i) => (x.manager_id === e.staff_id ? i : -1)).filter((i) => i >= 0) : [];
  const linked = [...(mgrIdx >= 0 ? [mgrIdx] : []), ...repIdx];
  const { lines, lost } = buildTree(emps);

  const addIntern = () => {
    const id = Math.max(...emps.map((x) => x.staff_id)) + 1;
    setEmps([...emps, { staff_id: id, name: `Intern${id}`, manager_id: 4 }]);
    setMsg({ tone: 'ok', text: 'Accepted: manager 4 (Meera) exists.' });
  };
  const badMgr = () =>
    setMsg({ tone: 'bad', text: 'Rejected: manager_id = 99 does not exist (INSERT conflicted with the FOREIGN KEY constraint).' });
  const makeLoop = () => {
    setEmps(emps.map((x) => (x.staff_id === 1 ? { ...x, manager_id: 4 } : x)));
    setMsg({
      tone: 'warn',
      text: 'Accepted by the database! Kabir → Meera → Asha → Kabir is now a loop. The FK only checks that the manager exists, not that the chain ends.',
    });
  };
  const delBoss = () => {
    const reports = emps.filter((x) => x.manager_id === 1).length;
    if (reports) {
      setMsg({ tone: 'bad', text: `Blocked: ${reports} staff report to Kabir (NO ACTION, DELETE conflicted with the REFERENCE constraint).` });
    } else {
      setEmps(emps.filter((x) => x.staff_id !== 1));
      setSel(null);
      setMsg({ tone: 'ok', text: 'Deleted: nobody reported to Kabir.' });
    }
  };

  return (
    <View>
      <View style={k.rule}>
        <Text style={p.mono}>staff.manager_id → staff.staff_id</Text>
      </View>
      <Legend items={[[C.primary, 'tapped row'], [C.green, 'manager and direct reports']]} />
      <PickGrid
        cols={['staff_id', 'name', 'manager_id']}
        rows={emps}
        colors={{ staff_id: C.primary, manager_id: C.orange }}
        picked={sel}
        linked={linked}
        onPick={setSel}
      />
      {e ? (
        <Msg
          tone="ok"
          text={`${e.name} reports to ${mgrIdx >= 0 ? emps[mgrIdx].name : 'nobody (top of the tree)'}. Direct reports: ${repIdx.length ? repIdx.map((i) => emps[i].name).join(', ') : 'none'}.`}
        />
      ) : (
        <Text style={k.hint}>Tap an staff member to see the manager and direct reports.</Text>
      )}

      <Title t="Org chart built from the table" />
      <Box
        title={lost.length ? 'Loop detected' : 'Tree'}
        lines={lost.length ? [lines.length ? lines.join('\n') : '(no top of the tree)', `Unreachable: ${lost.join(', ')}`] : lines}
        bad={lost.length > 0}
      />

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add intern under Meera" onPress={addIntern} />
        <Btn t="Add staff member with manager 99" onPress={badMgr} />
        <Btn t="Make Kabir report to Meera" onPress={makeLoop} />
        <Btn t="Delete Kabir" onPress={delBoss} />
        <Btn
          t="Reset"
          onPress={() => {
            setEmps(EMP0);
            setSel(null);
            setMsg(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : null}
    </View>
  );
}

/* ---------- 7. In production: story to tables ---------- */
const STEPS = [
  {
    label: '1 Entities',
    box: ['Story: a shop has members and books.', 'Nouns found: member, book.'],
    lines: ['members(member_id PK, name)', 'books(book_id PK, title)'],
    tone: 'ok',
    text: 'Each noun becomes a table with a primary key.',
  },
  {
    label: '2 Relationship',
    box: ['A member borrows many books.', 'A book is borrowed by many members over time.'],
    lines: ['members ||──o< ??? >o──|| books'],
    tone: 'warn',
    text: 'Many on both sides: this is many-to-many (M:N), so it needs a junction table.',
  },
  {
    label: '3 Junction',
    box: ['The junction table holds the link and its details.'],
    lines: ['loans(loan_id PK, member_id FK, book_id FK,', '      loaned_on, returned_on)'],
    tone: 'ok',
    text: 'loan_id is the key, not the pair, because the same member can borrow the same book again.',
  },
  {
    label: '4 Rules',
    box: ['Add the constraints from Lesson 2.'],
    lines: ['member_id NOT NULL, book_id NOT NULL', 'CHECK (returned_on >= loaned_on)', 'index on loans(book_id)'],
    tone: 'ok',
    text: 'NOT NULL makes each loan mandatory for both sides. The index serves "who borrowed this book".',
  },
  {
    label: '5 Query',
    box: ['Books borrowed by member 1:'],
    lines: ['SELECT b.title FROM loans l', 'JOIN books b ON b.book_id = l.book_id', 'WHERE l.member_id = 1;'],
    tone: 'warn',
    text: 'Watch the fan-out: joining loans to a second 1:N table (like fines) multiplies rows. Aggregate each side first.',
  },
];

function ProductionView() {
  const [n, setN] = useState(0);
  const s = STEPS[n];
  return (
    <View>
      <View style={k.row}>
        {STEPS.map((x, i) => (
          <Btn key={x.label} t={x.label} on={n === i} onPress={() => setN(i)} />
        ))}
      </View>
      <Box title="Business story" lines={s.box} />
      <Gap />
      <Box title="Tables" lines={s.lines} />
      <Msg tone={s.tone} text={s.text} />
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'entity', label: 'Entities', take: 'Entities become tables. Each kind of attribute is stored differently.', Comp: EntityView },
  { key: '11', label: '1:1', take: 'A foreign key plus UNIQUE makes it one-to-one.', Comp: OneToOneView },
  { key: '1n', label: '1:N', take: 'The foreign key goes on the many side.', Comp: OneToManyView },
  { key: 'mn', label: 'M:N', take: 'A junction table turns one many-to-many into two one-to-many links.', Comp: ManyToManyView },
  { key: 'part', label: 'Optional / mandatory', take: 'NOT NULL on the FK means mandatory. A parent with no child cannot be forced by an FK.', Comp: ParticipationView },
  { key: 'self', label: 'Self-reference', take: 'A table can point at itself for hierarchies. The FK does not stop loops.', Comp: SelfRefView },
  { key: 'prod', label: 'In production', take: 'Story to entities, relationships, junction table, rules, query.', Comp: ProductionView },
];

export default function ErExplorer() {
  return <ConceptExplorer title="ER Explorer" views={VIEWS} />;
}