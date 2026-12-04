import { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { allQuestions, shuffle } from '../content';
import { dkey } from '../services/srs';
import { useProgress } from '../context/ProgressContext';

const N = Math.min(30, allQuestions.length); // 1 minute per question
const TOTAL = N * 60;
const mmss = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

export default function MockScreen({ navigation }) {
  const { recordAnswer, saveMock, awardXp, mockHistory } = useProgress();
  const [phase, setPhase] = useState('intro');
  const [qs, setQs] = useState([]);
  const [ans, setAns] = useState({});
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(TOTAL);
  const [res, setRes] = useState(null);
  const endAt = useRef(0);
  const done = useRef(false);
  const submitRef = useRef(() => {});

  const start = () => {
    setQs(shuffle(allQuestions).slice(0, N));
    setAns({});
    setI(0);
    setLeft(TOTAL);
    setRes(null);
    done.current = false;
    endAt.current = Date.now() + TOTAL * 1000;
    setPhase('run');
  };

  const submit = () => {
    if (done.current) return;
    done.current = true;
    const used = TOTAL - Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
    let right = 0;
    const byMod = {};
    const wrong = [];
    qs.forEach((q, idx) => {
      const ok = ans[idx] === q.answer;
      if (ok) right += 1;
      else wrong.push({ q, picked: ans[idx] });
      byMod[q.moduleId] = byMod[q.moduleId] || { r: 0, n: 0 };
      byMod[q.moduleId].n += 1;
      if (ok) byMod[q.moduleId].r += 1;
      recordAnswer(q.topic, ok, q.id);
    });
    const pct = right / qs.length;
    saveMock({ date: dkey(), pct, n: qs.length });
    if (pct >= 0.7) awardXp(30);
    setRes({ right, n: qs.length, pct, used, byMod, wrong });
    setPhase('result');
  };
  submitRef.current = submit;

  useEffect(() => {
    if (phase !== 'run') return undefined;
    const t = setInterval(() => {
      const l = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        clearInterval(t);
        submitRef.current();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const confirmSubmit = () => {
    const un = qs.length - Object.keys(ans).length;
    if (un > 0) {
      Alert.alert('Submit test?', `${un} question${un > 1 ? 's' : ''} unanswered.`, [
        { text: 'Keep going', style: 'cancel' },
        { text: 'Submit', onPress: submit },
      ]);
    } else submit();
  };

  /* ---------- intro ---------- */
  if (phase === 'intro') {
    const best = mockHistory.length ? Math.max(...mockHistory.map((m) => m.pct)) : null;
    return (
      <View style={s.center}>
        <Ionicons name="timer" size={64} color={C.purple} />
        <Text style={s.title}>Mock test</Text>
        <View style={s.infoCard}>
          <Text style={s.info}>{N} questions from all modules</Text>
          <Text style={s.info}>{N} minutes (1 min per question)</Text>
          <Text style={s.info}>Pass mark: 70% (+30 XP)</Text>
          <Text style={s.info}>Answers are shown after you submit</Text>
          {best !== null && <Text style={[s.info, { color: C.accent }]}>Best score: {Math.round(best * 100)}%</Text>}
        </View>
        <Pressable style={s.btn} onPress={start}>
          <Text style={s.btnText}>Start test</Text>
        </Pressable>
      </View>
    );
  }

  /* ---------- result ---------- */
  if (phase === 'result' && res) {
    const pass = res.pct >= 0.7;
    return (
      <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 50 }}>
        <View style={{ alignItems: 'center' }}>
          <Ionicons name={pass ? 'trophy' : 'refresh-circle'} size={64} color={pass ? C.orange : C.sub} />
          <Text style={s.big}>{Math.round(res.pct * 100)}%</Text>
          <Text style={s.sub}>{res.right}/{res.n} correct · {mmss(res.used)} used</Text>
          <Text style={[s.verdict, { color: pass ? C.green : C.red }]}>{pass ? 'Passed' : 'Not passed. Review and retake.'}</Text>
        </View>

        <Text style={s.section}>By module</Text>
        {Object.entries(res.byMod).map(([id, v]) => {
          const p = v.r / v.n;
          return (
            <View key={id} style={{ marginBottom: 12 }}>
              <View style={s.modRow}>
                <Text style={s.modName}>{modules.find((m) => m.id === Number(id))?.title}</Text>
                <Text style={s.sub}>{v.r}/{v.n}</Text>
              </View>
              <View style={s.barBg}>
                <View style={[s.barFill, { width: `${p * 100}%`, backgroundColor: p >= 0.7 ? C.green : p >= 0.4 ? C.orange : C.red }]} />
              </View>
            </View>
          );
        })}

        {res.wrong.length > 0 && <Text style={s.section}>Review mistakes</Text>}
        {res.wrong.map(({ q, picked }, k) => (
          <View key={k} style={s.review}>
            <Text style={s.rq}>{q.q}</Text>
            <Text style={s.rWrong}>Your answer: {picked == null ? 'Not answered' : q.options[picked]}</Text>
            <Text style={s.rRight}>Correct: {q.options[q.answer]}</Text>
            <Text style={s.rExp}>{q.exp}</Text>
          </View>
        ))}

        <Pressable style={s.btn} onPress={start}>
          <Text style={s.btnText}>Retake</Text>
        </Pressable>
        <Pressable style={[s.btn, { backgroundColor: C.card2, marginTop: 10 }]} onPress={() => navigation.goBack()}>
          <Text style={[s.btnText, { color: C.sub }]}>Done</Text>
        </Pressable>
      </ScrollView>
    );
  }

  /* ---------- running ---------- */
  const q = qs[i];
  if (!q) return null;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={s.topBar}>
        <Text style={s.qCount}>Question {i + 1}/{qs.length}</Text>
        <View style={[s.timer, left <= 60 && { backgroundColor: '#7f1d1d' }]}>
          <Ionicons name="time-outline" size={16} color="#fff" />
          <Text style={s.timerText}>{mmss(left)}</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 8, paddingBottom: 8 }}>
        {qs.map((_, k) => (
          <Pressable
            key={k}
            onPress={() => setI(k)}
            style={[s.dot, ans[k] !== undefined && { backgroundColor: C.primary + '55' }, k === i && { borderColor: C.accent, borderWidth: 2 }]}
          >
            <Text style={s.dotText}>{k + 1}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={s.q}>{q.q}</Text>
        {q.options.map((o, idx) => (
          <Pressable
            key={idx}
            style={[s.opt, ans[i] === idx && { backgroundColor: C.primary, borderColor: C.primary }]}
            onPress={() => setAns((a) => ({ ...a, [i]: idx }))}
          >
            <Text style={s.optText}>{o}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={s.navRow}>
        <Pressable style={[s.navBtn, { backgroundColor: C.card2 }, i === 0 && { opacity: 0.4 }]} disabled={i === 0} onPress={() => setI(i - 1)}>
          <Text style={s.btnText}>Prev</Text>
        </Pressable>
        {i + 1 < qs.length ? (
          <Pressable style={s.navBtn} onPress={() => setI(i + 1)}>
            <Text style={s.btnText}>Next</Text>
          </Pressable>
        ) : (
          <Pressable style={[s.navBtn, { backgroundColor: C.green }]} onPress={confirmSubmit}>
            <Text style={s.btnText}>Submit</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { color: C.text, fontSize: 28, fontWeight: '800' },
  infoCard: { backgroundColor: C.card, borderRadius: 16, padding: 18, alignSelf: 'stretch', gap: 8, borderWidth: 1, borderColor: C.border },
  info: { color: C.text, fontSize: 15 },
  btn: { backgroundColor: C.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center', alignSelf: 'stretch', marginTop: 16 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 12 },
  qCount: { color: C.text, fontWeight: '700', fontSize: 16 },
  timer: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.card2, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  timerText: { color: '#fff', fontWeight: '800', fontVariant: ['tabular-nums'] },
  dot: { width: 34, height: 34, borderRadius: 10, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border },
  dotText: { color: C.text, fontSize: 12, fontWeight: '700' },
  q: { color: '#fff', fontSize: 20, fontWeight: '600', marginBottom: 20, lineHeight: 28 },
  opt: { padding: 16, borderRadius: 12, marginBottom: 10, backgroundColor: C.card, borderWidth: 1, borderColor: C.border },
  optText: { color: '#fff', fontSize: 16 },
  navRow: { flexDirection: 'row', gap: 12, padding: 20, borderTopWidth: 1, borderTopColor: C.border },
  navBtn: { flex: 1, backgroundColor: C.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },

  big: { color: '#fff', fontSize: 52, fontWeight: '800', marginTop: 8 },
  sub: { color: C.sub },
  verdict: { fontWeight: '800', fontSize: 16, marginTop: 6 },
  section: { color: C.text, fontSize: 18, fontWeight: '700', marginTop: 26, marginBottom: 12 },
  modRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  modName: { color: C.text, fontWeight: '600' },
  barBg: { height: 8, backgroundColor: C.border, borderRadius: 4 },
  barFill: { height: 8, borderRadius: 4 },
  review: { backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  rq: { color: C.text, fontWeight: '700', marginBottom: 8, lineHeight: 20 },
  rWrong: { color: C.red, marginBottom: 2 },
  rRight: { color: C.green, marginBottom: 6 },
  rExp: { color: C.sub, lineHeight: 19 },
});