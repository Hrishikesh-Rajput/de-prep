import { useState } from 'react';
import { View } from 'react-native';
import ConceptExplorer from '../ConceptExplorer';
import { Msg, Btn, k } from './parts';
import { Grid, Box } from './NormalizationExplorer';

// A view is a set of options. Tap one to see its code, table and outcome.
// option: { t, title, lines, cols, rows, good, bad, tone, msg }
function Options({ options }) {
  const [i, setI] = useState(0);
  const o = options[i];
  const rows = o.cols ? o.rows.map((r) => Object.fromEntries(o.cols.map((c, j) => [c, r[j]]))) : [];

  return (
    <View>
      <View style={k.row}>
        {options.map((x, j) => (
          <Btn key={x.t} t={x.t} on={i === j} onPress={() => setI(j)} />
        ))}
      </View>
      {o.lines ? <Box title={o.title || 'What runs'} lines={o.lines} bad={o.tone === 'bad'} /> : null}
      {o.cols ? <Grid cols={o.cols} rows={rows} good={o.good} bad={o.bad} /> : null}
      <Msg tone={o.tone} text={o.msg} />
    </View>
  );
}

// views: [[label, take, options]]
export default function makeExplorer(title, list) {
  const views = list.map(([label, take, options]) => ({ key: label, label, take, Comp: () => <Options options={options} /> }));
  return function Explorer() {
    return <ConceptExplorer title={title} views={views} />;
  };
}
