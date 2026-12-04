import { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { SEED_SQL, TABLES, CHALLENGES } from '../data/sqlData';
import { useProgress } from '../context/ProgressContext';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace' });
const levelColor = { Easy: C.green, Medium: C.orange, Hard: C.red };

const norm = (rows) =>
  rows.map((r) => JSON.stringify(Object.values(r).map((v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v))));

const Table = ({ cols, rows }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator>
    <View>
      <View style={s.tr}>
        {cols.map((c) => (
          <Text key={c} style={[s.cell, s.th]}>{c}</Text>
        ))}
      </View>
      {rows.slice(0, 100).map((r, i) => (
        <View key={i} style={[s.tr, i % 2 === 1 && { backgroundColor: C.card2 }]}>
          {cols.map((c) => (
            <Text key={c} style={s.cell} numberOfLines={1}>{r[c] === null ? 'NULL' : String(r[c])}</Text>
          ))}
        </View>
      ))}
    </View>
  </ScrollView>
);

export default function SqlPlaygroundScreen() {
  const { solved, solveChallenge } = useProgress();
  const dbRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState('play');
  const [sql, setSql] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);

  useEffect(() => {
    (async () => {
      const db = await SQLite.openDatabaseAsync('playground.db');
      await db.execAsync(SEED_SQL);
      dbRef.current = db;
      setReady(true);
    })().catch((e) => setError(String(e.message || e)));
  }, []);

  const exec = async (query) => {
    const db = dbRef.current;
    const t0 = Date.now();
    const text = query.trim().replace(/;+\s*$/, '');
    if (!text) throw new Error('Write a query first.');
    const isRead = /^(select|with|pragma|explain)\b/i.test(text);
    if (isRead) {
      const rows = await db.getAllAsync(text);
      return { isRead, cols: rows.length ? Object.keys(rows[0]) : [], rows, ms: Date.now() - t0 };
    }
    const r = await db.runAsync(text);
    return { isRead, cols: [], rows: [], ms: Date.now() - t0, changes: r.changes };
  };

  const verify = async (out) => {
    if (!out.isRead) return setVerdict({ ok: false, msg: 'Challenges need a SELECT query.' });
    const exp = await dbRef.current.getAllAsync(active.solution);
    const a = norm(out.rows);
    const b = norm(exp);
    if (!active.ordered) {
      a.sort();
      b.sort();
    }
    const same = a.length === b.length && a.every((x, i) => x === b[i]);
    if (same) {
      setVerdict({ ok: true, msg: solved.includes(active.id) ? 'Correct.' : 'Correct! +20 XP' });
      solveChallenge(active.id);
    } else {
      setVerdict({
        ok: false,
        msg: out.rows.length !== exp.length ? `Expected ${exp.length} rows, got ${out.rows.length}.` : 'Row count matches, but values or order differ.',
      });
    }
  };

  const onRun = async () => {
    if (!ready || busy) return;
    setError('');
    setVerdict(null);
    setBusy(true);
    try {
      const out = await exec(sql);
      setResult(out);
      if (active) await verify(out);
    } catch (e) {
      setResult(null);
      setError(String(e.message || e));
    }
    setBusy(false);
  };

  const resetDb = async () => {
    try {
      await dbRef.current.execAsync(SEED_SQL);
      setResult(null);
      setError('');
      setVerdict(null);
    } catch (e) {
      setError(String(e.message || e));
    }
  };

  const pick = (ch) => {
    setActive(ch);
    setSql('');
    setResult(null);
    setError('');
    setVerdict(null);
    setShowHint(false);
    setShowSol(false);
  };

  const switchMode = (m) => {
    setMode(m);
    setActive(null);
    setResult(null);
    setError('');
    setVerdict(null);
  };

  const showEditor = mode === 'play' || !!active;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
      {/* Mode switch */}
      <View style={s.seg}>
        <Pressable style={[s.segBtn, mode === 'play' && s.segOn]} onPress={() => switchMode('play')}>
          <Text style={[s.segText, mode === 'play' && { color: '#fff' }]}>Playground</Text>
        </Pressable>
        <Pressable style={[s.segBtn, mode === 'challenges' && s.segOn]} onPress={() => switchMode('challenges')}>
          <Text style={[s.segText, mode === 'challenges' && { color: '#fff' }]}>
            Challenges {solved.length}/{CHALLENGES.length}
          </Text>
        </Pressable>
      </View>

      {!ready && !error ? <ActivityIndicator color={C.accent} style={{ marginTop: 30 }} /> : null}

      {/* Schema */}
      {mode === 'play' && (
        <View style={{ marginTop: 16 }}>
          <Text style={s.label}>Tables (tap to preview)</Text>
          {TABLES.map((t) => (
            <Pressable key={t.name} style={s.tbl} onPress={() => setSql(`SELECT * FROM ${t.name} LIMIT 10;`)}>
              <Text style={s.tblName}>{t.name}</Text>
              <Text style={s.tblCols}>{t.cols}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Challenge list */}
      {mode === 'challenges' && !active && (
        <View style={{ marginTop: 16 }}>
          {CHALLENGES.map((ch, i) => (
            <Pressable key={ch.id} style={s.chRow} onPress={() => pick(ch)}>
              <View style={s.chIdx}>
                {solved.includes(ch.id) ? (
                  <Ionicons name="checkmark" size={18} color={C.green} />
                ) : (
                  <Text style={s.chIdxText}>{i + 1}</Text>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.chTitle}>{ch.title}</Text>
                <Text style={[s.chLevel, { color: levelColor[ch.level] }]}>{ch.level}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={C.sub} />
            </Pressable>
          ))}
        </View>
      )}

      {/* Active challenge */}
      {mode === 'challenges' && active && (
        <View style={s.prompt}>
          <Pressable onPress={() => setActive(null)} style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 }}>
            <Ionicons name="chevron-back" size={16} color={C.sub} />
            <Text style={{ color: C.sub }}>All challenges</Text>
          </Pressable>
          <Text style={s.pTitle}>{active.title}</Text>
          <Text style={s.pText}>{active.prompt}</Text>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <Pressable onPress={() => setShowHint(!showHint)}>
              <Text style={s.link}>{showHint ? 'Hide hint' : 'Hint'}</Text>
            </Pressable>
            <Pressable onPress={() => setShowSol(!showSol)}>
              <Text style={s.link}>{showSol ? 'Hide solution' : 'Show solution'}</Text>
            </Pressable>
          </View>
          {showHint && <Text style={s.hint}>{active.hint}</Text>}
          {showSol && <Text style={s.sol}>{active.solution}</Text>}
        </View>
      )}

      {/* Editor */}
      {showEditor && (
        <View style={{ marginTop: 16 }}>
          <TextInput
            value={sql}
            onChangeText={setSql}
            placeholder="SELECT * FROM employees;"
            placeholderTextColor={C.sub}
            multiline
            autoCapitalize="none"
            autoCorrect={false}
            spellCheck={false}
            style={s.input}
          />
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <Pressable style={[s.run, !ready && { opacity: 0.5 }]} onPress={onRun}>
              <Ionicons name="play" size={16} color="#fff" />
              <Text style={s.runText}>{active ? 'Run & check' : 'Run'}</Text>
            </Pressable>
            <Pressable style={s.ghost} onPress={() => setSql('')}>
              <Ionicons name="close" size={18} color={C.sub} />
            </Pressable>
            <Pressable style={s.ghost} onPress={resetDb}>
              <Ionicons name="refresh" size={18} color={C.sub} />
            </Pressable>
          </View>
        </View>
      )}

      {/* Output */}
      {error ? (
        <View style={s.err}>
          <Text style={s.errText}>{error}</Text>
        </View>
      ) : null}

      {verdict && (
        <View style={[s.verdict, { backgroundColor: verdict.ok ? '#14532d' : '#7f1d1d' }]}>
          <Ionicons name={verdict.ok ? 'checkmark-circle' : 'close-circle'} size={20} color="#fff" />
          <Text style={s.verdictText}>{verdict.msg}</Text>
        </View>
      )}

      {result && (
        <View style={{ marginTop: 16 }}>
          <Text style={s.label}>
            {result.isRead ? `${result.rows.length} rows` : `${result.changes} rows changed`} · {result.ms} ms
          </Text>
          {result.cols.length > 0 && <Table cols={result.cols} rows={result.rows} />}
        </View>
      )}

      {showEditor && (
        <Text style={s.note}>SQLite dialect. Reset (circular arrow) restores the sample data.</Text>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  seg: { flexDirection: 'row', backgroundColor: C.card, borderRadius: 12, padding: 3, borderWidth: 1, borderColor: C.border },
  segBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segOn: { backgroundColor: C.primary },
  segText: { color: C.sub, fontWeight: '700' },

  label: { color: C.sub, fontSize: 12, fontWeight: '700', letterSpacing: 0.5, marginBottom: 8 },
  tbl: { backgroundColor: C.card, borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  tblName: { color: C.accent, fontWeight: '800', fontFamily: MONO },
  tblCols: { color: C.sub, fontSize: 12, marginTop: 3, fontFamily: MONO },

  chRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border },
  chIdx: { width: 34, height: 34, borderRadius: 11, backgroundColor: C.card2, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  chIdxText: { color: C.accent, fontWeight: '800' },
  chTitle: { color: C.text, fontSize: 16, fontWeight: '600' },
  chLevel: { fontSize: 12, fontWeight: '700', marginTop: 2 },

  prompt: { backgroundColor: C.card, borderRadius: 14, padding: 14, marginTop: 16, borderWidth: 1, borderColor: C.border },
  pTitle: { color: C.text, fontSize: 18, fontWeight: '800' },
  pText: { color: '#e2e8f0', marginTop: 6, lineHeight: 21 },
  link: { color: C.accent, fontWeight: '700' },
  hint: { color: C.orange, marginTop: 10, lineHeight: 20 },
  sol: { color: '#a5f3fc', marginTop: 10, fontFamily: MONO, fontSize: 12, lineHeight: 18 },

  input: { backgroundColor: '#020617', color: '#a5f3fc', borderRadius: 12, padding: 14, minHeight: 120, textAlignVertical: 'top', fontFamily: MONO, fontSize: 14, borderWidth: 1, borderColor: C.border },
  run: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.green, paddingVertical: 13, borderRadius: 12 },
  runText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  ghost: { width: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: C.card, borderRadius: 12, borderWidth: 1, borderColor: C.border },

  err: { backgroundColor: '#7f1d1d', borderRadius: 12, padding: 12, marginTop: 14 },
  errText: { color: '#fecaca', fontFamily: MONO, fontSize: 12 },
  verdict: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, marginTop: 14 },
  verdictText: { color: '#fff', fontWeight: '700', flex: 1 },

  tr: { flexDirection: 'row' },
  cell: { width: 120, padding: 10, color: C.text, fontSize: 13, borderWidth: StyleSheet.hairlineWidth, borderColor: C.border },
  th: { backgroundColor: C.primary, color: '#fff', fontWeight: '700' },
  note: { color: C.sub, fontSize: 12, marginTop: 18, textAlign: 'center' },
});