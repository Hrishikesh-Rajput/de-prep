import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { allFlashcards as flashcards } from '../content';
import { useProgress } from '../context/ProgressContext';
import { isDue, label } from '../services/srs';

export default function FlashcardsScreen() {
  const { ready, cards, today, reviewCard } = useProgress();
  const [queue, setQueue] = useState(null);
  const [flip, setFlip] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  useEffect(() => {
    if (ready && queue === null) {
      setQueue(flashcards.filter((f) => isDue(cards[f.id], today)).map((f) => f.id));
    }
  }, [ready]);

  if (queue === null) return null;

  if (queue.length === 0) {
    const upcoming = Object.values(cards).map((c) => c.due).filter((d) => d && d > today).sort();
    return (
      <View style={s.center}>
        <Ionicons name="checkmark-circle" size={72} color={C.green} />
        <Text style={s.big}>All caught up</Text>
        <Text style={s.sub}>{reviewed} cards reviewed this session</Text>
        {upcoming[0] && <Text style={s.sub}>Next review: {upcoming[0]}</Text>}
      </View>
    );
  }

  const card = flashcards.find((f) => f.id === queue[0]);
  const state = cards[card.id];

  const rate = (rating) => {
    reviewCard(card.id, rating);
    setReviewed((r) => r + 1);
    setFlip(false);
    setQueue((q) => (rating === 'again' ? [...q.slice(1), q[0]] : q.slice(1)));
  };

  const buttons = [
    { r: 'again', t: 'Again', c: C.red },
    { r: 'good', t: 'Good', c: C.primary },
    { r: 'easy', t: 'Easy', c: C.green },
  ];

  return (
    <View style={s.container}>
      <Text style={s.count}>{queue.length} left · {reviewed} done</Text>
      <Pressable style={[s.card, flip && { backgroundColor: '#1d4ed8' }]} onPress={() => setFlip(!flip)}>
        <Text style={s.text}>{flip ? card.back : card.front}</Text>
        <Text style={s.hint}>{flip ? 'Answer' : 'Tap to flip'}</Text>
      </Pressable>

      {flip ? (
        <View style={s.row}>
          {buttons.map((b) => (
            <Pressable key={b.r} style={[s.btn, { backgroundColor: b.c }]} onPress={() => rate(b.r)}>
              <Text style={s.btnText}>{b.t}</Text>
              <Text style={s.btnSub}>{label(state, b.r)}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={{ height: 70 }} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  big: { color: C.text, fontSize: 28, fontWeight: '800', marginTop: 8 },
  sub: { color: C.sub },
  container: { flex: 1, padding: 20 },
  count: { color: C.sub, textAlign: 'center', marginBottom: 12 },
  card: { flex: 1, backgroundColor: C.card, borderRadius: 16, padding: 24, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: C.border },
  text: { color: '#fff', fontSize: 22, textAlign: 'center', lineHeight: 30 },
  hint: { color: C.sub, position: 'absolute', bottom: 16 },
  row: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  btnSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
});