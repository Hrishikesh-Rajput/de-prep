import { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dkey, addDays, schedule } from '../services/srs';
import { disableReminder } from '../services/reminders';
import { BADGES } from '../data/badges';

const KEY = 'de_prep_state_v1';
const OLD_KEY = 'de_prep_completed_modules';

const initial = {
  completed: [],
  activity: {},
  topicStats: {},
  quizBest: {},
  cards: {},
  xp: 0,
  readTopics: [],
  lastTopic: null,
  solved: [],
  badges: {},
  xpModules: [],
  reminder: { enabled: false, hour: 20, minute: 0 },
  bookmarks: [],     // 'n:<topicId>' or 'q:<questionId>'
  wrongIds: [],      // questions last answered wrong
  mockHistory: [],   // [{ date, pct, n }]
  settings: { fontSize: 16 },
};

const Ctx = createContext(null);
const emptyDay = { xp: 0, questions: 0, correct: 0, cards: 0, topicIds: [] };
const uid = () => `${Date.now()}${Math.random().toString(36).slice(2, 7)}`;

const withActivity = (s, { xp = 0, questions = 0, correct = 0, cards = 0, topicId = null }) => {
  const day = dkey();
  const cur = s.activity[day] || emptyDay;
  const topicIds = topicId && !cur.topicIds.includes(topicId) ? [...cur.topicIds, topicId] : cur.topicIds;
  return {
    ...s,
    xp: s.xp + xp,
    activity: {
      ...s.activity,
      [day]: {
        xp: cur.xp + xp,
        questions: cur.questions + questions,
        correct: cur.correct + correct,
        cards: cur.cards + cards,
        topicIds,
      },
    },
  };
};

const addModule = (s, id) => {
  if (s.completed.includes(id)) return s;
  const first = !s.xpModules.includes(id);
  const n = { ...s, completed: [...s.completed, id], xpModules: first ? [...s.xpModules, id] : s.xpModules };
  return first ? withActivity(n, { xp: 50 }) : n;
};

const activeDay = (a) => !!a && (a.xp > 0 || a.questions > 0 || a.cards > 0 || a.topicIds.length > 0);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [events, setEvents] = useState([]);
  const awarded = useRef(new Set());

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          setState({ ...initial, ...saved, settings: { ...initial.settings, ...(saved.settings || {}) } });
        } else {
          const old = await AsyncStorage.getItem(OLD_KEY);
          if (old) setState({ ...initial, completed: JSON.parse(old) });
        }
      } catch (e) {}
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  /* ---------- actions ---------- */
  const complete = (id) => {
    if (state.completed.includes(id)) return;
    setEvents((e) => [...e, { k: uid(), type: 'module', id, first: !state.xpModules.includes(id) }]);
    setState((s) => addModule(s, id));
  };

  const undo = (id) => setState((s) => ({ ...s, completed: s.completed.filter((x) => x < id) }));

  const reset = () => {
    awarded.current = new Set();
    setEvents([]);
    setState(initial);
    disableReminder();
  };

  const markRead = (topicId) =>
    setState((s) => {
      const isNew = !s.readTopics.includes(topicId);
      const base = {
        ...s,
        lastTopic: topicId,
        readTopics: isNew ? [...s.readTopics, topicId] : s.readTopics,
      };
      return withActivity(base, { xp: isNew ? 5 : 0, topicId });
    });

  const recordAnswer = (topicId, correct, qid) =>
    setState((s) => {
      const t = s.topicStats[topicId] || { right: 0, wrong: 0 };
      const topicStats = {
        ...s.topicStats,
        [topicId]: { right: t.right + (correct ? 1 : 0), wrong: t.wrong + (correct ? 0 : 1) },
      };
      let wrongIds = s.wrongIds;
      if (qid) {
        wrongIds = correct
          ? s.wrongIds.filter((x) => x !== qid)
          : s.wrongIds.includes(qid)
          ? s.wrongIds
          : [...s.wrongIds, qid];
      }
      return withActivity({ ...s, topicStats, wrongIds }, { xp: correct ? 10 : 2, questions: 1, correct: correct ? 1 : 0 });
    });

  const finishQuiz = ({ moduleId, percent, full }) => {
    const pass = percent >= 0.7;
    const unlocked = full && pass && !state.completed.includes(moduleId);
    if (unlocked) {
      setEvents((e) => [...e, { k: uid(), type: 'module', id: moduleId, first: !state.xpModules.includes(moduleId) }]);
    }
    setState((s) => {
      let n = s;
      if (full) n = { ...n, quizBest: { ...n.quizBest, [moduleId]: Math.max(n.quizBest[moduleId] || 0, percent) } };
      if (pass) n = withActivity(n, { xp: 25 });
      if (unlocked) n = addModule(n, moduleId);
      return n;
    });
    return { pass, unlocked };
  };

  const reviewCard = (cardId, rating) =>
    setState((s) =>
      withActivity(
        { ...s, cards: { ...s.cards, [cardId]: schedule(s.cards[cardId], rating) } },
        { xp: rating === 'again' ? 1 : rating === 'good' ? 4 : 6, cards: 1 }
      )
    );

  const solveChallenge = (id) =>
    setState((s) => (s.solved.includes(id) ? s : withActivity({ ...s, solved: [...s.solved, id] }, { xp: 20 })));

  const setReminder = (r) => setState((s) => ({ ...s, reminder: { ...s.reminder, ...r } }));
  const toggleBookmark = (key) =>
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(key) ? s.bookmarks.filter((x) => x !== key) : [...s.bookmarks, key],
    }));
  const awardXp = (n) => setState((s) => withActivity(s, { xp: n }));
  const saveMock = (entry) => setState((s) => ({ ...s, mockHistory: [...s.mockHistory, entry].slice(-10) }));
  const setSettings = (p) => setState((s) => ({ ...s, settings: { ...s.settings, ...p } }));
  const dismissEvent = () => setEvents((e) => e.slice(1));

  /* ---------- derived ---------- */
  const today = dkey();

  let streak = 0;
  let k = activeDay(state.activity[today]) ? today : addDays(today, -1);
  while (activeDay(state.activity[k])) {
    streak += 1;
    k = addDays(k, -1);
  }

  const days = Object.keys(state.activity).filter((d) => activeDay(state.activity[d])).sort();
  let bestStreak = 0;
  let run = 0;
  let prev = null;
  days.forEach((d) => {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
    prev = d;
  });
  bestStreak = Math.max(bestStreak, streak);

  const answered = Object.values(state.topicStats).reduce((a, t) => a + t.right + t.wrong, 0);
  const cardsTotal = Object.values(state.activity).reduce((a, d) => a + (d.cards || 0), 0);

  const todayStats = state.activity[today] || emptyDay;
  const idx = (new Date().getDay() + 6) % 7;
  const monday = addDays(today, -idx);
  const weekXp = [0, 1, 2, 3, 4, 5, 6].map((i) => state.activity[addDays(monday, i)]?.xp || 0);

  const level = Math.floor(state.xp / 100) + 1;
  const levelPct = (state.xp % 100) / 100;

  /* ---------- badge detection ---------- */
  useEffect(() => {
    if (!ready) return;
    const ctx = { bestStreak, answered, cards: cardsTotal };
    const fresh = BADGES.filter(
      (b) => !state.badges[b.id] && !awarded.current.has(b.id) && b.check(state, ctx)
    );
    if (!fresh.length) return;
    fresh.forEach((b) => awarded.current.add(b.id));
    const day = dkey();
    setState((s) => ({
      ...s,
      badges: { ...s.badges, ...Object.fromEntries(fresh.map((b) => [b.id, day])) },
    }));
    setEvents((e) => [...e, ...fresh.map((b) => ({ k: uid(), type: 'badge', id: b.id }))]);
  }, [state, ready]);

  const value = {
    ...state,
    ready,
    today,
    streak,
    bestStreak,
    answered,
    todayStats,
    weekXp,
    todayIdx: idx,
    level,
    levelPct,
    events,
    complete,
    undo,
    reset,
    markRead,
    recordAnswer,
    finishQuiz,
    reviewCard,
    solveChallenge,
    setReminder,
    toggleBookmark,
    awardXp,
    saveMock,
    setSettings,
    dismissEvent,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProgress = () => useContext(Ctx);