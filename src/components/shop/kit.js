// Building blocks for the lesson scenes: tilted 3D data tables that animate when rows change.
import { useEffect, useRef } from 'react';
import { View, Text, Pressable, Animated, StyleSheet } from 'react-native';
import { C } from '../../theme';
import { Btn, k } from '../diagrams/parts';

const ROW = { good: '#14532d', bad: '#7f1d1d', hot: '#78350f', new: '#0c4a6e' };
const TILT = { left: '7deg', right: '-7deg', flat: '0deg' };
const show = (v) => (v === null || v === undefined ? 'NULL' : String(v));

// Slides in when it appears, or when "sig" (its content and colour) changes.
function Arrive({ sig, delay = 0, style, children }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    a.setValue(0);
    const run = Animated.timing(a, { toValue: 1, duration: 320, delay, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [sig, delay, a]);
  return (
    <Animated.View style={[style, { opacity: a, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

// A table drawn as a tilted slab. mark(row, i) colours a row; 'dim' fades it, 'gone' strikes it.
export function Table({ name, cols, rows, mark, hide = [], hot = [], onRow, tilt = 'right', color = '#2563eb', note }) {
  return (
    <View style={s.wrap}>
      <View style={[s.slab, { transform: [{ perspective: 900 }, { rotateX: '12deg' }, { rotateY: TILT[tilt] }] }]}>
        <View style={[s.edge, { backgroundColor: color }]} />
        <View style={s.face}>
          <View style={[s.title, { backgroundColor: color }]}>
            <Text style={s.titleText}>▦ {name}</Text>
            {note ? <Text style={s.titleNote}>{note}</Text> : null}
          </View>
          <View style={s.tr}>
            {cols.map((c) => (
              <Text key={c} style={[s.th, hot.includes(c) && s.hotHead]} numberOfLines={1}>{c}</Text>
            ))}
          </View>
          {rows.length === 0 ? <Text style={s.empty}>(no rows)</Text> : null}
          {rows.map((r, i) => {
            const tone = mark ? mark(r, i) : undefined;
            const Row = onRow ? Pressable : View;
            const cells = cols.map((c) => (hide.includes(c) ? '▒▒▒' : show(r[c])));
            return (
              <Arrive key={i + ':' + cells.join('|')} sig={tone} delay={i * 60}>
                <Row onPress={onRow ? () => onRow(r, i) : undefined} style={[s.tr, s.line, ROW[tone] && { backgroundColor: ROW[tone] }, tone === 'dim' && { opacity: 0.28 }]}>
                  {cells.map((v, n) => (
                    <Text key={cols[n]} style={[s.td, hot.includes(cols[n]) && s.hotCell, tone === 'gone' && s.gone]} numberOfLines={2}>{v}</Text>
                  ))}
                </Row>
              </Arrive>
            );
          })}
        </View>
      </View>
    </View>
  );
}

// Data moving from one table to the next.
export function Flow({ t, on = true, color = C.accent }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    a.setValue(0);
    if (!on) return undefined;
    const run = Animated.loop(Animated.timing(a, { toValue: 1, duration: 800, useNativeDriver: true }), { iterations: 4 });
    run.start();
    return () => run.stop();
  }, [on, t, a]);
  return (
    <View style={s.flow}>
      <Animated.Text style={[s.arrow, { color: on ? color : C.border, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [-4, 5] }) }] }]}>▼</Animated.Text>
      {t ? <Text style={[s.flowText, { color: on ? color : C.sub }]}>{t}</Text> : null}
    </View>
  );
}

export const Sql = ({ t }) => (
  <View style={s.sql}>
    <Text style={s.sqlText}>{t}</Text>
  </View>
);

export const Story = ({ t }) => <Text style={s.story}>{t}</Text>;

// Rows of buttons: [label, onPress, on, disabled]
export const Acts = ({ rows }) => (
  <View style={{ marginTop: 10 }}>
    {rows.map((row, i) => (
      <View key={i} style={k.row}>
        {row.map(([t, onPress, on, disabled]) => (
          <Btn key={t} t={t} onPress={onPress} on={on} disabled={disabled} />
        ))}
      </View>
    ))}
  </View>
);

export const Side = ({ children }) => <View style={s.side}>{children}</View>;
export const Half = ({ children }) => <View style={s.half}>{children}</View>;

// A labelled chip: a rule, a gate, a lock, a server.
export const Chip = ({ t, tone, onPress }) => (
  <Pressable onPress={onPress} style={[s.chip, tone && { backgroundColor: ROW[tone] || C.card2, borderColor: '#fff3' }, tone === 'dim' && { opacity: 0.35 }]}>
    <Text style={s.chipText}>{t}</Text>
  </Pressable>
);
export const Chips = ({ children }) => <View style={s.chips}>{children}</View>;

// A horizontal bar for counts such as reads, rows or load.
export const Meter = ({ t, value, max, tone = 'good' }) => (
  <View style={{ marginTop: 6 }}>
    <Text style={s.meterText}>{t}: {value.toLocaleString()}</Text>
    <View style={s.track}>
      <View style={{ width: Math.max(2, Math.min(100, (value / max) * 100)) + '%', height: 10, borderRadius: 5, backgroundColor: tone === 'bad' ? C.red : tone === 'hot' ? C.orange : C.green }} />
    </View>
  </View>
);

const s = StyleSheet.create({
  wrap: { paddingVertical: 6, paddingHorizontal: 4 },
  slab: { borderRadius: 12 },
  edge: { position: 'absolute', left: 5, right: -5, top: 7, bottom: -7, borderRadius: 12, opacity: 0.35 },
  face: { backgroundColor: C.card, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: C.border },
  title: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 6 },
  titleText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  titleNote: { color: '#e0f2fe', fontSize: 11 },
  tr: { flexDirection: 'row' },
  line: { borderTopWidth: 1, borderTopColor: C.border },
  th: { flex: 1, color: C.sub, fontSize: 10, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 5, backgroundColor: C.card2 },
  td: { flex: 1, color: C.text, fontSize: 11, paddingHorizontal: 6, paddingVertical: 6 },
  hotHead: { color: '#0b1120', backgroundColor: C.accent },
  hotCell: { color: C.accent, fontWeight: '800' },
  gone: { textDecorationLine: 'line-through', color: '#fca5a5' },
  empty: { color: C.sub, fontSize: 11, padding: 8 },
  flow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 4 },
  arrow: { fontSize: 16 },
  flowText: { fontSize: 11, fontWeight: '700' },
  sql: { backgroundColor: '#050a14', borderRadius: 10, borderLeftWidth: 4, borderLeftColor: C.accent, padding: 10, marginTop: 8 },
  sqlText: { color: '#a5f3fc', fontSize: 11, fontFamily: 'monospace' },
  story: { color: C.text, lineHeight: 20, marginBottom: 8 },
  side: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  half: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginVertical: 6 },
  chip: { backgroundColor: C.card2, borderRadius: 10, borderWidth: 1, borderColor: C.border, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  meterText: { color: C.sub, fontSize: 11, marginBottom: 3, fontWeight: '700' },
  track: { backgroundColor: C.card2, borderRadius: 5 },
});
