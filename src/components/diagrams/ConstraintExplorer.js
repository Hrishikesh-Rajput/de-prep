import { useState } from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../theme';
import ConceptExplorer from '../ConceptExplorer';
import { Tbl, Msg, Btn, k } from './parts';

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
const Rule = ({ text }) => (
  <View style={k.rule}>
    <Text style={k.ruleText}>{text}</Text>
  </View>
);

/* ---------- 1. NOT NULL ---------- */
const NN0 = [{ cust_id: 1, name: 'Asha' }, { cust_id: 2, name: 'Ravi' }, { cust_id: 3, name: 'Meera' }];

function NotNullView() {
  const [rows, setRows] = useState(NN0);
  const [msg, setMsg] = useState(null);
  const [fresh, setFresh] = useState([]);

  const save = (name) => {
    if (name === null) {
      setFresh([]);
      setMsg({ tone: 'bad', text: 'Rejected: name is required (Cannot insert the value NULL into column name).' });
      return;
    }
    setFresh([rows.length]);
    setRows([...rows, { cust_id: rows.length + 1, name }]);
    setMsg(
      name === ''
        ? { tone: 'warn', text: "Accepted: empty text is not NULL. (In Oracle, '' counts as NULL.)" }
        : { tone: 'ok', text: `Accepted: name = ${name}.` }
    );
  };
  const reset = () => {
    setRows(NN0);
    setMsg(null);
    setFresh([]);
  };

  return (
    <View>
      <Rule text="name VARCHAR(100) NOT NULL" />
      <Tbl cols={['cust_id', 'name']} rows={rows} hi={['name']} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t='Save name "Zed"' onPress={() => save('Zed')} />
        <Btn t="Save with no name" onPress={() => save(null)} />
        <Btn t='Save with ""' onPress={() => save('')} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Tap an action to try it.</Text>}
    </View>
  );
}

/* ---------- 2. UNIQUE ---------- */
const U0 = [{ cust_id: 1, email: 'a@chai.in' }, { cust_id: 2, email: 'b@chai.in' }, { cust_id: 3, email: 'c@chai.in' }];

function UniqueView() {
  const [db, setDb] = useState('sql');
  const [rows, setRows] = useState(U0);
  const [msg, setMsg] = useState(null);
  const [fresh, setFresh] = useState([]);

  const addRow = (email, ok) => {
    setFresh([rows.length]);
    setRows([...rows, { cust_id: rows.length + 1, email }]);
    setMsg({ tone: 'ok', text: ok });
  };
  const add = (email) => {
    if (email !== null && rows.some((r) => r.email === email)) {
      setFresh([]);
      setMsg({ tone: 'bad', text: `Rejected: ${email} is already taken (Violation of UNIQUE KEY constraint).` });
    } else if (email === null && db === 'sql' && rows.some((r) => r.email === null)) {
      setFresh([]);
      setMsg({ tone: 'bad', text: 'Rejected: SQL Server allows only one NULL in a UNIQUE column.' });
    } else if (email === null) {
      addRow(null, db === 'sql' ? 'Accepted: the first NULL is allowed.' : 'Accepted: PostgreSQL allows many NULLs.');
    } else {
      addRow(email, `Accepted: ${email} is new.`);
    }
  };
  const pick = (d) => {
    setDb(d);
    setRows(U0);
    setMsg(null);
    setFresh([]);
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="SQL Server" on={db === 'sql'} onPress={() => pick('sql')} />
        <Btn t="PostgreSQL" on={db === 'pg'} onPress={() => pick('pg')} />
      </View>
      <Rule text="CONSTRAINT UQ_customers_email UNIQUE (email)" />
      <Tbl cols={['cust_id', 'email']} rows={rows} hi={['email']} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add d@chai.in" onPress={() => add('d@chai.in')} />
        <Btn t="Add a@chai.in" onPress={() => add('a@chai.in')} />
        <Btn t="Add NULL" onPress={() => add(null)} />
        <Btn t="Reset" onPress={() => pick(db)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try "Add NULL" twice, then switch the database.</Text>}
    </View>
  );
}

/* ---------- 3. CHECK ---------- */
const AGES0 = [{ cust_id: 1, age: 20 }, { cust_id: 2, age: 22 }, { cust_id: 3, age: 19 }];

function CheckView() {
  const [rows, setRows] = useState(AGES0);
  const [notNull, setNotNull] = useState(false);
  const [msg, setMsg] = useState(null);
  const [fresh, setFresh] = useState([]);

  const accept = (age, tone, text) => {
    setFresh([rows.length]);
    setRows([...rows, { cust_id: rows.length + 1, age }]);
    setMsg({ tone, text });
  };
  const reject = (text) => {
    setFresh([]);
    setMsg({ tone: 'bad', text });
  };
  const tryAge = (age) => {
    if (age === null) {
      if (notNull) reject('Rejected: NOT NULL stops it before the CHECK even runs.');
      else accept(null, 'warn', 'Accepted: NULL gives UNKNOWN, and a CHECK lets UNKNOWN through. Surprise!');
    } else if (age < 16 || age > 60) {
      reject(`Rejected: ${age} is outside 16 to 60 (conflicted with the CHECK constraint).`);
    } else {
      accept(age, 'ok', `Accepted: ${age} is inside 16 to 60.`);
    }
  };
  const reset = () => {
    setRows(AGES0);
    setMsg(null);
    setFresh([]);
  };

  return (
    <View>
      <Rule text="CHECK (age BETWEEN 16 AND 60)" />
      <View style={k.row}>
        <Btn t={notNull ? 'NOT NULL: on' : 'NOT NULL: off'} on={notNull} onPress={() => setNotNull(!notNull)} />
      </View>
      <Tbl cols={['cust_id', 'age']} rows={rows} hi={['age']} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Age 12" onPress={() => tryAge(12)} />
        <Btn t="Age 25" onPress={() => tryAge(25)} />
        <Btn t="Age 70" onPress={() => tryAge(70)} />
        <Btn t="Age NULL" onPress={() => tryAge(null)} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try NULL with NOT NULL off, then on.</Text>}
    </View>
  );
}

/* ---------- 4. DEFAULT ---------- */
const D0 = [{ cust_id: 1, name: 'Asha', status: 'active' }, { cust_id: 2, name: 'Ravi', status: 'inactive' }];

function DefaultView() {
  const [rows, setRows] = useState(D0);
  const [msg, setMsg] = useState(null);
  const [fresh, setFresh] = useState([]);

  const insert = (status) => {
    if (status === null) {
      setFresh([]);
      setMsg({ tone: 'bad', text: 'Rejected: an explicit NULL does not fall back to the default, so NOT NULL stops it.' });
      return;
    }
    const final = status === undefined ? 'active' : status;
    setFresh([rows.length]);
    setRows([...rows, { cust_id: rows.length + 1, name: `New${rows.length + 1}`, status: final }]);
    setMsg(
      status === undefined
        ? { tone: 'ok', text: "Filled in: status = 'active' (the DEFAULT) because the column was left out." }
        : { tone: 'ok', text: `Accepted: status = '${final}' as given.` }
    );
  };
  const reset = () => {
    setRows(D0);
    setMsg(null);
    setFresh([]);
  };

  return (
    <View>
      <Rule text="status VARCHAR(10) NOT NULL DEFAULT 'active'" />
      <Tbl cols={['cust_id', 'name', 'status']} rows={rows} hi={['status']} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Insert, leave status out" onPress={() => insert(undefined)} />
        <Btn t="Insert status inactive" onPress={() => insert('inactive')} />
        <Btn t="Insert status NULL" onPress={() => insert(null)} />
        <Btn t="Reset" onPress={reset} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Tap an action to try it.</Text>}
    </View>
  );
}

/* ---------- 5. FK actions ---------- */
const DEPTS0 = [{ store_id: 0, name: 'Unassigned' }, { store_id: 1, name: 'Pune' }, { store_id: 2, name: 'Mumbai' }];
const KIDS0 = [
  { cust_id: 1, name: 'Asha', store_id: 1 },
  { cust_id: 2, name: 'Ravi', store_id: 1 },
  { cust_id: 3, name: 'Meera', store_id: 2 },
];
const ACTIONS = ['NO ACTION', 'CASCADE', 'SET NULL', 'SET DEFAULT'];

function FkActionView() {
  const [action, setAction] = useState('NO ACTION');
  const [stores, setDepts] = useState(DEPTS0);
  const [kids, setKids] = useState(KIDS0);
  const [done, setDone] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [msg, setMsg] = useState(null);

  const reset = (a) => {
    setAction(a);
    setDepts(DEPTS0);
    setKids(KIDS0);
    setDone(false);
    setBlocked(false);
    setMsg(null);
  };

  const del = () => {
    if (action === 'NO ACTION') {
      setBlocked(true);
      setMsg({ tone: 'bad', text: 'Blocked: customers 1 and 2 still use store 1 (DELETE conflicted with the REFERENCE constraint). Nothing changed.' });
      return;
    }
    setDepts(stores.filter((d) => d.store_id !== 1));
    setDone(true);
    if (action === 'CASCADE') {
      setKids(kids.filter((x) => x.store_id !== 1));
      setMsg({ tone: 'warn', text: 'CASCADE: store 1 and customers 1 and 2 are all gone.' });
    } else if (action === 'SET NULL') {
      setKids(kids.map((x) => (x.store_id === 1 ? { ...x, store_id: null } : x)));
      setMsg({ tone: 'ok', text: 'SET NULL: store deleted. Customers 1 and 2 stay, with no store yet.' });
    } else {
      setKids(kids.map((x) => (x.store_id === 1 ? { ...x, store_id: 0 } : x)));
      setMsg({ tone: 'ok', text: 'SET DEFAULT: store deleted. Customers 1 and 2 moved to store 0 (Unassigned).' });
    }
  };

  const goodIdx = done && action !== 'CASCADE' ? kids.map((x, i) => (x.cust_id <= 2 ? i : -1)).filter((i) => i >= 0) : [];
  const badIdx = blocked ? [0, 1] : [];

  return (
    <View>
      <Text style={k.label}>Pick what happens on delete</Text>
      <View style={k.row}>
        {ACTIONS.map((a) => (
          <Btn key={a} t={a} on={action === a} onPress={() => reset(a)} />
        ))}
      </View>
      <Text style={k.label}>stores</Text>
      <Tbl cols={['store_id', 'name']} rows={stores} hi={['store_id']} />
      <Text style={[k.label, { marginTop: 10 }]}>customers</Text>
      <Tbl cols={['cust_id', 'name', 'store_id']} rows={kids} hi={['store_id']} good={goodIdx} bad={badIdx} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Delete store 1" disabled={done} onPress={del} />
        <Btn t="Reset" onPress={() => reset(action)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Pick an action, then delete store 1.</Text>}
    </View>
  );
}

/* ---------- 6. In production ---------- */
function ProductionView() {
  const [on, setOn] = useState(false);
  return (
    <View>
      <View style={k.row}>
        <Btn t="Constraints OFF" on={!on} onPress={() => setOn(false)} />
        <Btn t="Constraints ON" on={on} onPress={() => setOn(true)} />
      </View>
      <Box title="Who writes to the table" lines={['Web app (validated)', 'Mobile app (validated)', 'Bulk import script (skips app checks)']} />
      <Arrow />
      <Box
        title="customers table"
        lines={
          on
            ? ['Import stopped at row 1:', 'conflicted with CHECK constraint CK_customers_age', 'Rows with bad data: 0']
            : ['age -5, age 190, duplicate emails got in', 'Rows with bad data: 37']
        }
        bad={!on}
      />
      <Arrow />
      <Box
        title="Reports"
        lines={on ? ['Averages and counts are correct'] : ['Average age wrong, user counts inflated']}
        bad={!on}
      />
      {on ? (
        <Msg tone="ok" text="The database refused the bad file immediately. The team fixes it in minutes." />
      ) : (
        <Msg tone="bad" text="App validation never saw the import, so the bad data spread to the reports." />
      )}
    </View>
  );
}

/* ---------- explorer ---------- */
const VIEWS = [
  { key: 'notnull', label: 'NOT NULL', take: 'A mandatory box. Empty text is not the same as NULL.', Comp: NotNullView },
  { key: 'unique', label: 'UNIQUE', take: 'No duplicates. NULL handling differs by database.', Comp: UniqueView },
  { key: 'check', label: 'CHECK', take: 'A rule each row must pass. NULL slips through unless the column is NOT NULL.', Comp: CheckView },
  { key: 'default', label: 'DEFAULT', take: 'Fills in only when you leave the column out. Saying NULL is not leaving it out.', Comp: DefaultView },
  { key: 'fk', label: 'FK actions', take: 'Block, follow (CASCADE), blank (SET NULL), or reset (SET DEFAULT).', Comp: FkActionView },
  { key: 'prod', label: 'In production', take: 'Scripts and imports skip app validation. Only the database rules catch them.', Comp: ProductionView },
];

export default function ConstraintExplorer() {
  return <ConceptExplorer title="Constraint Explorer" views={VIEWS} />;
}