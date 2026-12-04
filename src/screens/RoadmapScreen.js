import { useEffect, useRef, useState } from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet, Modal, Animated, Alert, useWindowDimensions,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { outline } from '../data/outline';
import { moduleContent } from '../content';
import { useProgress } from '../context/ProgressContext';

const ROW = 130;
const NODE = 68;
const TOP = 56;

function Pulse({ size }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(v, { toValue: 1, duration: 1400, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [v]);
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] });
  const opacity = v.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] });
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', width: size, height: size, borderRadius: size / 2,
        backgroundColor: C.accent, transform: [{ scale }], opacity,
      }}
    />
  );
}

const seg = (a, b) => {
  const my = (a.y + b.y) / 2;
  return `M ${a.x} ${a.y} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
};

export default function RoadmapScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { completed, ready, complete, undo, reset } = useProgress();
  const [sheet, setSheet] = useState(null);
  const scrollRef = useRef(null);

  const total = modules.length;
  const currentId = modules.find((m) => !completed.includes(m.id))?.id ?? null;
  const pct = Math.round((completed.length / total) * 100);
  const statusOf = (id) => (completed.includes(id) ? 'done' : id === currentId ? 'current' : 'locked');

  const amp = (width - NODE - 70) / 2;
  const pts = modules.map((m, i) => ({
    x: width / 2 + amp * Math.sin(i * 1.1),
    y: TOP + i * ROW + NODE / 2,
  }));
  const height = TOP + total * ROW + 60;

  const scrollToCurrent = () => {
    const idx = modules.findIndex((m) => m.id === currentId);
    const y = idx < 0 ? 0 : Math.max(0, pts[idx].y - 260);
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(scrollToCurrent, 350);
    return () => clearTimeout(t);
  }, [ready, currentId]);

  const confirmReset = () =>
    Alert.alert('Reset roadmap?', 'All modules will be locked again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: reset },
    ]);

  const m = sheet;
  const st = m ? statusOf(m.id) : null;
  const list = m ? (m.active ? (moduleContent(m.id).plan?.map((p) => p.title) ?? moduleContent(m.id).topics.map((t) => t.title)) : outline[m.id]) : null;  const prev = m ? modules.find((x) => x.id === m.id - 1) : null;

  const finish = () => {
    complete(m.id);
    setSheet(null);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <View style={s.headRow}>
          <View>
            <Text style={s.h1}>Roadmap</Text>
            <Text style={s.h1Sub}>Complete a module to unlock the next</Text>
          </View>
          <Pressable onPress={confirmReset} style={s.resetBtn}>
            <Ionicons name="refresh" size={18} color={C.sub} />
          </Pressable>
        </View>
        <View style={s.statRow}>
          <View style={s.levelChip}>
            <Ionicons name="trophy" size={14} color={C.orange} />
            <Text style={s.levelText}>
              {currentId ? `Level ${completed.length + 1}` : 'Max level'}
            </Text>
          </View>
          <Text style={s.count}>{completed.length}/{total} modules · {pct}%</Text>
        </View>
        <View style={s.barBg}>
          <View style={[s.barFill, { width: `${pct}%` }]} />
        </View>
      </View>

      {/* Path */}
      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        <View style={{ width, height }}>
          <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
            {pts.slice(0, -1).map((p, i) => {
              const done = completed.includes(modules[i].id);
              return (
                <Path
                  key={i}
                  d={seg(p, pts[i + 1])}
                  stroke={done ? C.green : C.border}
                  strokeWidth={done ? 8 : 6}
                  strokeLinecap="round"
                  strokeDasharray={done ? undefined : '1 14'}
                  fill="none"
                />
              );
            })}
          </Svg>

          {modules.map((mod, i) => {
            const state = statusOf(mod.id);
            const p = pts[i];
            const bg = state === 'done' ? C.green : state === 'current' ? C.accent : C.card2;
            const edge = state === 'done' ? '#15803d' : state === 'current' ? '#0e7490' : '#0f172a';
            const icon = state === 'done' ? 'checkmark' : state === 'locked' ? 'lock-closed' : mod.icon;
            return (
              <Pressable
                key={mod.id}
                onPress={() => setSheet(mod)}
                style={{ position: 'absolute', left: p.x - 65, top: p.y - NODE / 2, width: 130, alignItems: 'center' }}
              >
                {state === 'current' && (
                  <View style={s.startPill}>
                    <Text style={s.startText}>START</Text>
                  </View>
                )}
                <View style={{ width: NODE, height: NODE, alignItems: 'center', justifyContent: 'center' }}>
                  {state === 'current' && <Pulse size={NODE} />}
                  <View
                    style={[
                      s.node,
                      { backgroundColor: bg, borderBottomColor: edge },
                      state === 'locked' && { borderColor: C.border },
                    ]}
                  >
                    <Ionicons name={icon} size={30} color={state === 'locked' ? C.sub : '#fff'} />
                  </View>
                </View>
                <Text
                  numberOfLines={2}
                  style={[s.label, state === 'locked' && { color: C.sub }, state === 'current' && { color: C.accent }]}
                >
                  {String(mod.id).padStart(2, '0')} · {mod.title}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Module sheet */}
      <Modal visible={!!m} transparent animationType="slide" onRequestClose={() => setSheet(null)}>
        <Pressable style={s.backdrop} onPress={() => setSheet(null)} />
        {m && (
          <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={s.handle} />
            <View style={s.sheetHead}>
              <View style={{ flex: 1 }}>
                <Text style={s.sheetNum}>MODULE {String(m.id).padStart(2, '0')}</Text>
                <Text style={s.sheetTitle}>{m.title}</Text>
              </View>
              <View
                style={[
                  s.badge,
                  { backgroundColor: (st === 'done' ? C.green : st === 'current' ? C.accent : C.sub) + '26' },
                ]}
              >
                <Text style={[s.badgeText, { color: st === 'done' ? C.green : st === 'current' ? C.accent : C.sub }]}>
                  {st === 'done' ? 'Completed' : st === 'current' ? 'In progress' : 'Locked'}
                </Text>
              </View>
            </View>

            {st === 'locked' && (
              <View style={s.lockNote}>
                <Ionicons name="lock-closed" size={14} color={C.orange} />
                <Text style={s.lockText}>Complete "{prev?.title}" to unlock this module.</Text>
              </View>
            )}

            <Text style={s.listHead}>{list ? `${list.length} topics` : 'Topics'}</Text>
            <ScrollView style={{ maxHeight: 220 }} showsVerticalScrollIndicator={false}>
              {list ? (
                list.map((t, i) => (
                  <View key={t} style={s.topic}>
                    <Text style={s.topicNum}>{i + 1}</Text>
                    <Text style={s.topicText}>{t}</Text>
                  </View>
                ))
              ) : (
                <Text style={{ color: C.sub, paddingVertical: 8 }}>Topic outline will be added when this module is built.</Text>
              )}
            </ScrollView>

            {st === 'current' && (
              <View style={{ marginTop: 14, gap: 10 }}>
                {m.active ? (
                  <Pressable
                    style={[s.btn, { backgroundColor: C.primary }]}
                    onPress={() => { setSheet(null); navigation.navigate('Topics', { moduleId: m.id }); }}
                  >
                    <Text style={s.btnText}>Start learning</Text>
                  </Pressable>
                ) : (
                  <View style={[s.btn, { backgroundColor: C.card2 }]}>
                    <Text style={[s.btnText, { color: C.sub }]}>Content coming soon</Text>
                  </View>
                )}
                <Pressable style={[s.btn, { backgroundColor: C.green }]} onPress={finish}>
                  <Ionicons name="checkmark-circle" size={18} color="#fff" />
                  <Text style={s.btnText}>Mark as complete</Text>
                </Pressable>
              </View>
            )}

            {st === 'done' && (
              <View style={{ marginTop: 14, gap: 10 }}>
                {m.active && (
                  <Pressable
                    style={[s.btn, { backgroundColor: C.primary }]}
                    onPress={() => { setSheet(null); navigation.navigate('Topics', { moduleId: m.id }); }}
                  >
                    <Text style={s.btnText}>Review</Text>
                  </Pressable>
                )}
                <Pressable
                  style={[s.btn, { backgroundColor: C.card2 }]}
                  onPress={() => { undo(m.id); setSheet(null); }}
                >
                  <Text style={[s.btnText, { color: C.sub }]}>Undo completion</Text>
                </Pressable>
              </View>
            )}
          </View>
        )}
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 14, backgroundColor: C.bg, borderBottomWidth: 1, borderBottomColor: C.border },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  h1: { color: C.text, fontSize: 28, fontWeight: '800' },
  h1Sub: { color: C.sub, marginTop: 2 },
  resetBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  levelChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.card, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, borderWidth: 1, borderColor: C.border },
  levelText: { color: C.text, fontWeight: '700', fontSize: 13 },
  count: { color: C.sub, fontSize: 13 },
  barBg: { height: 8, backgroundColor: C.border, borderRadius: 4, marginTop: 10 },
  barFill: { height: 8, backgroundColor: C.green, borderRadius: 4 },

  node: { width: NODE, height: NODE, borderRadius: NODE / 2, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent', borderBottomWidth: 6 },
  label: { color: C.text, fontSize: 12, fontWeight: '600', textAlign: 'center', marginTop: 8, width: 120 },
  startPill: { position: 'absolute', top: -30, backgroundColor: C.accent, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, zIndex: 2 },
  startText: { color: '#0b1120', fontWeight: '800', fontSize: 11, letterSpacing: 1 },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 10 },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: C.border, marginBottom: 14 },
  sheetHead: { flexDirection: 'row', alignItems: 'center' },
  sheetNum: { color: C.sub, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  sheetTitle: { color: C.text, fontSize: 22, fontWeight: '800', marginTop: 2 },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  lockNote: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  lockText: { color: C.orange, fontSize: 13, flex: 1 },
  listHead: { color: C.text, fontWeight: '700', marginTop: 16, marginBottom: 4 },
  topic: { flexDirection: 'row', paddingVertical: 9, borderTopWidth: 1, borderTopColor: C.border },
  topicNum: { color: C.accent, fontWeight: '800', width: 26 },
  topicText: { color: C.text, flex: 1, fontSize: 14, lineHeight: 19 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 12 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});