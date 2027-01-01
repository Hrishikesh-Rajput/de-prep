import { useEffect } from 'react';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { useProgress } from '../context/ProgressContext';
import { diagramsByTopic } from '../components/Diagrams';
import KeyExplorer from '../components/diagrams/KeyExplorer';
import ConstraintExplorer from '../components/diagrams/ConstraintExplorer';
import NormalizationExplorer from '../components/diagrams/NormalizationExplorer';
import BcnfExplorer from '../components/diagrams/BcnfExplorer';
import ErExplorer from '../components/diagrams/ErExplorer';
import ViewExplorer from '../components/diagrams/ViewExplorer';
import TempExplorer from '../components/diagrams/TempExplorer';
import ProcExplorer from '../components/diagrams/ProcExplorer';
import UdfExplorer from '../components/diagrams/UdfExplorer';
import TriggerExplorer from '../components/diagrams/TriggerExplorer';
import CursorExplorer from '../components/diagrams/CursorExplorer';
import ReviewExplorer from '../components/diagrams/ReviewExplorer';

// Inline diagrams, placed where the note has a {{diagram:id}} marker
const inline = {
  'key-explorer': KeyExplorer,
  'constraint-explorer': ConstraintExplorer,
  'normalization-explorer': NormalizationExplorer,
  'bcnf-explorer': BcnfExplorer,
  'er-explorer': ErExplorer,
  'view-explorer': ViewExplorer,
  'temp-explorer': TempExplorer,
  'proc-explorer': ProcExplorer,
  'udf-explorer': UdfExplorer,
  'trigger-explorer': TriggerExplorer,
  'cursor-explorer': CursorExplorer,
  'review-explorer': ReviewExplorer,
};

export default function NoteScreen({ route, navigation }) {
  const { markRead, bookmarks, toggleBookmark, settings } = useProgress();
  const { topic } = route.params;
  const key = `n:${topic.id}`;
  const saved = bookmarks.includes(key);
  const fs = settings.fontSize;

  const parts = topic.note.split(/\{\{diagram:([\w-]+)\}\}/);
  const hasInline = parts.length > 1;
  const trailing = hasInline ? [] : diagramsByTopic[topic.id] || [];

  useEffect(() => {
    markRead(topic.id);
  }, [topic.id]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => toggleBookmark(key)} hitSlop={10}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color={saved ? C.orange : '#fff'} />
        </Pressable>
      ),
    });
  }, [saved]);

  const md = {
    body: { color: '#e2e8f0', fontSize: fs, lineHeight: fs * 1.55 },
    heading1: { color: '#fff', marginBottom: 10 },
    heading2: { color: '#fff', marginTop: 22, marginBottom: 6 },
    strong: { color: '#fff' },
    code_inline: { backgroundColor: '#334155', color: '#fbbf24' },
    fence: { backgroundColor: '#020617', color: '#a5f3fc', padding: 12, borderRadius: 8, fontSize: fs - 3 },
    code_block: { backgroundColor: '#020617', color: '#a5f3fc', padding: 12, borderRadius: 8, fontSize: fs - 3 },
    table: { borderColor: '#475569' },
    th: { color: '#fff' },
    td: { color: '#e2e8f0' },
    tr: { borderColor: '#475569' },
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      {parts.map((p, i) => {
        if (i % 2 === 0) return p.trim() ? <Markdown key={i} style={md}>{p}</Markdown> : null;
        const D = inline[p];
        return D ? <D key={i} /> : null;
      })}

      {trailing.length > 0 && <Text style={s.section}>Visualize it</Text>}
      {trailing.map((D, i) => (
        <D key={`t${i}`} />
      ))}

      <Pressable style={s.quiz} onPress={() => navigation.navigate('Quiz', { topicId: topic.id })}>
        <Ionicons name="help-circle-outline" size={20} color="#fff" />
        <Text style={s.quizText}>Take topic quiz</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  section: { color: C.text, fontSize: 20, fontWeight: '800', marginTop: 28 },
  quiz: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.primary, paddingVertical: 14, borderRadius: 12, marginTop: 28 },
  quizText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});