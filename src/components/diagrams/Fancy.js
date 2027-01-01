// Animated SVG diagrams: flow, 3D stack, cycle and metric bars. All drawn on the device.
import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { G, Path, Rect, Circle, Polygon, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { C } from '../../theme';
import { Msg, Btn, k } from './parts';

const W = 340;

const ICONS = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-8 16-8 16 0',
  db: 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.500-5',
  app: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  file: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7',
  chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
  cloud: 'M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.500 1.500A3.500 3.500 0 0 0 7 18z',
  check: 'M4 13l5 5L20 6',
  bolt: 'M13 2L5 14h6l-1 8 9-12h-6z',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
};

// Runs the animation for a few seconds after each interaction, then stops to save battery.
function useFlow() {
  const [tick, setTick] = useState(0);
  const [run, setRun] = useState(0);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (!run) return undefined;
    setMoving(true);
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setTick((v) => v + 1);
      if (n >= 80) {
        clearInterval(id);
        setMoving(false);
      }
    }, 60);
    return () => clearInterval(id);
  }, [run]);
  return [tick, moving, () => setRun((v) => v + 1)];
}

const useBoardWidth = () => Math.min(useWindowDimensions().width - 66, 480);
let uid = 0;
const useId = () => useRef('f' + (uid += 1)).current;

const Grad = ({ id, from, to }) => (
  <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <Stop offset="0" stopColor={from} />
    <Stop offset="1" stopColor={to} />
  </LinearGradient>
);

const Icon = ({ name, x, y, size, color = '#fff' }) => (
  <G transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}>
    <Path d={ICONS[name]} stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </G>
);

const Shell = ({ title, children }) => (
  <View style={s.card}>
    <Text style={s.title}>{title}</Text>
    {children}
  </View>
);

const Board = ({ h, children }) => {
  const width = useBoardWidth();
  return (
    <Svg width={width} height={(width * h) / W} viewBox={`0 0 ${W} ${h}`} style={s.board}>
      {children}
    </Svg>
  );
};

/* ---------- 1. Flow: nodes joined by animated paths ---------- */
// nodes: { id: [x, y, icon, label, info] }  links: [[from, to]]
// scenarios: [[button, tone, message, ['a>b', ...]]]
const NW = 86;
const NH = 58;
const TONE_COLOR = { ok: '#22c55e', warn: '#f59e0b', bad: '#ef4444' };

const wire = (a, b) => {
  const vertical = Math.abs(b[1] - a[1]) > NH;
  if (vertical) {
    const dir = b[1] > a[1] ? 1 : -1;
    const y1 = a[1] + (dir * NH) / 2;
    const y2 = b[1] - (dir * NH) / 2;
    const my = (y1 + y2) / 2;
    return [[a[0], y1], [a[0], my], [b[0], my], [b[0], y2]];
  }
  const dir = b[0] > a[0] ? 1 : -1;
  const x1 = a[0] + (dir * NW) / 2;
  const x2 = b[0] - (dir * NW) / 2;
  const mx = (x1 + x2) / 2;
  return [[x1, a[1]], [mx, a[1]], [mx, b[1]], [x2, b[1]]];
};
const toPath = (p) => `M${p[0]}C${p[1]} ${p[2]} ${p[3]}`;
const along = (p, t) => {
  const m = 1 - t;
  const w = [m * m * m, 3 * m * m * t, 3 * m * t * t, t * t * t];
  return [0, 1].map((i) => w.reduce((sum, v, j) => sum + v * p[j][i], 0));
};

export function flow({ title, height, nodes, links, scenarios }) {
  return function FlowDiagram() {
    const [sc, setSc] = useState(0);
    const [node, setNode] = useState(null);
    const [tick, moving, play] = useFlow();
    const id = useId();
    const [, tone, msg, on] = scenarios[sc];
    const color = TONE_COLOR[tone];
    const lit = new Set(on.flatMap((x) => x.split('>')));

    return (
      <Shell title={title}>
        <View style={k.row}>
          {scenarios.map((x, i) => (
            <Btn key={x[0]} t={x[0]} on={sc === i} onPress={() => { setSc(i); setNode(null); play(); }} />
          ))}
        </View>
        <Board h={height}>
          <Defs>
            <Grad id={id + 'on'} from="#3b82f6" to="#6d28d9" />
            <Grad id={id + 'off'} from="#334155" to="#1e293b" />
            <Grad id={id + 'sel'} from="#f59e0b" to="#b45309" />
          </Defs>
          {links.map(([a, b]) => {
            const p = wire(nodes[a], nodes[b]);
            const active = on.includes(a + '>' + b);
            return (
              <G key={a + b}>
                {active ? <Path d={toPath(p)} stroke={color} strokeWidth={9} opacity={0.22} fill="none" /> : null}
                <Path
                  d={toPath(p)}
                  stroke={active ? color : '#33415f'}
                  strokeWidth={active ? 2.5 : 1.5}
                  strokeDasharray={active ? '7 5' : '3 5'}
                  strokeDashoffset={active ? -(tick % 24) : 0}
                  fill="none"
                />
                {active && moving
                  ? [0, 0.5].map((lag) => {
                      const q = along(p, ((tick / 22) + lag) % 1);
                      return <Circle key={lag} cx={q[0]} cy={q[1]} r={4.5} fill="#fff" stroke={color} strokeWidth={2} />;
                    })
                  : null}
              </G>
            );
          })}
          {Object.entries(nodes).map(([key, [x, y, icon, label]]) => {
            const fill = node === key ? 'sel' : lit.has(key) ? 'on' : 'off';
            return (
              <G key={key} onPress={() => { setNode(key); play(); }}>
                <Rect x={x - NW / 2 + 2} y={y - NH / 2 + 5} width={NW} height={NH} rx={13} fill="#000" opacity={0.45} />
                <Rect x={x - NW / 2} y={y - NH / 2} width={NW} height={NH} rx={13} fill={`url(#${id}${fill})`} stroke={lit.has(key) ? color : '#475569'} strokeWidth={1.6} />
                <Rect x={x - NW / 2 + 6} y={y - NH / 2 + 3} width={NW - 12} height={8} rx={4} fill="#fff" opacity={0.12} />
                <Icon name={icon} x={x} y={y - 9} size={22} />
                <SvgText x={x} y={y + 19} fontSize={10} fontWeight="bold" textAnchor="middle" fill="#fff">{label}</SvgText>
              </G>
            );
          })}
        </Board>
        {node ? <Text style={s.info}>{nodes[node][3]}: {nodes[node][4]}</Text> : <Text style={k.hint}>Tap a box to learn what it does.</Text>}
        <Msg tone={tone} text={msg} />
      </Shell>
    );
  };
}

/* ---------- 2. Stack: 3D layers that lift when tapped ---------- */
// layers (top first): [[label, info]]
const HUES = [['#38bdf8', '#0284c7'], ['#818cf8', '#4f46e5'], ['#c084fc', '#9333ea'], ['#f472b6', '#db2777'], ['#fbbf24', '#d97706'], ['#34d399', '#059669']];

export function stack({ title, layers }) {
  return function StackDiagram() {
    const [sel, setSel] = useState(0);
    const id = useId();
    const step = 46;
    const height = 40 + layers.length * step;

    return (
      <Shell title={title}>
        <Board h={height}>
          <Defs>
            {layers.map((_, i) => (
              <Grad key={i} id={id + i} from={HUES[i % 6][0]} to={HUES[i % 6][1]} />
            ))}
          </Defs>
          {layers.map((_, j) => {
            const i = layers.length - 1 - j; // bottom layer first, so upper ones overlap it
            const lift = sel === i ? 14 : 0;
            const y = 44 + i * step - lift;
            const dx = sel === i ? 8 : 0;
            const top = [[40 + dx, y], [90 + dx, y - 22], [310 + dx, y - 22], [260 + dx, y]];
            return (
              <G key={i} onPress={() => setSel(i)}>
                <Polygon points={`${top}`} fill={HUES[i % 6][0]} />
                <Polygon points={`${[260 + dx, y]} ${[310 + dx, y - 22]} ${[310 + dx, y + 4]} ${[260 + dx, y + 26]}`} fill={HUES[i % 6][1]} opacity={0.65} />
                <Rect x={40 + dx} y={y} width={220} height={26} fill={`url(#${id}${i})`} stroke={sel === i ? '#fff' : '#0b1120'} strokeWidth={sel === i ? 2 : 1} />
                <SvgText x={150 + dx} y={y + 17} fontSize={12} fontWeight="bold" textAnchor="middle" fill="#fff">{layers[i][0]}</SvgText>
              </G>
            );
          })}
        </Board>
        <Msg tone="ok" text={layers[sel][0] + ': ' + layers[sel][1]} />
        <Text style={k.hint}>Tap a layer to lift it.</Text>
      </Shell>
    );
  };
}

/* ---------- 3. Cycle: steps on a ring ---------- */
// steps: [[icon, label, info]]
export function cycle({ title, centre, steps }) {
  return function CycleDiagram() {
    const [i, setI] = useState(0);
    const [tick, moving, play] = useFlow();
    const id = useId();
    const R = 100;
    const at = (n) => {
      const a = (n / steps.length) * Math.PI * 2 - Math.PI / 2;
      return [W / 2 + R * 1.18 * Math.cos(a), 140 + R * Math.sin(a)];
    };
    const go = (n) => {
      setI((n + steps.length) % steps.length);
      play();
    };
    const comet = at(i + (moving ? (tick % 30) / 30 : 0));

    return (
      <Shell title={title}>
        <Board h={285}>
          <Defs>
            <Grad id={id + 'on'} from="#22d3ee" to="#2563eb" />
            <Grad id={id + 'off'} from="#334155" to="#1e293b" />
          </Defs>
          <Path d={`M${W / 2} ${140 - R}a${R * 1.18} ${R} 0 1 1 -0.1 0`} stroke="#33415f" strokeWidth={10} fill="none" />
          <Path d={`M${W / 2} ${140 - R}a${R * 1.18} ${R} 0 1 1 -0.1 0`} stroke="#22d3ee" strokeWidth={2} strokeDasharray="6 9" strokeDashoffset={-(tick % 30)} fill="none" />
          <SvgText x={W / 2} y={137} fontSize={15} fontWeight="bold" textAnchor="middle" fill="#fff">{centre}</SvgText>
          <SvgText x={W / 2} y={155} fontSize={11} textAnchor="middle" fill="#94a3b8">{'step ' + (i + 1) + ' of ' + steps.length}</SvgText>
          {moving ? <Circle cx={comet[0]} cy={comet[1]} r={7} fill="#fff" /> : null}
          {steps.map(([icon, label], n) => {
            const [x, y] = at(n);
            return (
              <G key={label} onPress={() => go(n)}>
                {n === i ? <Circle cx={x} cy={y} r={34} fill="#22d3ee" opacity={0.25} /> : null}
                <Circle cx={x + 1} cy={y + 4} r={26} fill="#000" opacity={0.4} />
                <Circle cx={x} cy={y} r={26} fill={`url(#${id}${n === i ? 'on' : 'off'})`} stroke={n === i ? '#fff' : '#475569'} strokeWidth={1.5} />
                <Icon name={icon} x={x} y={y - 7} size={18} />
                <SvgText x={x} y={y + 15} fontSize={8.5} fontWeight="bold" textAnchor="middle" fill="#fff">{label}</SvgText>
              </G>
            );
          })}
        </Board>
        <View style={[k.row, { marginTop: 8 }]}>
          <Btn t="Back" onPress={() => go(i - 1)} />
          <Btn t="Next step" onPress={() => go(i + 1)} />
        </View>
        <Msg tone="ok" text={steps[i][1] + ': ' + steps[i][2]} />
      </Shell>
    );
  };
}

/* ---------- 4. Bars: compare options ---------- */
// metrics: [name]  options: [[label, [0-10 per metric], message]]
export function bars({ title, metrics, options }) {
  return function BarsDiagram() {
    const [sel, setSel] = useState(0);
    const [shown, setShown] = useState(options[0][1]);
    const id = useId();
    const target = options[sel][1];

    useEffect(() => {
      const timer = setInterval(() => {
        setShown((cur) => {
          const next = cur.map((v, i) => (Math.abs(target[i] - v) < 0.2 ? target[i] : v + (target[i] - v) * 0.3));
          if (next.every((v, i) => v === target[i])) clearInterval(timer);
          return next;
        });
      }, 40);
      return () => clearInterval(timer);
    }, [sel]);

    return (
      <Shell title={title}>
        <View style={k.row}>
          {options.map((o, i) => (
            <Btn key={o[0]} t={o[0]} on={sel === i} onPress={() => setSel(i)} />
          ))}
        </View>
        <Board h={metrics.length * 44 + 10}>
          <Defs>
            {metrics.map((_, i) => (
              <Grad key={i} id={id + i} from={HUES[i % 6][0]} to={HUES[i % 6][1]} />
            ))}
          </Defs>
          {metrics.map((name, i) => {
            const y = i * 44 + 8;
            const w = Math.max(16, shown[i] * 31);
            return (
              <G key={name}>
                <SvgText x={6} y={y + 9} fontSize={11} fontWeight="bold" fill="#cbd5e1">{name}</SvgText>
                <Rect x={6} y={y + 15} width={310} height={16} rx={8} fill="#1a2540" />
                <Rect x={6} y={y + 15} width={w} height={16} rx={8} fill={`url(#${id}${i})`} />
                <Rect x={10} y={y + 17} width={Math.max(0, w - 8)} height={4} rx={2} fill="#fff" opacity={0.28} />
                <Circle cx={6 + w - 8} cy={y + 23} r={5} fill="#fff" />
              </G>
            );
          })}
        </Board>
        <Msg tone="ok" text={options[sel][2]} />
        <Text style={k.hint}>Longer bar means more. Scores are a rough guide.</Text>
      </Shell>
    );
  };
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 18, padding: 14, marginVertical: 14, borderWidth: 1, borderColor: C.accent + '66' },
  title: { color: C.text, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  board: { alignSelf: 'center', backgroundColor: C.bg, borderRadius: 14 },
  info: { color: C.text, marginTop: 10, lineHeight: 20 },
});
