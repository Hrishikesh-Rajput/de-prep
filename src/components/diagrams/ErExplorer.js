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
const STUDENTS = [
  { student_id: 1, name: 'Asha' },
  { student_id: 2, name: 'Ravi' },
  { student_id: 3, name: 'Meera' },
];
const COURSES = [
  { course_id: 101, title: 'SQL' },
  { course_id: 102, title: 'Spark' },
];

/* ---------- 1. Entities and attributes ---------- */
const ATTRS = [
  { k: 'student_id', kind: 'Key attribute', tone: 'ok', text: 'student_id identifies the student. It becomes the PRIMARY KEY.' },
  { k: 'name', kind: 'Simple', tone: 'ok', text: 'name is a plain value. One column: name.' },
  { k: 'email', kind: 'Simple, unique', tone: 'ok', text: 'email is a plain value that must be unique. One column with a UNIQUE constraint (an alternate key).' },
  { k: 'address', kind: 'Composite', tone: 'warn', text: 'address has parts (street, city, pin). Store the parts as separate columns so you can filter by city.' },
  { k: 'phones', kind: 'Multi-valued', tone: 'bad', text: 'A student can have many phone numbers. Do not store "999, 888" in one cell (breaks 1NF). Make a table student_phones(student_id, phone).' },
  { k: 'age', kind: 'Derived', tone: 'warn', text: 'age can be calculated from birth_date. Store birth_date, not age. A stored age goes stale every year.' },
];

function EntityView() {
  const [sel, setSel] = useState(null);
  const a = ATTRS.find((x) => x.k === sel);
  return (
    <View>
      <Title t="Entity: Student. Tap an attribute." />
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
          'students(student_id PK, name, email UNIQUE,',
          '         street, city, pin, birth_date)',
          'student_phones(student_id FK, phone)',
        ]}
      />
    </View>
  );
}

/* ---------- 2. One to one ---------- */
const PASS0 = [
  { passport_no: 'P-111', student_id: 1 },
  { passport_no: 'P-222', student_id: 2 },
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
    if (uniq && pass.some((x) => x.student_id === 1)) {
      setMsg({ tone: 'bad', text: 'Rejected: Asha already has a passport. UNIQUE on student_id allows only one row per student.' });
    } else {
      setPass([...pass, { passport_no: `P-${300 + pass.length + 1}`, student_id: 1 }]);
      setMsg({ tone: 'warn', text: 'Accepted: without UNIQUE, Asha now has 2 passports. This is really a 1:N relationship.' });
    }
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="UNIQUE on" on={uniq} onPress={() => pickMode(true)} />
        <Btn t="UNIQUE off" on={!uniq} onPress={() => pickMode(false)} />
      </View>
      <View style={k.rule}>
        <Text style={p.mono}>{uniq ? 'passports.student_id  NOT NULL UNIQUE  → students' : 'passports.student_id  NOT NULL  → students'}</Text>
      </View>
      <LinkView
        leftTitle="students"
        leftCols={['student_id', 'name']}
        left={STUDENTS}
        leftKey="student_id"
        leftLabel="name"
        rightTitle="passports"
        rightCols={['passport_no', 'student_id']}
        right={pass}
        fkCol="student_id"
        nounLeft="student"
        nounRight="passport"
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Give Asha a 2nd passport" onPress={addSecond} />
        <Btn t="Reset" onPress={() => pickMode(uniq)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Meera has no passport. That is allowed: the link is optional.</Text>}
    </View>
  );
}

/* ---------- 3. One to many ---------- */
const DEPTS = [
  { dept_id: 1, name: 'Data' },
  { dept_id: 2, name: 'Engineering' },
  { dept_id: 3, name: 'HR' },
];
const KIDS0 = [
  { student_id: 1, name: 'Asha', dept_id: 1 },
  { student_id: 2, name: 'Ravi', dept_id: 1 },
  { student_id: 3, name: 'Meera', dept_id: 2 },
];

function OneToManyView() {
  const [kids, setKids] = useState(KIDS0);
  const [msg, setMsg] = useState(null);

  const add = () => {
    const n = kids.length + 1;
    setKids([...kids, { student_id: n, name: `New${n}`, dept_id: 1 }]);
    setMsg({ tone: 'ok', text: 'Accepted: the Data department simply gets one more student. The parent row does not change.' });
  };
  const move = () => {
    setKids(kids.map((x) => (x.name === 'Meera' ? { ...x, dept_id: 1 } : x)));
    setMsg({ tone: 'ok', text: 'Meera switched to Data. A child can change parent: just update its dept_id.' });
  };
  const two = () =>
    setMsg({ tone: 'bad', text: 'Impossible: a student row has one dept_id cell, so it holds one department. The "one" side is protected by the design.' });

  return (
    <View>
      <View style={k.rule}>
        <Text style={p.mono}>students.dept_id → departments.dept_id{'\n'}(the FK lives on the MANY side)</Text>
      </View>
      <LinkView
        leftTitle="departments (one)"
        leftCols={['dept_id', 'name']}
        left={DEPTS}
        leftKey="dept_id"
        leftLabel="name"
        rightTitle="students (many)"
        rightCols={['student_id', 'name', 'dept_id']}
        right={kids}
        fkCol="dept_id"
        nounLeft="department"
        nounRight="student"
      />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add a student to Data" onPress={add} />
        <Btn t="Move Meera to Data" onPress={move} />
        <Btn t="Put Asha in 2 departments" onPress={two} />
        <Btn
          t="Reset"
          onPress={() => {
            setKids(KIDS0);
            setMsg(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>HR has no students yet. That is fine.</Text>}
    </View>
  );
}

/* ---------- 4. Many to many ---------- */
const ENR0 = [
  { student_id: 1, course_id: 101 },
  { student_id: 1, course_id: 102 },
  { student_id: 2, course_id: 101 },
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
    const id = STUDENTS[sel.i].student_id;
    eIdx = enr.map((e, i) => (e.student_id === id ? i : -1)).filter((i) => i >= 0);
    cIdx = COURSES.map((c, i) => (eIdx.some((j) => enr[j].course_id === c.course_id) ? i : -1)).filter((i) => i >= 0);
    text = `${STUDENTS[sel.i].name} takes ${plural(cIdx.length, 'course')}.`;
  } else if (sel && sel.side === 'C') {
    const id = COURSES[sel.i].course_id;
    eIdx = enr.map((e, i) => (e.course_id === id ? i : -1)).filter((i) => i >= 0);
    sIdx = STUDENTS.map((s, i) => (eIdx.some((j) => enr[j].student_id === s.student_id) ? i : -1)).filter((i) => i >= 0);
    text = `${COURSES[sel.i].title} has ${plural(sIdx.length, 'student')}.`;
  }

  const enroll = (s, c) => {
    if (enr.some((e) => e.student_id === s && e.course_id === c)) {
      setMsg({ tone: 'bad', text: `Rejected: the pair (${s}, ${c}) already exists (Violation of PRIMARY KEY constraint). Same student, same course, only once.` });
    } else {
      setEnr([...enr, { student_id: s, course_id: c }]);
      setMsg({ tone: 'ok', text: `Accepted: new pair (${s}, ${c}). Both the student and the course stay as they were.` });
    }
  };
  const remove = () => {
    setEnr(enr.filter((e) => !(e.student_id === 2 && e.course_id === 101)));
    setMsg({ tone: 'ok', text: 'Removed: only the link row is deleted. Ravi and the SQL course both stay.' });
  };

  return (
    <View>
      <Legend items={[[C.primary, 'tapped row'], [C.green, 'linked rows']]} />
      <Title t="students" />
      <PickGrid
        cols={['student_id', 'name']}
        rows={STUDENTS}
        colors={{ student_id: C.primary }}
        picked={sel && sel.side === 'S' ? sel.i : null}
        linked={sIdx}
        onPick={(i) => setSel({ side: 'S', i })}
      />
      <Title t="enrollments (junction: key = student_id + course_id)" />
      <PickGrid cols={['student_id', 'course_id']} rows={enr} colors={{ student_id: C.orange, course_id: C.orange }} linked={eIdx} />
      <Title t="courses" />
      <PickGrid
        cols={['course_id', 'title']}
        rows={COURSES}
        colors={{ course_id: C.primary }}
        picked={sel && sel.side === 'C' ? sel.i : null}
        linked={cIdx}
        onPick={(i) => setSel({ side: 'C', i })}
      />
      {text ? <Msg tone="ok" text={text} /> : <Text style={k.hint}>Tap a student or a course to follow the links through the junction table.</Text>}

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Enroll Meera in Spark" onPress={() => enroll(3, 102)} />
        <Btn t="Enroll Asha in SQL again" onPress={() => enroll(1, 101)} />
        <Btn t="Remove Ravi from SQL" onPress={remove} />
        <Btn
          t="Reset"
          onPress={() => {
            setEnr(ENR0);
            setMsg(null);
            setSel(null);
          }}
        />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Without a junction table a student row would need "SQL, Spark" in one cell. That breaks 1NF.</Text>}
    </View>
  );
}

/* ---------- 5. Participation ---------- */
const PK0 = [
  { student_id: 1, name: 'Asha', dept_id: 1 },
  { student_id: 2, name: 'Ravi', dept_id: 1 },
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
      setMsg({ tone: 'bad', text: 'Rejected: dept_id is NOT NULL, so every student must belong to a department.' });
    } else {
      setFresh([kids.length]);
      setKids([...kids, { student_id: kids.length + 1, name: `New${kids.length + 1}`, dept_id: null }]);
      setMsg({ tone: 'ok', text: 'Accepted: dept_id may be NULL, so a student may have no department.' });
    }
  };
  const emptyDept = () => {
    setFresh([]);
    setMsg({
      tone: 'warn',
      text: 'Accepted: a department with no students is fine. A plain foreign key cannot force "every department must have at least one student". That needs a trigger, a deferred check or app logic.',
    });
  };

  return (
    <View>
      <View style={k.row}>
        <Btn t="Mandatory (NOT NULL)" on={mand} onPress={() => pick(true)} />
        <Btn t="Optional (NULL allowed)" on={!mand} onPress={() => pick(false)} />
      </View>
      <Box
        title={mand ? 'Crow\'s foot: every student has exactly one department' : 'Crow\'s foot: a student has zero or one department'}
        lines={[mand ? 'departments ||──o< students' : 'departments o|──o< students', '|| exactly one · o| zero or one · o< zero or many · |< one or many']}
      />
      <Gap />
      <Grid cols={['student_id', 'name', 'dept_id']} rows={kids} colors={{ dept_id: C.orange }} good={fresh} />
      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add student with no department" onPress={noDept} />
        <Btn t="Add department with no students" onPress={emptyDept} />
        <Btn t="Reset" onPress={() => pick(mand)} />
      </View>
      {msg ? <Msg tone={msg.tone} text={msg.text} /> : <Text style={k.hint}>Try both actions in both modes.</Text>}
    </View>
  );
}

/* ---------- 6. Self reference ---------- */
const EMP0 = [
  { emp_id: 1, name: 'Kabir', manager_id: null },
  { emp_id: 2, name: 'Asha', manager_id: 1 },
  { emp_id: 3, name: 'Ravi', manager_id: 1 },
  { emp_id: 4, name: 'Meera', manager_id: 2 },
];

const buildTree = (emps) => {
  const lines = [];
  const seen = new Set();
  const walk = (id, depth) => {
    emps
      .filter((e) => e.manager_id === id)
      .forEach((e) => {
        if (seen.has(e.emp_id)) return;
        seen.add(e.emp_id);
        lines.push(`${'    '.repeat(depth)}${depth ? '└ ' : ''}${e.name}`);
        walk(e.emp_id, depth + 1);
      });
  };
  walk(null, 0);
  const lost = emps.filter((e) => !seen.has(e.emp_id)).map((e) => e.name);
  return { lines, lost };
};

function SelfRefView() {
  const [emps, setEmps] = useState(EMP0);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState(null);

  const e = sel !== null ? emps[sel] : null;
  const mgrIdx = e && e.manager_id !== null ? emps.findIndex((x) => x.emp_id === e.manager_id) : -1;
  const repIdx = e ? emps.map((x, i) => (x.manager_id === e.emp_id ? i : -1)).filter((i) => i >= 0) : [];
  const linked = [...(mgrIdx >= 0 ? [mgrIdx] : []), ...repIdx];
  const { lines, lost } = buildTree(emps);

  const addIntern = () => {
    const id = Math.max(...emps.map((x) => x.emp_id)) + 1;
    setEmps([...emps, { emp_id: id, name: `Intern${id}`, manager_id: 4 }]);
    setMsg({ tone: 'ok', text: 'Accepted: manager 4 (Meera) exists.' });
  };
  const badMgr = () =>
    setMsg({ tone: 'bad', text: 'Rejected: manager_id = 99 does not exist (INSERT conflicted with the FOREIGN KEY constraint).' });
  const makeLoop = () => {
    setEmps(emps.map((x) => (x.emp_id === 1 ? { ...x, manager_id: 4 } : x)));
    setMsg({
      tone: 'warn',
      text: 'Accepted by the database! Kabir → Meera → Asha → Kabir is now a loop. The FK only checks that the manager exists, not that the chain ends.',
    });
  };
  const delBoss = () => {
    const reports = emps.filter((x) => x.manager_id === 1).length;
    if (reports) {
      setMsg({ tone: 'bad', text: `Blocked: ${reports} employees report to Kabir (NO ACTION, DELETE conflicted with the REFERENCE constraint).` });
    } else {
      setEmps(emps.filter((x) => x.emp_id !== 1));
      setSel(null);
      setMsg({ tone: 'ok', text: 'Deleted: nobody reported to Kabir.' });
    }
  };

  return (
    <View>
      <View style={k.rule}>
        <Text style={p.mono}>employees.manager_id → employees.emp_id</Text>
      </View>
      <Legend items={[[C.primary, 'tapped row'], [C.green, 'manager and direct reports']]} />
      <PickGrid
        cols={['emp_id', 'name', 'manager_id']}
        rows={emps}
        colors={{ emp_id: C.primary, manager_id: C.orange }}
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
        <Text style={k.hint}>Tap an employee to see the manager and direct reports.</Text>
      )}

      <Title t="Org chart built from the table" />
      <Box
        title={lost.length ? 'Loop detected' : 'Tree'}
        lines={lost.length ? [lines.length ? lines.join('\n') : '(no top of the tree)', `Unreachable: ${lost.join(', ')}`] : lines}
        bad={lost.length > 0}
      />

      <View style={[k.row, { marginTop: 10 }]}>
        <Btn t="Add intern under Meera" onPress={addIntern} />
        <Btn t="Add employee with manager 99" onPress={badMgr} />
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
    box: ['Story: a library has members and books.', 'Nouns found: member, book.'],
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