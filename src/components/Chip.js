import { Pressable, Text, StyleSheet } from 'react-native';
import { C } from '../theme';

export default function Chip({ label, on, onPress }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, on && s.on]}>
      <Text style={[s.text, on && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, marginRight: 10 },
  on: { backgroundColor: C.primary, borderColor: C.primary },
  text: { color: C.sub, fontSize: 13, fontWeight: '600' },
});