import { useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, StyleSheet, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { outline } from '../data/outline';
import { moduleContent } from '../content';
import { useProgress } from '../context/ProgressContext';

const fallback = { 1: 8, 2: 12, 3: 10, 4: 8, 5: 10, 7: 10, 8: 8, 9: 6, 10: 8, 13: 6, 15: 10, 16: 10 };
const count = (m) => (m.active ? moduleContent(m.id).plan?.length ?? moduleContent(m.id).topics.length : outline[m.id]?.length ?? fallback[m.id] ?? 8);
const FILTERS = ['All', 'Completed', 'Up next', 'Locked'];

export default function LearnScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { completed } = useProgress();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');
  const [sheet, setSheet] = useState(null);

  const currentId = modules.find((m) => !completed.includes(m.id))?.id ?? null;
  const statusOf = (id) => (completed.includes(id) ? 'done' : id === currentId ? 'current' : 'locked');

  const data = modules.filter((m) => {
    const st = statusOf(m.id);
    const matchQ = m.title.toLowerCase().includes(q.trim().toLowerCase());
    const matchF =
      filter === 'All' ||
      (filter === 'Completed' && st === 'done') ||
      (filter === 'Up next' && st === 'current') ||
      (filter === 'Locked' && st === 'locked');
    return matchQ && matchF;
  });

  const open = (m) => (m.active ? navigation.navigate('Topics', { moduleId: m.id }) : setSheet(m));

  const renderItem = ({ item: m }) => {
    const st = statusOf(m.id);
    const color = st === 'done' ? C.green : st === 'current' ? C.accent : C.sub;
    const progress = st === 'done' ? 1 : 0;
    const dim = st === 'locked' && !m.active;

    return (
      <Pressable
        style={[s.card, st === 'done' && s.cardDone, st === 'current' && s.cardCurrent, dim && { opacity: 0.55 }]}
        onPress={() => open(m)}
      >
        <View style={s.topRow}>
          <View style={[s.iconBox, { backgroundColor: color + '22' }]}>
            <Ionicons name={st === 'done' ? 'checkmark' : m.icon} size={24} color={color} />
          </View>
          <Text style={s.num}>{String(m.id).padStart(2, '0')}</Text>
        </View>
        <Text style={s.title} numberOfLines={1}>{m.title}</Text>
        <Text style={s.sub}>{count(m)} topics</Text>
        <View style={s.barBg}>
          <View style={[s.barFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
        </View>
        <View style={s.foot}>
          <Text style={[s.pct, { color }]}>
            {st === 'done' ? 'Completed' : st === 'current' ? 'Up next' : 'Locked'}
          </Text>
          {st === 'locked' && <Ionicons name="lock-closed" size={12} color={C.sub} />}
          {st === 'current' && <Ionicons name="play-circle" size={14} color={C.accent} />}
        </View>
      </Pressable>
    );
  };

  const list = sheet ? outline[sheet.id] : null;
  const sheetStatus = sheet ? statusOf(sheet.id) : null;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top + 12 }}>
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={s.h1}>Learn</Text>
        <Text style={s.h1Sub}>{completed.length}/{modules.length} modules completed</Text>

        <View style={s.search}>
          <Ionicons name="search" size={18} color={C.sub} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search modules"
            placeholderTextColor={C.sub}
            style={s.input}
          />
          {q.length > 0 && (
            <Pressable onPress={() => setQ('')}>
              <Ionicons name="close-circle" size={18} color={C.sub} />
            </Pressable>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
          {FILTERS.map((f) => (
            <Pressable key={f} onPress={() => setFilter(f)} style={[s.fChip, filter === f && s.fChipOn]}>
              <Text style={[s.fText, filter === f && { color: '#fff' }]}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(m) => String(m.id)}
        numColumns={2}
        renderItem={renderItem}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 12 }}
        ListEmptyComponent={<Text style={{ color: C.sub, textAlign: 'center', marginTop: 40 }}>No modules found</Text>}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={!!sheet} transparent animationType="slide" onRequestClose={() => setSheet(null)}>
        <Pressable style={s.backdrop} onPress={() => setSheet(null)} />
        <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={s.handle} />
          <View style={s.sheetHead}>
            <Text style={s.sheetTitle}>{sheet?.title}</Text>
            <Pressable onPress={() => setSheet(null)}>
              <Ionicons name="close" size={24} color={C.sub} />
            </Pressable>
          </View>
          <View style={s.soon}>
            <Ionicons
              name={sheetStatus === 'done' ? 'checkmark-circle' : 'time-outline'}
              size={14}
              color={sheetStatus === 'done' ? C.green : C.orange}
            />
            <Text style={[s.soonText, sheetStatus === 'done' && { color: C.green }]}>
              {sheetStatus === 'done' ? 'Completed on the roadmap' : 'Content coming soon'}
            </Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            {list ? (
              list.map((t, i) => (
                <View key={t} style={s.topic}>
                  <Text style={s.topicNum}>{i + 1}</Text>
                  <Text style={s.topicText}>{t}</Text>
                </View>
              ))
            ) : (
              <Text style={{ color: C.sub, marginTop: 10 }}>Topic outline will be added when this module is built.</Text>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  h1: { color: C.text, fontSize: 28, fontWeight: '800' },
  h1Sub: { color: C.sub, marginTop: 2, marginBottom: 16 },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, paddingHorizontal: 14, height: 46, borderWidth: 1, borderColor: C.border },
  input: { flex: 1, color: C.text, marginLeft: 10, fontSize: 15 },
  fChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, marginRight: 10 },
  fChipOn: { backgroundColor: C.primary, borderColor: C.primary },
  fText: { color: C.sub, fontSize: 13, fontWeight: '600' },

  card: { flex: 1, backgroundColor: C.card, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: C.border },
  cardDone: { borderColor: C.green + '88' },
  cardCurrent: { borderColor: C.accent, borderWidth: 2 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconBox: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  num: { color: C.sub, fontSize: 12, fontWeight: '700' },
  title: { color: C.text, fontSize: 16, fontWeight: '700', marginTop: 12 },
  sub: { color: C.sub, fontSize: 12, marginTop: 2 },
  barBg: { height: 5, backgroundColor: C.border, borderRadius: 3, marginTop: 12 },
  barFill: { height: 5, borderRadius: 3 },
  foot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  pct: { fontSize: 11, fontWeight: '600' },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 10, maxHeight: '75%' },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: C.border, marginBottom: 14 },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sheetTitle: { color: C.text, fontSize: 22, fontWeight: '800' },
  soon: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6, marginBottom: 12 },
  soonText: { color: C.orange, fontSize: 13, fontWeight: '600' },
  topic: { flexDirection: 'row', paddingVertical: 11, borderTopWidth: 1, borderTopColor: C.border },
  topicNum: { color: C.accent, fontWeight: '800', width: 28 },
  topicText: { color: C.text, flex: 1, fontSize: 15, lineHeight: 20 },
});