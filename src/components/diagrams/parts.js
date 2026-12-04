import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../../theme';

const show = (v) => (v === null || v === undefined ? 'NULL' : v === '' ? "''" : String(v));

export const Tbl = ({ cols, rows, hi = [], bad = [], good = [] }) => (
  <View style={k.tbl}>
    <View style={k.tr}>
      {cols.map((c) => (
        <View key={c} style={[k.th, hi.includes(c) && { backgroundColor: C.primary }]}>
          <Text style={k.thText} numberOfLines={1}>{c}</Text>
        </View>
      ))}
    </View>
    {rows.map((r, i) => (
      <View
        key={i}
        style={[
          k.tr,
          i % 2 === 1 && { backgroundColor: C.card2 },
          good.includes(i) && { backgroundColor: '#14532d' },
          bad.includes(i) && { backgroundColor: '#7f1d1d' },
        ]}
      >
        {cols.map((c) => (
          <View key={c} style={k.td}>
            <Text style={k.tdText} numberOfLines={1}>{show(r[c])}</Text>
          </View>
        ))}
      </View>
    ))}
  </View>
);

const TONE = {
  ok: { bg: '#14532d', sym: '✔' },
  bad: { bg: '#7f1d1d', sym: '✘' },
  warn: { bg: '#78350f', sym: '!' },
};

export const Msg = ({ tone, text }) => (
  <View style={[k.msg, { backgroundColor: TONE[tone].bg }]}>
    <Text style={k.msgText}>{TONE[tone].sym} {text}</Text>
  </View>
);

export const Btn = ({ t, on, onPress, disabled }) => (
  <Pressable disabled={disabled} style={[k.btn, on && k.btnOn, disabled && { opacity: 0.4 }]} onPress={onPress}>
    <Text style={[k.btnText, on && { color: '#fff' }]}>{t}</Text>
  </Pressable>
);

export const k = StyleSheet.create({
  label: { color: C.sub, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  hint: { color: C.sub, marginTop: 10, fontSize: 13 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  line: { color: '#e2e8f0', fontSize: 13, marginBottom: 4 },
  rule: { backgroundColor: C.bg, borderRadius: 10, padding: 10, borderWidth: 1, borderColor: C.border, marginBottom: 10 },
  ruleText: { color: '#a5f3fc', fontSize: 12, fontFamily: 'monospace' },

  btn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: C.card2, borderWidth: 1, borderColor: C.border },
  btnOn: { backgroundColor: C.primary, borderColor: C.primary },
  btnText: { color: C.accent, fontSize: 12, fontWeight: '700' },

  msg: { padding: 12, borderRadius: 12, marginTop: 10 },
  msgText: { color: '#fff', lineHeight: 20, fontWeight: '600' },

  tbl: { borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: C.border, marginBottom: 4 },
  tr: { flexDirection: 'row' },
  th: { flex: 1, padding: 8, backgroundColor: C.card2 },
  thText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  td: { flex: 1, padding: 8 },
  tdText: { color: C.text, fontSize: 12 },

  box: { backgroundColor: C.bg, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.border },
  boxTitle: { color: C.accent, fontSize: 12, fontWeight: '800', marginBottom: 4 },
  boxLine: { color: '#e2e8f0', fontSize: 13, lineHeight: 19 },
});