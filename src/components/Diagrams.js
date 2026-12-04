import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Rect, Line, G, Text as SvgText } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';

const Card = ({ title, caption, children }) => (
  <View style={d.card}>
    <Text style={d.title}>{title}</Text>
    {children}
    {caption ? <Text style={d.caption}>{caption}</Text> : null}
  </View>
);

const Seg = ({ options, value, onChange }) => (
  <View style={d.seg}>
    {options.map((o) => (
      <Pressable key={o.k} onPress={() => onChange(o.k)} style={[d.segBtn, value === o.k && d.segOn]}>
        <Text style={[d.segText, value === o.k && { color: '#fff' }]}>{o.t}</Text>
      </Pressable>
    ))}
  </View>
);

/* 1. Lazy evaluation ------------------------------------------------ */
const STEPS = [
  { t: "spark.read.parquet('/sales')", k: 'Transformation', c: C.primary },
  { t: "filter('amount > 100')", k: 'Narrow', c: C.primary },
  { t: "groupBy('region').sum('amount')", k: 'Wide · shuffle', c: C.purple },
  { t: 'show()', k: 'ACTION', c: C.orange },
];

export function LazyPlan() {
  const [ran, setRan] = useState(-1);
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const run = () => {
    clear();
    setRan(-1);
    STEPS.forEach((_, i) => timers.current.push(setTimeout(() => setRan(i), 500 * (i + 1))));
  };
  const reset = () => { clear(); setRan(-1); };
  useEffect(() => clear, []);

  return (
    <Card
      title="Lazy evaluation"
      caption={ran < 0 ? 'Steps 1-3 only build a plan (DAG). No data is read yet.' : ran < 3 ? 'Executing the plan…' : 'The action triggered the whole plan at once.'}
    >
      {STEPS.map((st, i) => {
        const on = i <= ran;
        return (
          <View key={i} style={[d.step, { borderLeftColor: st.c, opacity: on || ran < 0 ? 1 : 0.4 }, on && { backgroundColor: st.c + '22' }]}>
            <View style={{ flex: 1 }}>
              <Text style={d.code}>{st.t}</Text>
              <Text style={[d.tag, { color: st.c }]}>{st.k}</Text>
            </View>
            <Ionicons name={on ? 'checkmark-circle' : 'ellipse-outline'} size={20} color={on ? C.green : C.sub} />
          </View>
        );
      })}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
        <Pressable style={[d.btn, { backgroundColor: C.orange }]} onPress={run}>
          <Text style={d.btnText}>Call show()</Text>
        </Pressable>
        <Pressable style={[d.btn, { backgroundColor: C.card2 }]} onPress={reset}>
          <Text style={[d.btnText, { color: C.sub }]}>Reset</Text>
        </Pressable>
      </View>
    </Card>
  );
}

/* 2. Shuffle -------------------------------------------------------- */
export function ShuffleDiagram() {
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState('wide');
  const W = Math.min(width - 72, 420);
  const H = 205;
  const ys = [20, 85, 150];
  const bw = 64;
  const bh = 40;
  const rx = W - bw;
  const colors = [C.red, C.green, C.primary];
  const keys = ['A', 'B', 'C'];

  return (
    <Card
      title="Narrow vs wide transformation"
      caption={
        mode === 'narrow'
          ? 'Each output partition depends on one input partition. No network transfer.'
          : 'Every input partition sends rows to every output partition by key. Data crosses the network: a shuffle.'
      }
    >
      <Seg
        options={[{ k: 'narrow', t: 'filter (narrow)' }, { k: 'wide', t: 'groupBy (wide)' }]}
        value={mode}
        onChange={setMode}
      />
      <View style={{ alignItems: 'center', marginTop: 12 }}>
        <Svg width={W} height={H}>
          {mode === 'narrow'
            ? ys.map((y, i) => (
                <Line key={i} x1={bw} y1={y + bh / 2} x2={rx} y2={y + bh / 2} stroke={C.accent} strokeWidth={2.5} />
              ))
            : ys.flatMap((y, i) =>
                ys.map((y2, j) => (
                  <Line key={`${i}-${j}`} x1={bw} y1={y + bh / 2} x2={rx} y2={y2 + bh / 2} stroke={colors[j]} strokeWidth={1.5} opacity={0.85} />
                ))
              )}
          {ys.map((y, i) => (
            <G key={i}>
              <Rect x={0} y={y} width={bw} height={bh} rx={8} fill={C.card2} stroke={C.border} />
              <SvgText x={bw / 2} y={y + bh / 2 + 4} fill={C.text} fontSize={12} textAnchor="middle">{`Input P${i + 1}`}</SvgText>
              <Rect
                x={rx} y={y} width={bw} height={bh} rx={8}
                fill={mode === 'wide' ? colors[i] + '33' : C.card2}
                stroke={mode === 'wide' ? colors[i] : C.border}
              />
              <SvgText x={rx + bw / 2} y={y + bh / 2 + 4} fill={C.text} fontSize={12} textAnchor="middle">
                {mode === 'wide' ? `Key ${keys[i]}` : `Out P${i + 1}`}
              </SvgText>
            </G>
          ))}
        </Svg>
      </View>
    </Card>
  );
}

/* 3. Partition sizing ----------------------------------------------- */
const OPTIONS = [20, 50, 100, 200, 400, 1000, 5000];

export function PartitionStepper() {
  const [i, setI] = useState(3);
  const n = OPTIONS[i];
  const mb = 25600 / n; // 25 GB of data
  const verdict =
    mb > 256
      ? { t: 'Too few partitions: huge tasks, spills and OOM risk', c: C.red }
      : mb < 64
      ? { t: 'Too many partitions: scheduling overhead, tiny files', c: C.orange }
      : { t: 'Healthy: about 64-256 MB per partition', c: C.green };

  return (
    <Card title="How many partitions?" caption="Data size is fixed at 25 GB. Change the partition count and watch the task size.">
      <View style={d.stepper}>
        <Pressable style={d.round} onPress={() => setI(Math.max(0, i - 1))}>
          <Ionicons name="remove" size={22} color="#fff" />
        </Pressable>
        <View style={{ alignItems: 'center' }}>
          <Text style={d.bigNum}>{n}</Text>
          <Text style={d.small}>partitions</Text>
        </View>
        <Pressable style={d.round} onPress={() => setI(Math.min(OPTIONS.length - 1, i + 1))}>
          <Ionicons name="add" size={22} color="#fff" />
        </Pressable>
      </View>
      <Text style={d.size}>{mb >= 10 ? Math.round(mb) : mb.toFixed(1)} MB per partition</Text>
      <View style={d.track}>
        <View style={{ width: `${Math.min(100, (mb / 512) * 100)}%`, height: 10, borderRadius: 5, backgroundColor: verdict.c }} />
      </View>
      <Text style={[d.verdict, { color: verdict.c }]}>{verdict.t}</Text>
    </Card>
  );
}

/* 4. Join strategies ------------------------------------------------ */
export function BroadcastDiagram() {
  const [mode, setMode] = useState('bhj');
  const bhj = mode === 'bhj';
  return (
    <Card
      title="Sort-merge vs broadcast join"
      caption={
        bhj
          ? 'The small table is copied to every executor. The big table stays put, so it is never shuffled.'
          : 'Both tables are shuffled by join key so matching keys meet on the same executor.'
      }
    >
      <Seg options={[{ k: 'smj', t: 'Sort-merge' }, { k: 'bhj', t: 'Broadcast' }]} value={mode} onChange={setMode} />
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        {[1, 2, 3].map((n) => (
          <View key={n} style={d.exec}>
            <Text style={d.execTitle}>Executor {n}</Text>
            <View style={[d.chip, { backgroundColor: C.primary + '33', borderColor: C.primary }]}>
              <Text style={d.chipText}>Big P{n}</Text>
            </View>
            {bhj ? (
              <View style={[d.chip, { backgroundColor: C.green + '33', borderColor: C.green }]}>
                <Text style={d.chipText}>Small (copy)</Text>
              </View>
            ) : (
              <View style={[d.chip, { backgroundColor: C.orange + '33', borderColor: C.orange }]}>
                <Text style={d.chipText}>Small P{n}</Text>
              </View>
            )}
            {!bhj && <Text style={d.shuf}>⇄ shuffled</Text>}
          </View>
        ))}
      </View>
      <Text style={[d.verdict, { color: bhj ? C.green : C.red, marginTop: 12 }]}>
        {bhj ? 'Network: 50 MB × 3 executors = 150 MB' : 'Network: about 20 GB + 50 MB shuffled'}
      </Text>
    </Card>
  );
}

/* 5. AQE ------------------------------------------------------------ */
const BEFORE = [10, 12, 8, 220, 9, 11];
const AFTER = [30, 110, 110, 20];

export function AqeDiagram() {
  const [on, setOn] = useState(false);
  const data = on ? AFTER : BEFORE;
  return (
    <Card
      title="AQE: skew and small partitions"
      caption={
        on
          ? 'AQE merges tiny partitions and splits the skewed one into two balanced tasks.'
          : 'One 220 MB partition makes a slow straggler task. The tiny ones waste scheduling time.'
      }
    >
      <Seg options={[{ k: 'off', t: 'AQE off' }, { k: 'on', t: 'AQE on' }]} value={on ? 'on' : 'off'} onChange={(k) => setOn(k === 'on')} />
      <View style={d.bars}>
        {data.map((v, i) => (
          <View key={i} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}>
            <Text style={d.barVal}>{v}</Text>
            <View
              style={{
                width: '70%',
                height: Math.max(4, (v / 220) * 110),
                borderRadius: 4,
                backgroundColor: on ? C.green : v > 100 ? C.red : C.primary,
              }}
            />
          </View>
        ))}
      </View>
      <Text style={d.axis}>Partition sizes (MB)</Text>
    </Card>
  );
}

/* Registry: topic id -> diagrams ------------------------------------ */
export const diagramsByTopic = {
  'transformations-actions': [LazyPlan],
  'shuffle-partitioning': [ShuffleDiagram, PartitionStepper],
  'joins-broadcast': [BroadcastDiagram],
  'aqe-tuning': [AqeDiagram],
};

const d = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 16, padding: 14, marginTop: 16, borderWidth: 1, borderColor: C.border },
  title: { color: C.text, fontSize: 16, fontWeight: '700', marginBottom: 12 },
  caption: { color: C.sub, fontSize: 13, lineHeight: 19, marginTop: 12 },

  seg: { flexDirection: 'row', backgroundColor: C.bg, borderRadius: 12, padding: 3 },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  segOn: { backgroundColor: C.primary },
  segText: { color: C.sub, fontWeight: '600', fontSize: 13 },

  step: { flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, backgroundColor: C.card2, borderRadius: 10, padding: 12, marginBottom: 8 },
  code: { color: '#a5f3fc', fontSize: 13, fontFamily: 'monospace' },
  tag: { fontSize: 11, fontWeight: '700', marginTop: 3 },
  btn: { flex: 1, paddingVertical: 11, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },

  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginBottom: 8 },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  bigNum: { color: C.text, fontSize: 30, fontWeight: '800' },
  small: { color: C.sub, fontSize: 12 },
  size: { color: C.text, textAlign: 'center', fontWeight: '600', marginBottom: 8 },
  track: { height: 10, borderRadius: 5, backgroundColor: C.border },
  verdict: { textAlign: 'center', fontWeight: '700', marginTop: 10 },

  exec: { flex: 1, backgroundColor: C.card2, borderRadius: 10, padding: 8, gap: 6, alignItems: 'center' },
  execTitle: { color: C.sub, fontSize: 11, fontWeight: '700' },
  chip: { borderWidth: 1, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 4, alignSelf: 'stretch', alignItems: 'center' },
  chipText: { color: C.text, fontSize: 11 },
  shuf: { color: C.orange, fontSize: 11 },

  bars: { flexDirection: 'row', alignItems: 'flex-end', height: 150, marginTop: 14, gap: 6 },
  barVal: { color: C.sub, fontSize: 11, marginBottom: 3 },
  axis: { color: C.sub, fontSize: 11, textAlign: 'center', marginTop: 6 },
});