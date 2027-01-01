// Plays a lesson scene described as data: pick a case, see the ChaiKart tables and the outcome.
import { useState } from 'react';
import { View } from 'react-native';
import { Msg } from '../diagrams/parts';
import { Table, Flow, Sql, Story, Acts, Side, Half } from './kit';

const COLORS = ['#2563eb', '#0f766e', '#b45309', '#7c3aed', '#be185d', '#475569'];

function Slab({ table, color, tilt }) {
  const [name, cols, rows] = table;
  return (
    <Table
      name={name}
      color={color}
      tilt={tilt}
      cols={cols}
      rows={rows.map(([cells, tone]) => ({ ...Object.fromEntries(cols.map((c, i) => [c, cells[i]])), tone }))}
      mark={(r) => r.tone || undefined}
    />
  );
}

export function player(story, views, shade) {
  return function Scene() {
    const [at, setAt] = useState(0);
    const [, tone, msg, tables, code] = views[at];
    const color = (i) => COLORS[(shade + i) % COLORS.length];
    const narrow = tables.length === 2 && tables.every((t) => t[1].length <= 2 && t[2].every(([cells]) => cells.every((c) => c.length <= 10)));
    return (
      <View>
        <Story t={story} />
        <Acts rows={[views.map(([label], i) => [label, () => setAt(i), i === at])]} />
        {code ? <Sql t={code} /> : null}
        {narrow ? (
          <Side>
            <Half><Slab table={tables[0]} color={color(0)} tilt="left" /></Half>
            <Half><Slab table={tables[1]} color={color(1)} tilt="right" /></Half>
          </Side>
        ) : (
          tables.map((t, i) => (
            <View key={t[0]}>
              {i ? <Flow t="then" /> : null}
              <Slab table={t} color={color(i)} tilt={(shade + i) % 2 ? 'left' : 'right'} />
            </View>
          ))
        )}
        <Msg tone={tone} text={msg} />
      </View>
    );
  };
}
