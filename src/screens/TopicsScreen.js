import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { moduleContent } from '../content';
import { useProgress } from '../context/ProgressContext';

const levelColor = { Easy: C.green, Medium: C.orange, Hard: C.red };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (d) => {
  const [, m, day] = d.split('-');
  return `${Number(day)} ${MON[Number(m) - 1]}`;
};

export default function TopicsScreen({ navigation, route }) {
  const moduleId = route.params?.moduleId ?? 6;
  const mod = modules.find((m) => m.id === moduleId);
  const { topics, questions, flashcards, plan } = moduleContent(moduleId);
  const { readTopics, today } = useProgress();

  const byId = Object.fromEntries(topics.map((t) => [t.id, t]));
  const items = plan
    ? plan.flatMap((p, i) => {
        const out = [];
        if (i === 0 || plan[i - 1].phase !== p.phase) out.push({ kind: 'phase', key: `ph-${p.phase}`, title: p.phase });
        out.push({ kind: 'lesson', key: p.id, n: p.n, title: p.title, date: p.date, topic: byId[p.id] });
        return out;
      })
    : topics.map((t, i) => ({ kind: 'lesson', key: t.id, n: i + 1, title: t.title, topic: t }));

  const total = plan ? plan.length : topics.length;
  const read = topics.filter((t) => readTopics.includes(t.id)).length;

  const Header = (
    <View style={{ marginBottom: 8 }}>
      <View style={s.banner}>
        <Ionicons name={mod?.icon || 'cube-outline'} size={30} color={C.accent} />
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text style={s.bTitle}>Module {moduleId} · {mod?.title}</Text>
          <Text style={s.bSub}>{topics.length}/{total} lessons ready · {questions.length} questions · {flashcards.length} cards</Text>
          <Text style={s.bSub}>{read}/{total} read</Text>
        </View>
      </View>
      <View style={s.btnRow}>
        <Pressable style={[s.btn, { backgroundColor: C.primary }]} onPress={() => navigation.navigate('Quiz', { moduleId })}>
          <Ionicons name="help-circle-outline" size={18} color="#fff" />
          <Text style={s.btnText}>Module quiz</Text>
        </Pressable>
        <Pressable style={[s.btn, { backgroundColor: C.purple }]} onPress={() => navigation.navigate('Flashcards')}>
          <Ionicons name="albums-outline" size={18} color="#fff" />
          <Text style={s.btnText}>Flashcards</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      data={items}
      keyExtractor={(it) => it.key}
      ListHeaderComponent={Header}
      renderItem={({ item }) => {
        if (item.kind === 'phase') return <Text style={s.phase}>{item.title}</Text>;
        const t = item.topic;
        const isRead = !!t && readTopics.includes(t.id);
        const lv = t?.level;
        const isToday = item.date === today;
        return (
          <Pressable
            disabled={!t}
            style={[s.row, !t && { opacity: 0.5 }, isToday && { borderColor: C.accent }]}
            onPress={() => navigation.navigate('Note', { topic: t })}
          >
            <View style={[s.idx, isRead && { backgroundColor: C.green + '33' }]}>
              {isRead ? (
                <Ionicons name="checkmark" size={18} color={C.green} />
              ) : t ? (
                <Text style={s.idxText}>{item.n}</Text>
              ) : (
                <Ionicons name="lock-closed" size={14} color={C.sub} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.tTitle}>{item.n ? `${item.n}. ` : ''}{item.title}</Text>
              <View style={s.meta}>
                {lv ? (
                  <View style={[s.tag, { backgroundColor: levelColor[lv] + '26' }]}>
                    <Text style={[s.tagText, { color: levelColor[lv] }]}>{lv}</Text>
                  </View>
                ) : (
                  <Text style={s.min}>Coming soon</Text>
                )}
                {t ? <Text style={s.min}>~{t.mins || 5} min read</Text> : null}
                {item.date ? <Text style={s.min}>{fmt(item.date)}</Text> : null}
                {isToday ? (
                  <View style={s.today}>
                    <Text style={s.todayText}>TODAY</Text>
                  </View>
                ) : null}
              </View>
            </View>
            {t ? <Ionicons name="chevron-forward" size={20} color={C.sub} /> : null}
          </Pressable>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: C.border },
  bTitle: { color: C.text, fontSize: 18, fontWeight: '700' },
  bSub: { color: C.sub, marginTop: 3, fontSize: 13 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  btn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 13, borderRadius: 12 },
  btnText: { color: '#fff', fontWeight: '700' },
  phase: { color: C.accent, fontSize: 13, fontWeight: '800', letterSpacing: 0.5, marginTop: 24, marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, padding: 14, borderRadius: 16, marginTop: 10, borderWidth: 1, borderColor: C.border },
  idx: { width: 36, height: 36, borderRadius: 12, backgroundColor: C.card2, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  idxText: { color: C.accent, fontWeight: '800' },
  tTitle: { color: C.text, fontSize: 15, fontWeight: '600', lineHeight: 20 },
  meta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 6 },
  tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  tagText: { fontSize: 11, fontWeight: '700' },
  min: { color: C.sub, fontSize: 12 },
  today: { backgroundColor: C.accent, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  todayText: { color: '#0b1120', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
});