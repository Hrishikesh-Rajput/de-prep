import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import Pipeline3D, { LAYERS, ITEMS, MAX_YAW } from '../components/Pipeline3D';
import { STAGES, LAYER_OF, ABOUT, workflows } from '../data/workflows';
import { scenes } from '../components/shop';
import { Table } from '../components/shop/kit';
import { customers, products, orders, items } from '../data/shop';

const LAST = LAYERS.length - 1;
const TICK = 60;
const STEP = 0.025; // about 2.4 seconds per layer

const Btn = ({ icon, label, onPress, primary, disabled }) => (
  <Pressable style={[s.btn, primary && { backgroundColor: C.primary }, disabled && { opacity: 0.35 }]} onPress={onPress} disabled={disabled} accessibilityLabel={label || icon}>
    <Ionicons name={icon} size={18} color="#fff" />
    {label ? <Text style={s.btnText}>{label}</Text> : null}
  </Pressable>
);

// The shared example, shown on request above every lesson scene.
function Shop() {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={s.rowStage} onPress={() => setOpen(!open)}>{open ? '▼' : '▶'} MEET CHAIKART, THE SHOP IN EVERY LESSON</Text>
      {open ? (
        <View>
          <Table name="customers" tilt="flat" cols={['cust_id', 'name', 'city', 'phone']} rows={customers} />
          <Table name="products" tilt="flat" color="#0f766e" cols={['prod_id', 'item', 'category', 'price']} rows={products} />
          <Table name="orders" tilt="flat" color="#7c3aed" cols={['order_id', 'cust_id', 'day', 'status']} rows={orders} />
          <Table name="order_items" tilt="flat" color="#b45309" cols={['order_id', 'prod_id', 'qty']} rows={items} />
        </View>
      ) : null}
    </View>
  );
}

// A lesson with its own scene: the scene, then where each idea sits in a data engineer's work.
function SceneWorkflow({ topic, Scene }) {
  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
      <Text style={[s.title, { marginBottom: 8 }]}>{topic.title}</Text>
      <Shop />
      <Scene key={topic.id} />
      <Text style={s.section}>Where you use it at work</Text>
      {workflows[topic.id].uses.map((x) => (
        <View key={x.stage + x.concept} style={[s.row, { padding: 14 }]}>
          <Text style={s.rowStage}>{STAGES[LAYER_OF[x.stage]].name.toUpperCase()}</Text>
          <Text style={s.concept}>{x.concept}</Text>
          <Text style={s.how}>{x.how}</Text>
          <Text style={s.code}>{x.code}</Text>
          <Text style={s.without}>Without it: {x.without}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export default function WorkflowScreen({ route }) {
  const Scene = scenes[route.params.topic.id];
  return Scene ? <SceneWorkflow topic={route.params.topic} Scene={Scene} /> : <PipelineWorkflow route={route} />;
}

function PipelineWorkflow({ route }) {
  const { topic } = route.params;
  const flow = workflows[topic.id];
  const { width } = useWindowDimensions();
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [yaw, setYaw] = useState(-12);
  const [front, setFront] = useState(false);
  const [item, setItem] = useState(null);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setT((v) => Math.min(LAST, v + STEP)), TICK);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (t >= LAST) setPlaying(false);
  }, [t]);

  const selected = Math.round(t);
  const all = flow.uses.map((x) => ({ ...x, layer: LAYER_OF[x.stage] })).sort((a, b) => a.layer - b.layer);
  const uses = all.filter((x) => x.layer === selected);
  const active = new Set(all.map((x) => x.layer));
  const concepts = {};
  active.forEach((i) => {
    const here = all.filter((x) => x.layer === i);
    concepts[i] = here[0].concept + (here.length > 1 ? '  +' + (here.length - 1) + ' more' : '');
  });

  const go = (i, n = null) => {
    setPlaying(false);
    setT(i);
    setItem(n);
  };
  const toggle = () => {
    if (!playing && t >= LAST) setT(0);
    setItem(null);
    setPlaying(!playing);
  };

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 12, paddingBottom: 60 }}>
      <Text style={s.title}>{topic.title}</Text>
      <Text style={s.story}>{flow.story}</Text>

      <View style={s.controls}>
        <Btn icon="chevron-back" onPress={() => go(Math.max(0, selected - 1))} disabled={selected === 0} />
        <Btn icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Run the pipeline'} onPress={toggle} primary />
        <Btn icon="chevron-forward" onPress={() => go(Math.min(LAST, selected + 1))} disabled={selected === LAST} />
        <Btn icon="cube-outline" label={front ? '3D' : 'Flat'} onPress={() => { if (front) setYaw(-12); else setYaw(0); setFront(!front); }} />
      </View>

      <View style={s.board}>
        <Text style={s.boardTitle}>Data Pipeline Overview</Text>
        <Pipeline3D
          width={Math.min(width - 26, 520)}
          active={active}
          concepts={concepts}
          selected={selected}
          item={item}
          t={t}
          onSelect={go}
          yaw={yaw}
          tilt={front ? 0 : 14}
          onYaw={(v) => { setFront(false); setYaw(v); }}
        />
      </View>
      <Text style={s.hint}>Tap any box. Drag sideways to turn it. Coloured layers use this lesson.</Text>
      <View style={s.controls}>
        <Btn icon="arrow-undo" onPress={() => setYaw((v) => Math.max(-MAX_YAW, v - 12))} />
        <Btn icon="arrow-redo" onPress={() => setYaw((v) => Math.min(MAX_YAW, v + 12))} />
      </View>

      <View style={s.card}>
        <Text style={s.kicker}>STAGE {selected + 1} OF {LAYERS.length}</Text>
        <Text style={[s.name, { color: C.orange }]}>{STAGES[selected].name}</Text>
        <Text style={s.role}>{STAGES[selected].role}</Text>
        {item !== null && (
          <Text style={s.about}>
            <Text style={{ fontWeight: '800' }}>{ITEMS[item][3].join(' ')}: </Text>
            {ABOUT[ITEMS[item][2]]}
          </Text>
        )}

        {uses.length ? (
          uses.map((x) => (
            <View key={x.stage + x.concept} style={s.use}>
              <Text style={s.concept}>{x.concept}</Text>
              <Text style={s.how}>{x.how}</Text>
              <Text style={s.code}>{x.code}</Text>
              <Text style={s.without}>Without it: {x.without}</Text>
            </View>
          ))
        ) : (
          <Text style={[s.role, { marginTop: 10 }]}>This lesson is not central here. The data passes through to the next stage.</Text>
        )}
      </View>

      <Text style={s.section}>Where this lesson is used</Text>
      {all.map((x) => (
        <Pressable key={x.stage + x.concept} style={[s.row, x.layer === selected && { borderColor: C.orange }]} onPress={() => go(x.layer)}>
          <Text style={s.rowStage}>{STAGES[x.layer].name}</Text>
          <Text style={s.rowConcept}>{x.concept}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { color: C.text, fontSize: 20, fontWeight: '800' },
  story: { color: C.sub, marginTop: 4, lineHeight: 20 },
  board: { backgroundColor: '#eceef2', borderRadius: 16, marginTop: 12, alignItems: 'center', overflow: 'hidden', paddingBottom: 6 },
  boardTitle: { color: '#0b1120', fontSize: 20, fontWeight: '900', marginTop: 12, marginBottom: 6 },
  hint: { color: C.sub, fontSize: 12, marginTop: 8, textAlign: 'center' },
  controls: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 10 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.card2, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 12 },
  btnText: { color: '#fff', fontWeight: '700' },
  card: { backgroundColor: C.card, borderRadius: 16, borderWidth: 1, borderColor: C.border, padding: 14, marginTop: 14 },
  kicker: { color: C.sub, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  name: { fontSize: 20, fontWeight: '800', marginTop: 2 },
  role: { color: C.sub, marginTop: 4, lineHeight: 20 },
  about: { color: C.text, marginTop: 10, lineHeight: 20 },
  use: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: C.border },
  concept: { color: C.accent, fontWeight: '800', fontSize: 15 },
  how: { color: C.text, marginTop: 4, lineHeight: 20 },
  code: { color: '#a5f3fc', backgroundColor: '#020617', fontFamily: 'monospace', fontSize: 12, padding: 10, borderRadius: 8, marginTop: 8 },
  without: { color: '#fca5a5', marginTop: 8, lineHeight: 19, fontSize: 13 },
  section: { color: C.text, fontSize: 17, fontWeight: '700', marginTop: 22, marginBottom: 8 },
  row: { backgroundColor: C.card, borderRadius: 12, borderWidth: 1, borderColor: C.border, padding: 12, marginBottom: 8 },
  rowStage: { color: C.sub, fontSize: 12, fontWeight: '700' },
  rowConcept: { color: C.text, fontWeight: '700', marginTop: 2 },
});
