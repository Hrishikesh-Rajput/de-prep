import { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { allTopics, allQuestions, allFlashcards } from '../content';
import { useProgress } from '../context/ProgressContext';
import Chip from '../components/Chip';
import QuestionItem from '../components/QuestionItem';

const FILTERS = ['All', 'Notes', 'Questions', 'Cards'];
const SUGGEST = ['shuffle', 'broadcast', 'AQE', 'partition', 'lazy', 'skew'];
const LIMIT = 25;

const strip = (md) => md.replace(/[#*`~|>_]+/g, ' ').replace(/\s+/g, ' ').trim();
const snippet = (text, q) => {
  const t = strip(text);
  const i = t.toLowerCase().indexOf(q);
  if (i < 0) return t.slice(0, 90);
  const st = Math.max(0, i - 30);
  return `${st > 0 ? '…' : ''}${t.slice(st, i + q.length + 70)}…`;
};
const modName = (id) => modules.find((m) => m.id === id)?.title || '';

export default function SearchScreen({ navigation }) {
  const { bookmarks, toggleBookmark } = useProgress();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState({});

  const q = query.trim().toLowerCase();

  const res = useMemo(() => {
    if (q.length < 2) return null;
    const hit = (t) => t.toLowerCase().includes(q);
    const notes = allTopics
      .filter((t) => hit(`${t.title} ${t.note}`))
      .sort((a, b) => Number(hit(b.title)) - Number(hit(a.title)));
    const qs = allQuestions.filter((x) => hit(`${x.q} ${x.options.join(' ')} ${x.exp}`));
    const cs = allFlashcards.filter((x) => hit(`${x.front} ${x.back}`));
    return { notes, qs, cs };
  }, [q]);

  const show = (k) => filter === 'All' || filter === k;
  const total = res ? res.notes.length + res.qs.length + res.cs.length : 0;
  const flip = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ padding: 20, paddingBottom: 8 }}>
        <View style={s.search}>
          <Ionicons name="search" size={18} color={C.sub} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search notes, questions, flashcards"
            placeholderTextColor={C.sub}
            style={s.input}
            autoFocus
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={C.sub} />
            </Pressable>
          )}
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {FILTERS.map((f) => (
            <Chip key={f} label={f} on={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 8, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
        {!res && (
          <View>
            <Text style={s.hint}>Type at least 2 letters. Try:</Text>
            <View style={s.sugRow}>
              {SUGGEST.map((w) => (
                <Pressable key={w} style={s.sug} onPress={() => setQuery(w)}>
                  <Text style={s.sugText}>{w}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {res && total === 0 && <Text style={s.hint}>No results for "{query.trim()}".</Text>}

        {res && show('Notes') && res.notes.length > 0 && (
          <View>
            <Text style={s.section}>Notes · {res.notes.length}</Text>
            {res.notes.slice(0, LIMIT).map((t) => (
              <Pressable key={t.id} style={s.row} onPress={() => navigation.navigate('Note', { topic: t })}>
                <Ionicons name="book-outline" size={20} color={C.accent} />
                <View style={{ flex: 1 }}>
                  <Text style={s.rTitle}>{t.title}</Text>
                  <Text style={s.rMeta}>{modName(t.moduleId)}</Text>
                  <Text style={s.rSnip} numberOfLines={2}>{snippet(t.note, q)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.sub} />
              </Pressable>
            ))}
          </View>
        )}

        {res && show('Questions') && res.qs.length > 0 && (
          <View>
            <Text style={s.section}>Questions · {res.qs.length}</Text>
            {res.qs.slice(0, LIMIT).map((x) => (
              <QuestionItem
                key={x.id}
                q={x}
                open={!!open[x.id]}
                onToggle={() => flip(x.id)}
                saved={bookmarks.includes(`q:${x.id}`)}
                onSave={() => toggleBookmark(`q:${x.id}`)}
              />
            ))}
          </View>
        )}

        {res && show('Cards') && res.cs.length > 0 && (
          <View>
            <Text style={s.section}>Flashcards · {res.cs.length}</Text>
            {res.cs.slice(0, LIMIT).map((f) => (
              <Pressable key={f.id} style={s.card} onPress={() => flip(f.id)}>
                <Text style={s.rTitle}>{f.front}</Text>
                {open[f.id] ? <Text style={s.back}>{f.back}</Text> : <Text style={s.rMeta}>Tap to reveal</Text>}
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, paddingHorizontal: 14, height: 46, borderWidth: 1, borderColor: C.border },
  input: { flex: 1, color: C.text, marginLeft: 10, fontSize: 15 },
  hint: { color: C.sub, marginTop: 20, marginBottom: 12 },
  sugRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  sug: { backgroundColor: C.card, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: C.border },
  sugText: { color: C.accent, fontWeight: '600' },
  section: { color: C.text, fontSize: 16, fontWeight: '700', marginTop: 18, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  rTitle: { color: C.text, fontWeight: '700', fontSize: 15 },
  rMeta: { color: C.sub, fontSize: 12, marginTop: 2 },
  rSnip: { color: '#94a3b8', fontSize: 13, marginTop: 4, lineHeight: 18 },
  card: { backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  back: { color: C.orange, marginTop: 8, lineHeight: 20 },
});