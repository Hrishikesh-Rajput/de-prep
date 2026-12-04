import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { allQuestions, getQuestion, getTopic, moduleOfTopic, isModuleComplete, FIRST_MODULE } from '../content';
import { useProgress } from '../context/ProgressContext';

export default function QuizScreen({ navigation, route }) {
  const { moduleId: pm, topicId, qids, title } = route.params || {};
  const moduleId = pm ?? (topicId ? moduleOfTopic(topicId) : FIRST_MODULE);
  const modTitle = modules.find((m) => m.id === moduleId)?.title || 'Module';
  const { recordAnswer, finishQuiz, bookmarks, toggleBookmark } = useProgress();

  const list = useMemo(() => {
    if (qids) return qids.map(getQuestion).filter(Boolean);
    if (topicId) return allQuestions.filter((q) => q.topic === topicId);
    return allQuestions.filter((q) => q.moduleId === moduleId);
  }, [moduleId, topicId, qids]);

    const full = !qids && !topicId && isModuleComplete(moduleId);

  const [i, setI] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [res, setRes] = useState(null);

  useEffect(() => {
    const t = topicId ? getTopic(topicId) : null;
    navigation.setOptions({ title: title || (t ? `${t.title} Quiz` : `${modTitle} Quiz`) });
  }, [topicId, title, modTitle]);

  if (!list.length) {
    return (
      <View style={s.center}>
        <Text style={s.sub}>No questions here yet.</Text>
      </View>
    );
  }

  const q = list[i];
  const saved = bookmarks.includes(`q:${q.id}`);

  const pick = (idx) => {
    if (sel !== null) return;
    setSel(idx);
    const ok = idx === q.answer;
    if (ok) setScore((x) => x + 1);
    recordAnswer(q.topic, ok, q.id);
  };

  const next = () => {
    if (i + 1 === list.length) {
      setRes(finishQuiz({ moduleId, percent: score / list.length, full }));
    } else {
      setI(i + 1);
      setSel(null);
    }
  };

  const restart = () => {
    setI(0);
    setSel(null);
    setScore(0);
    setRes(null);
  };

  if (res) {
    const pct = Math.round((score / list.length) * 100);
    const xpEarned = score * 10 + (list.length - score) * 2 + (res.pass ? 25 : 0);
    return (
      <View style={s.center}>
        <Ionicons name={res.pass ? 'trophy' : 'refresh-circle'} size={64} color={res.pass ? C.orange : C.sub} />
        <Text style={s.big}>{score} / {list.length}</Text>
        <Text style={s.sub}>{pct}% · +{xpEarned} XP</Text>

        {res.unlocked && (
          <View style={s.banner}>
            <Ionicons name="checkmark-circle" size={20} color={C.green} />
            <Text style={s.bannerText}>{modTitle} complete. Roadmap updated.</Text>
          </View>
        )}
        {!res.unlocked && (
          <Text style={s.hint}>
            {res.pass
              ? full ? 'Passed. Module already complete.' : 'Well done.'
              : full ? 'You need 70% to complete the module. Review the notes and retry.' : 'Review these topics and try again.'}
          </Text>
        )}

        <Pressable style={s.btn} onPress={restart}>
          <Text style={s.btnText}>Retry</Text>
        </Pressable>
        <Pressable style={[s.btn, { backgroundColor: C.card2 }]} onPress={() => navigation.navigate('Tabs', { screen: 'Roadmap' })}>
          <Text style={[s.btnText, { color: C.accent }]}>View Roadmap</Text>
        </Pressable>
        <Pressable style={[s.btn, { backgroundColor: C.card2 }]} onPress={() => navigation.goBack()}>
          <Text style={[s.btnText, { color: C.sub }]}>Done</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <View style={s.barBg}>
        <View style={[s.barFill, { width: `${(i / list.length) * 100}%` }]} />
      </View>
      <View style={s.qHead}>
        <Text style={s.sub}>Question {i + 1} of {list.length}</Text>
        <Pressable onPress={() => toggleBookmark(`q:${q.id}`)} hitSlop={10}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color={saved ? C.orange : C.sub} />
        </Pressable>
      </View>
      <Text style={s.q}>{q.q}</Text>
      {q.options.map((o, idx) => {
        let bg = C.card;
        if (sel !== null) {
          if (idx === q.answer) bg = '#166534';
          else if (idx === sel) bg = '#991b1b';
        }
        return (
          <Pressable key={idx} style={[s.opt, { backgroundColor: bg }]} onPress={() => pick(idx)}>
            <Text style={s.optText}>{o}</Text>
          </Pressable>
        );
      })}
      {sel !== null && (
        <View>
          <Text style={s.exp}>{q.exp}</Text>
          <Pressable style={s.btn} onPress={next}>
            <Text style={s.btnText}>{i + 1 === list.length ? 'Finish' : 'Next'}</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10 },
  big: { color: '#fff', fontSize: 48, fontWeight: '800' },
  sub: { color: C.sub },
  hint: { color: C.sub, textAlign: 'center', marginVertical: 8 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#14532d', padding: 12, borderRadius: 12, marginVertical: 8 },
  bannerText: { color: '#fff', fontWeight: '600' },
  barBg: { height: 6, backgroundColor: C.border, borderRadius: 3, marginBottom: 14 },
  barFill: { height: 6, backgroundColor: C.accent, borderRadius: 3 },
  qHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  q: { color: '#fff', fontSize: 20, fontWeight: '600', marginBottom: 20 },
  opt: { padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  optText: { color: '#fff', fontSize: 16 },
  exp: { color: C.orange, marginTop: 10, marginBottom: 14, lineHeight: 20 },
  btn: { backgroundColor: C.primary, paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12, alignItems: 'center', marginTop: 10, alignSelf: 'stretch' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});