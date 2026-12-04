import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';

// views: [{ key, label, take, Comp }]
export default function ConceptExplorer({ title, views }) {
  const [i, setI] = useState(0);
  const v = views[i];
  const Comp = v.Comp;

  return (
    <View style={s.card}>
      <Text style={s.title}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
        {views.map((x, idx) => (
          <Pressable key={x.key} onPress={() => setI(idx)} style={[s.chip, idx === i && s.chipOn]}>
            <Text style={[s.chipText, idx === i && { color: '#fff' }]}>{x.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View key={v.key}>
        <Comp />
      </View>

      <View style={s.take}>
        <Ionicons name="bulb-outline" size={16} color={C.orange} />
        <Text style={s.takeText}>{v.take}</Text>
      </View>

      <View style={s.nav}>
        <Pressable disabled={i === 0} style={[s.navBtn, i === 0 && { opacity: 0.35 }]} onPress={() => setI(i - 1)}>
          <Ionicons name="chevron-back" size={18} color="#fff" />
          <Text style={s.navText}>Prev</Text>
        </Pressable>
        <Text style={s.count}>{i + 1} of {views.length}</Text>
        <Pressable
          disabled={i === views.length - 1}
          style={[s.navBtn, i === views.length - 1 && { opacity: 0.35 }]}
          onPress={() => setI(i + 1)}
        >
          <Text style={s.navText}>Next</Text>
          <Ionicons name="chevron-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 16, padding: 14, marginVertical: 14, borderWidth: 1, borderColor: C.border },
  title: { color: C.text, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, backgroundColor: C.bg, borderWidth: 1, borderColor: C.border, marginRight: 8 },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { color: C.sub, fontSize: 13, fontWeight: '600' },
  take: { flexDirection: 'row', gap: 8, backgroundColor: C.card2, borderRadius: 12, padding: 12, marginTop: 14, alignItems: 'flex-start' },
  takeText: { color: '#e2e8f0', flex: 1, lineHeight: 20 },
  nav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  navBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.primary, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12 },
  navText: { color: '#fff', fontWeight: '700' },
  count: { color: C.sub, fontWeight: '600' },
});