import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';

const levelColor = { Easy: C.green, Medium: C.orange, Hard: C.red };

export default function QuestionItem({ q, open, onToggle, saved, onSave }) {
  return (
    <View style={s.card}>
      <Pressable style={s.head} onPress={onToggle}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={s.q}>{q.q}</Text>
          {q.level ? <Text style={[s.level, { color: levelColor[q.level] || C.sub }]}>{q.level}</Text> : null}
        </View>
        <Pressable onPress={onSave} hitSlop={12} style={{ padding: 4 }}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={20} color={saved ? C.orange : C.sub} />
        </Pressable>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={C.sub} />
      </Pressable>

      {open && (
        <View style={s.body}>
          {q.options.map((o, i) => (
            <View key={i} style={[s.opt, i === q.answer && s.optRight]}>
              <Ionicons
                name={i === q.answer ? 'checkmark-circle' : 'ellipse-outline'}
                size={16}
                color={i === q.answer ? C.green : C.sub}
              />
              <Text style={[s.optText, i === q.answer && { color: '#fff', fontWeight: '600' }]}>{o}</Text>
            </View>
          ))}
          <Text style={s.exp}>{q.exp}</Text>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  head: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  q: { color: C.text, fontSize: 15, fontWeight: '600', lineHeight: 21 },
  level: { fontSize: 11, fontWeight: '700', marginTop: 4 },
  body: { paddingHorizontal: 14, paddingBottom: 14, gap: 6 },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: 10, backgroundColor: C.card2 },
  optRight: { backgroundColor: '#14532d' },
  optText: { color: '#cbd5e1', flex: 1 },
  exp: { color: C.orange, marginTop: 6, lineHeight: 20 },
});