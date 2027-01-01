import { useState } from 'react';
import { View, Text } from 'react-native';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Box } from './NormalizationExplorer';

const DRILLS = {
  design: [
    { q: 'Two students share a name. What should identify a student?', opts: ['name', 'student_id', 'dept_id'], a: 1, why: 'A key must be unique for every row.' },
    { q: 'customer_city is stored on every order row. What is wrong?', opts: ['Nothing', 'Repeated fact: move it to customers', 'Add a trigger'], a: 1, why: 'It depends on the customer, not on the order.' },
    { q: 'An order can hold many products and a product many orders.', opts: ['Junction table', 'Comma list', 'Two primary keys'], a: 0, why: 'Many to many needs a junction table.' },
  ],
  objects: [
    { q: 'Apps must read a few columns but never the salary column.', opts: ['Cursor', 'View', 'Temp table'], a: 1, why: 'Grant access to the view, not the table.' },
    { q: 'Transfer money and log any error.', opts: ['Function', 'Procedure', 'View'], a: 1, why: 'It changes data and needs TRY/CATCH and a transaction.' },
    { q: 'A 2 million row middle result is reused 3 times.', opts: ['#temp table', '@table variable', 'CTE'], a: 0, why: 'A temp table has statistics and is computed once.' },
    { q: 'Flag 1 million rows as late.', opts: ['Cursor', 'One UPDATE', 'Scalar function per row'], a: 1, why: 'Think in sets.' },
  ],
};

function Drill({ items }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const d = items[i];
  const last = i === items.length - 1;

  const choose = (x) => {
    if (pick !== null) return;
    setPick(x);
    if (x === d.a) setScore(score + 1);
  };
  const next = () => {
    setPick(null);
    if (last) {
      setI(0);
      setScore(0);
    } else setI(i + 1);
  };

  return (
    <View>
      <Box title={'Question ' + (i + 1) + ' of ' + items.length} lines={[d.q]} />
      <View style={[k.row, { marginTop: 10 }]}>
        {d.opts.map((o, x) => (
          <Btn key={o} t={o} on={pick === x} onPress={() => choose(x)} />
        ))}
      </View>
      {pick === null ? (
        <Text style={k.hint}>Pick an answer.</Text>
      ) : (
        <View>
          <Msg tone={pick === d.a ? 'ok' : 'bad'} text={(pick === d.a ? 'Right. ' : 'Answer: ' + d.opts[d.a] + '. ') + d.why} />
          <View style={[k.row, { marginTop: 10 }]}>
            <Btn t={last ? 'Start again' : 'Next'} onPress={next} />
          </View>
          {last ? <Text style={k.hint}>Score: {score} of {items.length}</Text> : null}
        </View>
      )}
    </View>
  );
}

const DesignView = () => <Drill items={DRILLS.design} />;
const ObjectsView = () => <Drill items={DRILLS.objects} />;

const MAP = [
  { k: 'Keys', t: 'Identify rows and link tables.' },
  { k: 'Constraints', t: 'Stop bad data at the door.' },
  { k: 'Normalization', t: 'Store each fact once.' },
  { k: 'ER modeling', t: 'Draw things and their relationships before building.' },
  { k: 'Views', t: 'Save a query and control access.' },
  { k: 'Temp storage', t: 'Hold middle results.' },
  { k: 'Procedures', t: 'Save multi-step actions.' },
  { k: 'Functions', t: 'Save calculations used in queries.' },
  { k: 'Triggers', t: 'React automatically to changes.' },
  { k: 'Cursors', t: 'Row by row: the last resort.' },
];

function MapView() {
  const [open, setOpen] = useState(null);
  return (
    <View>
      <View style={k.row}>
        {MAP.map((m, i) => (
          <Btn key={m.k} t={(i + 1) + '. ' + m.k} on={open === i} onPress={() => setOpen(i)} />
        ))}
      </View>
      {open === null ? <Text style={k.hint}>Say it in your own words, then tap to check.</Text> : <Msg tone="ok" text={MAP[open].k + ': ' + MAP[open].t} />}
    </View>
  );
}

const VIEWS = [
  { key: 'map', label: 'The map', take: 'Each tool has one main job.', Comp: MapView },
  { key: 'design', label: 'Design drill', take: 'Good design stores each fact once.', Comp: DesignView },
  { key: 'objects', label: 'Which tool', take: 'Define, give an example, name the trade-off.', Comp: ObjectsView },
];

export default function ReviewExplorer() {
  return <ConceptExplorer title="Phase 1 Review" views={VIEWS} />;
}
