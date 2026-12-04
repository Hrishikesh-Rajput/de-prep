import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { getTopic, getQuestion } from '../content';
import { useProgress } from '../context/ProgressContext';
import Chip from '../components/Chip';
import QuestionItem from '../components/QuestionItem';

export default function BookmarksScreen({ navigation }) {
  const { bookmarks, toggleBookmark } = useProgress();
  const [tab, setTab] = useState('Notes');
  const [open, setOpen] = useState({});

  const notes = bookmarks.filter((k) => k.startsWith('n:')).map((k) => getTopic(k.slice(2))).filter(Boolean);
  const qs = bookmarks.filter((k) => k.startsWith('q:')).map((k) => getQuestion(k.slice(2))).filter(Boolean);

  const list = tab === 'Notes' ? notes : qs;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      <View style={{ flexDirection: 'row' }}>
        <Chip label={`Notes ${notes.length}`} on={tab === 'Notes'} onPress={() => setTab('Notes')} />
        <Chip label={`Questions ${qs.length}`} on={tab === 'Questions'} onPress={() => setTab('Questions')} />
      </View>

      {list.length === 0 && (
        <View style={s.empty}>
          <Ionicons name="bookmark-outline" size={48} color={C.sub} />
          <Text style={s.emptyTitle}>Nothing saved yet</Text>
          <Text style={s.emptySub}>
            {tab === 'Notes'
              ? 'Tap the bookmark icon at the top of any note.'
              : 'Tap the bookmark icon on any quiz or interview question.'}
          </Text>
        </View>
      )}

      {tab === 'Notes' &&
        notes.map((t) => (
          <Pressable key={t.id} style={s.row} onPress={() => navigation.navigate('Note', { topic: t })}>
            <Ionicons name="book-outline" size={20} color={C.accent} />
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{t.title}</Text>
              <Text style={s.meta}>{modules.find((m) => m.id === t.moduleId)?.title}</Text>
            </View>
            <Pressable onPress={() => toggleBookmark(`n:${t.id}`)} hitSlop={12}>
              <Ionicons name="bookmark" size={20} color={C.orange} />
            </Pressable>
          </Pressable>
        ))}

      {tab === 'Questions' && qs.length > 0 && (
        <View style={{ marginTop: 16 }}>
          <Pressable
            style={s.practice}
            onPress={() => navigation.navigate('Quiz', { qids: qs.map((q) => q.id), title: 'Saved Questions' })}
          >
            <Ionicons name="play" size={16} color="#fff" />
            <Text style={s.practiceText}>Practice {qs.length} saved questions</Text>
          </Pressable>
          {qs.map((q) => (
            <QuestionItem
              key={q.id}
              q={q}
              open={!!open[q.id]}
              onToggle={() => setOpen((o) => ({ ...o, [q.id]: !o[q.id] }))}
              saved
              onSave={() => toggleBookmark(`q:${q.id}`)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  empty: { alignItems: 'center', marginTop: 70, gap: 8, paddingHorizontal: 30 },
  emptyTitle: { color: C.text, fontSize: 18, fontWeight: '700' },
  emptySub: { color: C.sub, textAlign: 'center', lineHeight: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 14, padding: 14, marginTop: 12, borderWidth: 1, borderColor: C.border },
  title: { color: C.text, fontWeight: '700', fontSize: 15 },
  meta: { color: C.sub, fontSize: 12, marginTop: 2 },
  practice: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.primary, paddingVertical: 13, borderRadius: 12, marginBottom: 14 },
  practiceText: { color: '#fff', fontWeight: '700' },
});