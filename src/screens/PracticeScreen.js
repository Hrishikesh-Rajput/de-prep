import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { allQuestions, allTopics, allFlashcards, getQuestion, shuffle } from '../content';
import { useProgress } from '../context/ProgressContext';
import { isDue } from '../services/srs';

export default function PracticeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { topicStats, wrongIds, cards, today, quizBest, bookmarks } = useProgress();

  const weakTopicIds = allTopics
    .filter((t) => {
      const st = topicStats[t.id];
      const n = st ? st.right + st.wrong : 0;
      return n >= 2 && st.right / n < 0.7;
    })
    .map((t) => t.id);
  const weakQs = allQuestions.filter((q) => weakTopicIds.includes(q.topic));
  const wrong = wrongIds.filter((id) => getQuestion(id));
  const due = allFlashcards.filter((f) => isDue(cards[f.id], today)).length;
  const mockN = Math.min(30, allQuestions.length);

  const start = (qs, title) => navigation.navigate('Quiz', { qids: qs.map((q) => q.id), title });

  const quick = [
    {
      t: 'Mixed quiz', sub: '10 random questions', icon: 'shuffle', color: C.primary,
      onPress: () => start(shuffle(allQuestions).slice(0, 10), 'Mixed Quiz'),
    },
    {
      t: 'Weak areas', sub: weakQs.length ? `${weakQs.length} questions` : 'No weak topics yet', icon: 'alert-circle', color: C.red,
      onPress: () =>
        weakQs.length
          ? start(shuffle(weakQs).slice(0, 10), 'Weak Areas')
          : Alert.alert('Weak areas', 'Answer more questions first. Topics under 70% accuracy show up here.'),
    },
    {
      t: 'Review mistakes', sub: wrong.length ? `${wrong.length} to fix` : 'Nothing to review', icon: 'refresh-circle', color: C.orange,
      onPress: () =>
        wrong.length
          ? start(wrong.map(getQuestion), 'Review Mistakes')
          : Alert.alert('Review mistakes', 'Questions you get wrong are collected here.'),
    },
    {
      t: 'Mock test', sub: `${mockN} questions · timed`, icon: 'timer', color: C.purple,
      onPress: () => navigation.navigate('Mock'),
    },
  ];

    const tools = [
    { t: 'Flashcards', sub: due ? `${due} due` : 'All caught up', icon: 'albums-outline', color: C.purple, onPress: () => navigation.navigate('Flashcards') },
    { t: 'SQL Playground', sub: 'Run queries, solve challenges', icon: 'terminal-outline', color: C.green, onPress: () => navigation.navigate('SQL') },
    { t: 'Interview Bank', sub: `${allQuestions.length} questions to read and filter`, icon: 'briefcase-outline', color: C.orange, onPress: () => navigation.navigate('Interview') },
    { t: 'Bookmarks', sub: `${bookmarks.length} saved`, icon: 'bookmark-outline', color: C.accent, onPress: () => navigation.navigate('Bookmarks') },
    { t: 'Search', sub: 'Notes, questions, flashcards', icon: 'search-outline', color: C.primary, onPress: () => navigation.navigate('Search') },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={s.h1}>Practice</Text>
      <Text style={s.h1Sub}>{allQuestions.length} questions · {allFlashcards.length} flashcards</Text>

      <Text style={s.section}>Quick start</Text>
      <View style={s.grid}>
        {quick.map((x) => (
          <Pressable key={x.t} style={s.tile} onPress={x.onPress}>
            <View style={[s.tileIcon, { backgroundColor: x.color + '26' }]}>
              <Ionicons name={x.icon} size={24} color={x.color} />
            </View>
            <Text style={s.tileTitle}>{x.t}</Text>
            <Text style={s.tileSub}>{x.sub}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={s.section}>Tools</Text>
      {tools.map((x) => (
        <Pressable key={x.t} style={s.row} onPress={x.onPress}>
          <View style={[s.rowIcon, { backgroundColor: x.color + '26' }]}>
            <Ionicons name={x.icon} size={22} color={x.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.rowTitle}>{x.t}</Text>
            <Text style={s.tileSub}>{x.sub}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={C.sub} />
        </Pressable>
      ))}

      <Text style={s.section}>Module quizzes</Text>
      {modules.filter((m) => m.active).map((m) => {
        const n = allQuestions.filter((q) => q.moduleId === m.id).length;
        const best = quizBest[m.id];
        return (
          <Pressable key={m.id} style={s.row} onPress={() => navigation.navigate('Quiz', { moduleId: m.id })}>
            <View style={[s.rowIcon, { backgroundColor: C.accent + '26' }]}>
              <Ionicons name={m.icon} size={22} color={C.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.rowTitle}>{m.title}</Text>
              <Text style={s.tileSub}>{n} questions{best != null ? ` · best ${Math.round(best * 100)}%` : ''}</Text>
            </View>
            <Ionicons name="play-circle" size={26} color={C.primary} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { color: C.text, fontSize: 28, fontWeight: '800' },
  h1Sub: { color: C.sub, marginTop: 2 },
  section: { color: C.text, fontSize: 18, fontWeight: '700', marginTop: 26, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { width: '47.8%', backgroundColor: C.card, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: C.border },
  tileIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tileTitle: { color: C.text, fontWeight: '800', fontSize: 16, marginTop: 12 },
  tileSub: { color: C.sub, fontSize: 12, marginTop: 3 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border, gap: 12 },
  rowIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { color: C.text, fontSize: 16, fontWeight: '700' },
});