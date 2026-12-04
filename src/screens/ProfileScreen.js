import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme';
import { user, modules } from '../data/homeData';
import { allTopics } from '../content';
import { CHALLENGES } from '../data/sqlData';
import { BADGES } from '../data/badges';
import { addDays } from '../services/srs';
import { useProgress } from '../context/ProgressContext';

const WEEKS = 12;
const SIZES = [14, 15, 16, 18, 20, 22];
const heat = (xp) =>
  xp <= 0 ? C.border : xp < 20 ? '#0e4f5c' : xp < 50 ? '#0e7490' : xp < 100 ? '#06b6d4' : '#67e8f9';

const Stat = ({ icon, color, n, l }) => (
  <View style={s.stat}>
    <Ionicons name={icon} size={20} color={color} />
    <Text style={s.statN}>{n}</Text>
    <Text style={s.statL}>{l}</Text>
  </View>
);

const Row = ({ icon, color, title, sub, onPress }) => (
  <Pressable style={s.row} onPress={onPress}>
    <View style={[s.rowIcon, { backgroundColor: color + '26' }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={s.rowTitle}>{title}</Text>
      {sub ? <Text style={s.rowSub}>{sub}</Text> : null}
    </View>
    <Ionicons name="chevron-forward" size={18} color={C.sub} />
  </Pressable>
);

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const P = useProgress();

  const totals = Object.values(P.topicStats).reduce(
    (a, t) => ({ r: a.r + t.right, n: a.n + t.right + t.wrong }),
    { r: 0, n: 0 }
  );
  const accuracy = totals.n ? `${Math.round((totals.r / totals.n) * 100)}%` : '–';
  const cardsReviewed = Object.values(P.activity).reduce((a, d) => a + (d.cards || 0), 0);

  const start = addDays(P.today, -P.todayIdx - 7 * (WEEKS - 1));
  const topicRows = allTopics
    .map((t) => {
      const st = P.topicStats[t.id];
      const n = st ? st.right + st.wrong : 0;
      return { id: t.id, title: t.title, n, acc: n ? st.right / n : 0 };
    })
    .filter((t) => t.n > 0)
    .sort((a, b) => a.acc - b.acc);

  const fs = P.settings.fontSize;
  const fi = Math.max(0, SIZES.indexOf(fs));
  const setFs = (i) => P.setSettings({ fontSize: SIZES[Math.min(SIZES.length - 1, Math.max(0, i))] });

  const confirmReset = () =>
    Alert.alert('Reset all progress?', 'XP, streak, badges, bookmarks, quiz history and roadmap will be erased. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset everything', style: 'destructive', onPress: P.reset },
    ]);

  return (
    <ScrollView
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={s.head}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{user.name}</Text>
          <Text style={s.sub}>Level {P.level} · {P.xp} XP</Text>
          <View style={s.barBg}>
            <View style={[s.barFill, { width: `${P.levelPct * 100}%` }]} />
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={s.grid}>
        <Stat icon="flame" color={C.orange} n={P.streak} l="Streak" />
        <Stat icon="trophy" color={C.accent} n={P.bestStreak} l="Best streak" />
        <Stat icon="flag" color={C.green} n={`${P.completed.length}/${modules.length}`} l="Modules" />
        <Stat icon="book" color={C.primary} n={`${P.readTopics.length}/${allTopics.length}`} l="Topics read" />
        <Stat icon="help-circle" color={C.purple} n={P.answered} l="Answered" />
        <Stat icon="checkmark-done" color={C.green} n={accuracy} l="Accuracy" />
        <Stat icon="albums" color={C.purple} n={cardsReviewed} l="Cards reviewed" />
        <Stat icon="terminal" color={C.green} n={`${P.solved.length}/${CHALLENGES.length}`} l="SQL solved" />
      </View>

      {/* Heatmap */}
      <Text style={s.section}>Activity · last {WEEKS} weeks</Text>
      <View style={[s.card, { flexDirection: 'row', justifyContent: 'center', gap: 4 }]}>
        {Array.from({ length: WEEKS }, (_, w) => (
          <View key={w} style={{ gap: 4 }}>
            {Array.from({ length: 7 }, (_, d) => {
              const date = addDays(start, w * 7 + d);
              const future = date > P.today;
              const xp = P.activity[date]?.xp || 0;
              return (
                <View
                  key={d}
                  style={[
                    s.cell,
                    { backgroundColor: future ? 'transparent' : heat(xp) },
                    date === P.today && { borderWidth: 1.5, borderColor: C.accent },
                  ]}
                />
              );
            })}
          </View>
        ))}
      </View>

      {/* Topic accuracy */}
      <Text style={s.section}>Accuracy by topic</Text>
      <View style={s.card}>
        {topicRows.length === 0 ? (
          <Text style={s.sub}>Answer some quiz questions to see this.</Text>
        ) : (
          topicRows.map((t) => (
            <View key={t.id} style={{ marginBottom: 12 }}>
              <View style={s.between}>
                <Text style={s.rowTitle} numberOfLines={1}>{t.title}</Text>
                <Text style={s.sub}>{Math.round(t.acc * 100)}% · {t.n}</Text>
              </View>
              <View style={s.barBg}>
                <View
                  style={[s.barFill, { width: `${t.acc * 100}%`, backgroundColor: t.acc >= 0.7 ? C.green : t.acc >= 0.4 ? C.orange : C.red }]}
                />
              </View>
            </View>
          ))
        )}
      </View>

      {/* Mock tests */}
      {P.mockHistory.length > 0 && (
        <View>
          <Text style={s.section}>Recent mock tests</Text>
          <View style={s.card}>
            {[...P.mockHistory].reverse().slice(0, 5).map((m, i) => (
              <View key={i} style={[s.between, { paddingVertical: 6 }]}>
                <Text style={s.rowTitle}>{m.date}</Text>
                <Text style={{ color: m.pct >= 0.7 ? C.green : C.red, fontWeight: '800' }}>{Math.round(m.pct * 100)}%</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Shortcuts */}
      <Text style={s.section}>Library</Text>
      <Row icon="trophy-outline" color={C.orange} title="Achievements" sub={`${Object.keys(P.badges).length}/${BADGES.length} badges · reminders`} onPress={() => navigation.navigate('Achievements')} />
      <Row icon="bookmark-outline" color={C.accent} title="Bookmarks" sub={`${P.bookmarks.length} saved`} onPress={() => navigation.navigate('Bookmarks')} />
      <Row icon="briefcase-outline" color={C.primary} title="Interview Bank" onPress={() => navigation.navigate('Interview')} />
      <Row icon="search-outline" color={C.purple} title="Search" onPress={() => navigation.navigate('Search')} />

      {/* Settings */}
      <Text style={s.section}>Settings</Text>
      <View style={s.card}>
        <Text style={s.rowTitle}>Note text size</Text>
        <View style={s.fontRow}>
          <Pressable style={[s.round, fi === 0 && { opacity: 0.4 }]} onPress={() => setFs(fi - 1)}>
            <Text style={s.roundText}>A−</Text>
          </Pressable>
          <Text style={s.fontVal}>{fs} pt</Text>
          <Pressable style={[s.round, fi === SIZES.length - 1 && { opacity: 0.4 }]} onPress={() => setFs(fi + 1)}>
            <Text style={s.roundText}>A+</Text>
          </Pressable>
        </View>
        <Text style={{ color: '#e2e8f0', fontSize: fs, lineHeight: fs * 1.55, marginTop: 12 }}>
          Spark builds a plan first and runs it only when an action is called.
        </Text>
      </View>

      <Pressable style={s.danger} onPress={confirmReset}>
        <Ionicons name="trash-outline" size={18} color={C.red} />
        <Text style={s.dangerText}>Reset all progress</Text>
      </Pressable>

      <Text style={s.version}>DE Prep v1.0 · works offline</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  avatar: { width: 68, height: 68, borderRadius: 34, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800' },
  name: { color: C.text, fontSize: 24, fontWeight: '800' },
  sub: { color: C.sub, fontSize: 13, marginTop: 2 },
  barBg: { height: 8, backgroundColor: C.border, borderRadius: 4, marginTop: 8 },
  barFill: { height: 8, backgroundColor: C.accent, borderRadius: 4 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '23%', backgroundColor: C.card, borderRadius: 14, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  statN: { color: C.text, fontSize: 17, fontWeight: '800', marginTop: 6 },
  statL: { color: C.sub, fontSize: 10, marginTop: 2, textAlign: 'center' },

  section: { color: C.text, fontSize: 18, fontWeight: '700', marginTop: 26, marginBottom: 12 },
  card: { backgroundColor: C.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  cell: { width: 18, height: 18, borderRadius: 4 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 10 },

  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  rowIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { color: C.text, fontWeight: '700', fontSize: 15, flexShrink: 1 },
  rowSub: { color: C.sub, fontSize: 12, marginTop: 2 },

  fontRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 12 },
  round: { width: 54, height: 42, borderRadius: 12, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  roundText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  fontVal: { color: C.text, fontSize: 20, fontWeight: '800' },

  danger: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 22, paddingVertical: 14, borderRadius: 12, borderWidth: 1, borderColor: C.red + '66' },
  dangerText: { color: C.red, fontWeight: '700' },
  version: { color: C.sub, textAlign: 'center', fontSize: 12, marginTop: 18 },
});