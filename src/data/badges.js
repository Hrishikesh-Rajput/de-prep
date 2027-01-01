import { topics as pySparkTopics } from './pyspark';

export const BADGES = [
  { id: 'first_read', title: 'First Steps', desc: 'Read your first note', icon: 'book', color: '#3b82f6', check: (s) => s.readTopics.length >= 1 },
  { id: 'all_notes', title: 'Bookworm', desc: 'Read every PySpark note', icon: 'library', color: '#06b6d4', check: (s) => pySparkTopics.every((t) => s.readTopics.includes(t.id)) },
  { id: 'q10', title: 'Warming Up', desc: 'Answer 10 quiz questions', icon: 'help-circle', color: '#22c55e', check: (s, c) => c.answered >= 10 },
  { id: 'q50', title: 'Quiz Machine', desc: 'Answer 50 quiz questions', icon: 'flash', color: '#f59e0b', check: (s, c) => c.answered >= 50 },
  { id: 'perfect', title: 'Flawless', desc: 'Score 100% on a module quiz', icon: 'star', color: '#eab308', check: (s) => Object.values(s.quizBest).some((p) => p >= 1) },
  { id: 'mod1', title: 'Level Cleared', desc: 'Complete your first module', icon: 'flag', color: '#22c55e', check: (s) => s.completed.length >= 1 },
  { id: 'spark', title: 'Spark Master', desc: 'Complete the PySpark module', icon: 'flame', color: '#f97316', check: (s) => s.completed.includes(6) },
  { id: 'half', title: 'Halfway There', desc: 'Complete 8 modules', icon: 'trending-up', color: '#a855f7', check: (s) => s.completed.length >= 8 },
  { id: 'streak3', title: 'On a Roll', desc: 'Reach a 3-day streak', icon: 'calendar', color: '#f59e0b', check: (s, c) => c.bestStreak >= 3 },
  { id: 'streak7', title: 'Unstoppable', desc: 'Reach a 7-day streak', icon: 'rocket', color: '#ef4444', check: (s, c) => c.bestStreak >= 7 },
  { id: 'cards25', title: 'Card Shark', desc: 'Review 25 flashcards', icon: 'albums', color: '#a855f7', check: (s, c) => c.cards >= 25 },
  { id: 'sql1', title: 'Query Rookie', desc: 'Solve a SQL challenge', icon: 'terminal', color: '#22c55e', check: (s) => s.solved.length >= 1 },
  { id: 'sql8', title: 'SQL Ninja', desc: 'Solve all 8 SQL challenges', icon: 'trophy', color: '#eab308', check: (s) => s.solved.length >= 8 },
  { id: 'lvl5', title: 'Level 5', desc: 'Reach 400 XP', icon: 'medal', color: '#3b82f6', check: (s) => s.xp >= 400 },
  { id: 'mock80', title: 'Exam Ready', desc: 'Score 80%+ on a mock test', icon: 'ribbon', color: '#a855f7', check: (s) => s.mockHistory.some((m) => m.pct >= 0.8) },
  { id: 'saver', title: 'Collector', desc: 'Bookmark 5 items', icon: 'bookmark', color: '#f59e0b', check: (s) => s.bookmarks.length >= 5 },
];