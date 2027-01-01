import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProgressRing from '../components/ProgressRing';
import { C } from '../theme';
import { allTopics as topics, allFlashcards as flashcards } from '../content';
import { user, modules, tips } from '../data/homeData';
import { useProgress } from '../context/ProgressContext';
import { isDue } from '../services/srs';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const tip = tips[new Date().getDate() % tips.length];
const Q_TARGET = 10;
const T_TARGET = 2;

const Section = ({ title, right }) => (
  <View style={s.secRow}>
    <Text style={s.secTitle}>{title}</Text>
    {right ? <Text style={s.secRight}>{right}</Text> : null}
  </View>
);

const Stat = ({ n, l }) => (
  <View style={{ alignItems: 'center' }}>
    <Text style={s.statN}>{n}</Text>
    <Text style={s.statL}>{l}</Text>
  </View>
);

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const P = useProgress();

  const resumeTopic = topics.find((t) => t.id === P.lastTopic) || topics[0];
  const resumeModule = modules.find((m) => m.id === resumeTopic.moduleId);
  const moduleTopics = topics.filter((t) => t.moduleId === resumeTopic.moduleId);
  const moduleRead = moduleTopics.filter((t) => P.readTopics.includes(t.id)).length;
  const readPct = moduleRead / moduleTopics.length;

  const cardsDue = flashcards.filter((f) => isDue(P.cards[f.id], P.today)).length;
  const qDone = P.todayStats.questions;
  const tDone = P.todayStats.topicIds.length;

  const maxXp = Math.max(...P.weekXp, 1);
  const weekTotal = P.weekXp.reduce((a, b) => a + b, 0);

  const weak = topics
    .map((t) => {
      const st = P.topicStats[t.id];
      const n = st ? st.right + st.wrong : 0;
      return { id: t.id, title: t.title, n, acc: n ? st.right / n : 1 };
    })
    .filter((w) => w.n >= 2 && w.acc < 0.7)
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 5);

  const totals = Object.values(P.topicStats).reduce(
    (a, t) => ({ r: a.r + t.right, n: a.n + t.right + t.wrong }),
    { r: 0, n: 0 }
  );
  const accuracy = totals.n ? `${Math.round((totals.r / totals.n) * 100)}%` : '–';

  const soon = (name) => Alert.alert(name, 'Coming in the next part.');

  const actions = [
    { label: 'Quiz', icon: 'help-circle-outline', color: C.primary, onPress: () => navigation.navigate('Quiz') },
    { label: 'Flashcards', icon: 'albums-outline', color: C.purple, onPress: () => navigation.navigate('Flashcards') },
    { label: 'SQL Lab', icon: 'terminal-outline', color: C.green, onPress: () => navigation.navigate('SQL') },
    { label: 'Mock Test', icon: 'timer-outline', color: C.orange, onPress: () => navigation.navigate('Mock') },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 40, paddingHorizontal: 20 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.hello}>{greeting()},</Text>
          <Text style={s.name}>{user.name}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Pressable style={s.iconBtn} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search-outline" size={20} color={C.accent} />
          </Pressable>
          <Pressable style={s.iconBtn} onPress={() => navigation.navigate('Achievements')}>
            <Ionicons name="trophy-outline" size={20} color={C.orange} />
          </Pressable>
          <View style={s.streakPill}>
            <Ionicons name="flame" size={20} color={P.streak > 0 ? C.orange : C.sub} />
            <Text style={s.streakText}>{P.streak}</Text>
          </View>
        </View>
      </View>

      {/* Level */}
      <View style={s.xpRow}>
        <Text style={s.xpLevel}>Level {P.level}</Text>
        <View style={s.xpBarBg}>
          <View style={[s.xpBarFill, { width: `${P.levelPct * 100}%` }]} />
        </View>
        <Text style={s.xpSub}>{P.xp % 100}/100 XP</Text>
      </View>

      {/* Continue learning */}
      <LinearGradient colors={['#1d4ed8', '#7c3aed']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hero}>
        <Text style={s.heroLabel}>{P.lastTopic ? 'CONTINUE LEARNING' : 'START LEARNING'}</Text>
        <Text style={s.heroTitle}>{resumeTopic.title}</Text>
        <Text style={s.heroSub}>Module {resumeModule.id} · {resumeModule.title}</Text>
        <View style={s.barBg}>
          <View style={[s.barFill, { width: `${readPct * 100}%` }]} />
        </View>
        <View style={s.heroFoot}>
          <Text style={s.heroPct}>{moduleRead}/{moduleTopics.length} topics read</Text>
          <Pressable style={s.resumeBtn} onPress={() => navigation.navigate('Note', { topic: resumeTopic })}>
            <Text style={s.resumeText}>{P.lastTopic ? 'Resume' : 'Start'}</Text>
            <Ionicons name="arrow-forward" size={16} color="#1d4ed8" />
          </Pressable>
        </View>
      </LinearGradient>

      {/* Daily goal */}
      <Section title="Today's goal" />
      <View style={s.card}>
        <ProgressRing size={110} progress={Math.min(1, qDone / Q_TARGET)} color={C.accent}>
          <Text style={s.ringBig}>{Math.min(qDone, Q_TARGET)}/{Q_TARGET}</Text>
          <Text style={s.ringSmall}>questions</Text>
        </ProgressRing>
        <View style={{ flex: 1, marginLeft: 20 }}>
          <View style={s.goalRow}>
            <Ionicons name="book-outline" size={18} color={C.primary} />
            <Text style={s.goalText}>Topics {Math.min(tDone, T_TARGET)}/{T_TARGET}</Text>
          </View>
          <View style={s.goalRow}>
            <Ionicons name="albums-outline" size={18} color={C.purple} />
            <Text style={s.goalText}>{cardsDue} cards due</Text>
          </View>
          <Pressable style={s.smallBtn} onPress={() => navigation.navigate('Flashcards')}>
            <Text style={s.smallBtnText}>{cardsDue ? 'Review cards' : 'All caught up'}</Text>
          </Pressable>
        </View>
      </View>

      {/* Weekly activity */}
      <Section title="This week" right={`${weekTotal} XP`} />
      <View style={[s.card, { justifyContent: 'space-between', alignItems: 'flex-end', height: 130 }]}>
        {P.weekXp.map((m, i) => (
          <View key={i} style={{ alignItems: 'center', flex: 1 }}>
            <View
              style={{
                width: 18,
                height: Math.max(6, (m / maxXp) * 60),
                borderRadius: 6,
                backgroundColor: i === P.todayIdx ? C.accent : m > 0 ? C.primary : C.border,
              }}
            />
            <Text style={[s.dayText, i === P.todayIdx && { color: C.accent, fontWeight: '700' }]}>{DAYS[i]}</Text>
          </View>
        ))}
      </View>

      {/* Quick actions */}
      <Section title="Practice" />
      <View style={s.actionRow}>
        {actions.map((a) => (
          <Pressable key={a.label} style={s.action} onPress={a.onPress}>
            <View style={[s.actionIcon, { backgroundColor: a.color + '26' }]}>
              <Ionicons name={a.icon} size={24} color={a.color} />
            </View>
            <Text style={s.actionLabel}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Weak topics */}
      <Section title="Weak topics" right={weak.length ? 'Tap to practice' : ''} />
      {weak.length ? (
        <View style={s.chipWrap}>
          {weak.map((w) => (
            <Pressable key={w.id} style={s.chip} onPress={() => navigation.navigate('Quiz', { topicId: w.id })}>
              <Ionicons name="alert-circle-outline" size={14} color={C.red} />
              <Text style={s.chipText}>{w.title} · {Math.round(w.acc * 100)}%</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Text style={{ color: C.sub }}>None yet. Answer a few quiz questions and weak topics show up here.</Text>
      )}

      {/* Modules */}
      <Section title="Modules" right={`${P.completed.length}/${modules.length} done`} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20 }}>
        {modules.map((m) => {
          const done = P.completed.includes(m.id);
          return (
            <Pressable
              key={m.id}
              style={[s.mod, !m.active && !done && { opacity: 0.45 }, done && { borderColor: C.green }]}
              onPress={() => (m.active ? navigation.navigate('Topics', { moduleId: m.id }) : soon(m.title))}
            >
              <Ionicons name={done ? 'checkmark-circle' : m.icon} size={26} color={done ? C.green : m.active ? C.accent : C.sub} />
              <Text style={s.modNum}>{String(m.id).padStart(2, '0')}</Text>
              <Text style={s.modTitle} numberOfLines={2}>{m.title}</Text>
              {!m.active && !done && <Ionicons name="lock-closed" size={12} color={C.sub} style={{ position: 'absolute', top: 10, right: 10 }} />}
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Stats strip */}
      <View style={[s.card, { marginTop: 24, justifyContent: 'space-around' }]}>
        <Stat n={`${P.readTopics.length}/${topics.length}`} l="Topics read" />
        <Stat n={accuracy} l="Accuracy" />
        <Stat n={P.xp} l="Total XP" />
        <Stat n={P.bestStreak} l="Best streak" />
      </View>

      {/* Tip */}
      <View style={s.tip}>
        <Ionicons name="bulb-outline" size={22} color={C.orange} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={s.tipTitle}>Tip of the day</Text>
          <Text style={s.tipText}>{tip}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  hello: { color: C.sub, fontSize: 15 },
  name: { color: C.text, fontSize: 26, fontWeight: '800' },
  streakPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: C.border },
  streakText: { color: C.text, fontWeight: '700', fontSize: 16, marginLeft: 6 },

  xpRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18, gap: 10 },
  xpLevel: { color: C.accent, fontWeight: '800', fontSize: 13 },
  xpBarBg: { flex: 1, height: 8, backgroundColor: C.border, borderRadius: 4 },
  xpBarFill: { height: 8, backgroundColor: C.accent, borderRadius: 4 },
  xpSub: { color: C.sub, fontSize: 12 },

  hero: { borderRadius: 20, padding: 20 },
  heroLabel: { color: '#c7d2fe', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 6 },
  heroSub: { color: '#e0e7ff', marginTop: 2 },
  barBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 4, marginTop: 16 },
  barFill: { height: 8, backgroundColor: '#fff', borderRadius: 4 },
  heroFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  heroPct: { color: '#e0e7ff' },
  resumeBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, gap: 6 },
  resumeText: { color: '#1d4ed8', fontWeight: '700' },

  secRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 26, marginBottom: 12 },
  secTitle: { color: C.text, fontSize: 18, fontWeight: '700' },
  secRight: { color: C.sub, fontSize: 13 },

  card: { backgroundColor: C.card, borderRadius: 18, padding: 18, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: C.border },
  ringBig: { color: C.text, fontSize: 20, fontWeight: '800' },
  ringSmall: { color: C.sub, fontSize: 11 },
  goalRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  goalText: { color: C.text, fontSize: 15 },
  smallBtn: { backgroundColor: C.card2, paddingVertical: 10, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  smallBtnText: { color: C.accent, fontWeight: '600' },

  dayText: { color: C.sub, marginTop: 8, fontSize: 12 },

  actionRow: { flexDirection: 'row', justifyContent: 'space-between' },
  action: { width: '23%', alignItems: 'center' },
  actionIcon: { width: 60, height: 60, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { color: C.text, fontSize: 12, marginTop: 8, textAlign: 'center' },

  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.card, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: C.border },
  chipText: { color: C.text, fontSize: 13 },

  mod: { width: 110, height: 120, backgroundColor: C.card, borderRadius: 16, padding: 12, marginRight: 12, borderWidth: 1, borderColor: C.border, justifyContent: 'space-between' },
  modNum: { color: C.sub, fontSize: 11 },
  modTitle: { color: C.text, fontSize: 14, fontWeight: '600' },

  statN: { color: C.text, fontSize: 20, fontWeight: '800' },
  statL: { color: C.sub, fontSize: 12, marginTop: 2 },

  tip: { flexDirection: 'row', backgroundColor: C.card, borderRadius: 16, padding: 16, marginTop: 20, borderWidth: 1, borderColor: C.border },
  tipTitle: { color: C.orange, fontWeight: '700', marginBottom: 4 },
  tipText: { color: C.text, lineHeight: 20 },
    iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border },
});