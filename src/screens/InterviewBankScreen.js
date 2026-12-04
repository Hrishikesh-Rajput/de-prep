import { useState } from 'react';
import { View, Text, FlatList, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { allQuestions, shuffle } from '../content';
import { useProgress } from '../context/ProgressContext';
import Chip from '../components/Chip';
import QuestionItem from '../components/QuestionItem';

const LEVELS = ['All', 'Easy', 'Medium', 'Hard'];

export default function InterviewBankScreen({ navigation }) {
  const { bookmarks, toggleBookmark } = useProgress();
  const [mod, setMod] = useState('all');
  const [level, setLevel] = useState('All');
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState({});

  const modIds = [...new Set(allQuestions.map((q) => q.moduleId))];
  const list = allQuestions.filter(
    (q) =>
      (mod === 'all' || q.moduleId === mod) &&
      (level === 'All' || q.level === level) &&
      (!saved || bookmarks.includes(`q:${q.id}`))
  );

  const Header = (
    <View style={{ marginBottom: 8 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Chip label="All modules" on={mod === 'all'} onPress={() => setMod('all')} />
        {modIds.map((id) => (
          <Chip key={id} label={modules.find((m) => m.id === id)?.title} on={mod === id} onPress={() => setMod(id)} />
        ))}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
        {LEVELS.map((l) => (
          <Chip key={l} label={l} on={level === l} onPress={() => setLevel(l)} />
        ))}
        <Chip label="Saved only" on={saved} onPress={() => setSaved(!saved)} />
      </ScrollView>
      <View style={s.bar}>
        <Text style={s.count}>{list.length} questions</Text>
        {list.length > 0 && (
          <Pressable
            style={s.practice}
            onPress={() =>
              navigation.navigate('Quiz', {
                qids: shuffle(list).slice(0, 20).map((q) => q.id),
                title: 'Interview Practice',
              })
            }
          >
            <Ionicons name="play" size={14} color="#fff" />
            <Text style={s.practiceText}>Practice</Text>
          </Pressable>
        )}
      </View>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
      data={list}
      keyExtractor={(q) => q.id}
      extraData={[open, bookmarks]}
      ListHeaderComponent={Header}
      ListEmptyComponent={<Text style={s.empty}>No questions match these filters.</Text>}
      renderItem={({ item }) => (
        <QuestionItem
          q={item}
          open={!!open[item.id]}
          onToggle={() => setOpen((o) => ({ ...o, [item.id]: !o[item.id] }))}
          saved={bookmarks.includes(`q:${item.id}`)}
          onSave={() => toggleBookmark(`q:${item.id}`)}
        />
      )}
    />
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, marginBottom: 6 },
  count: { color: C.sub, fontWeight: '600' },
  practice: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  practiceText: { color: '#fff', fontWeight: '700' },
  empty: { color: C.sub, textAlign: 'center', marginTop: 40 },
});