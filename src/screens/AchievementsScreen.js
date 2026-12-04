import { View, Text, ScrollView, Switch, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { BADGES } from '../data/badges';
import { useProgress } from '../context/ProgressContext';
import { enableReminder, disableReminder, testReminder } from '../services/reminders';

const fmt = (h, m) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;

export default function AchievementsScreen() {
  const { level, levelPct, xp, streak, bestStreak, badges, reminder, setReminder } = useProgress();
  const earned = BADGES.filter((b) => badges[b.id]).length;

  const toggle = async (on) => {
    if (on) {
      const r = await enableReminder(reminder.hour, reminder.minute);
      if (!r.ok) return Alert.alert('Reminder', r.msg);
      setReminder({ enabled: true });
    } else {
      await disableReminder();
      setReminder({ enabled: false });
    }
  };

  const shift = async (delta) => {
    const t = (reminder.hour * 60 + reminder.minute + delta + 1440) % 1440;
    const hour = Math.floor(t / 60);
    const minute = t % 60;
    setReminder({ hour, minute });
    if (reminder.enabled) await enableReminder(hour, minute);
  };

  const test = async () => {
    const r = await testReminder();
    if (!r.ok) Alert.alert('Reminder', r.msg);
    else Alert.alert('Scheduled', 'A test notification arrives in about 3 seconds. Leave the app or lock the screen to see it.');
  };

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      {/* Level */}
      <View style={s.card}>
        <View style={s.lvlRow}>
          <View>
            <Text style={s.kicker}>LEVEL</Text>
            <Text style={s.lvl}>{level}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 20 }}>
            <View style={s.barBg}>
              <View style={[s.barFill, { width: `${levelPct * 100}%` }]} />
            </View>
            <Text style={s.sub}>{xp % 100}/100 XP to level {level + 1} · {xp} XP total</Text>
          </View>
        </View>
        <View style={s.statRow}>
          <View style={s.stat}>
            <Ionicons name="flame" size={18} color={C.orange} />
            <Text style={s.statText}>{streak} day streak</Text>
          </View>
          <View style={s.stat}>
            <Ionicons name="trophy" size={18} color={C.accent} />
            <Text style={s.statText}>Best {bestStreak}</Text>
          </View>
        </View>
      </View>

      {/* Reminder */}
      <Text style={s.section}>Daily reminder</Text>
      <View style={s.card}>
        <View style={s.remRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.remTitle}>Study reminder</Text>
            <Text style={s.sub}>{reminder.enabled ? `Every day at ${fmt(reminder.hour, reminder.minute)}` : 'Off'}</Text>
          </View>
          <Switch
            value={reminder.enabled}
            onValueChange={toggle}
            trackColor={{ false: C.border, true: C.primary }}
            thumbColor="#fff"
          />
        </View>
        <View style={s.timeRow}>
          <Pressable style={s.round} onPress={() => shift(-30)}>
            <Ionicons name="remove" size={20} color="#fff" />
          </Pressable>
          <Text style={s.time}>{fmt(reminder.hour, reminder.minute)}</Text>
          <Pressable style={s.round} onPress={() => shift(30)}>
            <Ionicons name="add" size={20} color="#fff" />
          </Pressable>
        </View>
        <Pressable style={s.test} onPress={test}>
          <Ionicons name="notifications-outline" size={16} color={C.accent} />
          <Text style={s.testText}>Send test notification</Text>
        </Pressable>
      </View>

      {/* Badges */}
      <Text style={s.section}>Badges · {earned}/{BADGES.length}</Text>
      <View style={s.grid}>
        {BADGES.map((b) => {
          const got = badges[b.id];
          return (
            <View key={b.id} style={[s.badge, got && { borderColor: b.color }]}>
              <View style={[s.bIcon, { backgroundColor: (got ? b.color : C.sub) + '22' }]}>
                <Ionicons name={got ? b.icon : 'lock-closed'} size={26} color={got ? b.color : C.sub} />
              </View>
              <Text style={[s.bTitle, !got && { color: C.sub }]}>{b.title}</Text>
              <Text style={s.bDesc}>{b.desc}</Text>
              {got ? <Text style={[s.bDate, { color: b.color }]}>{got}</Text> : null}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 18, padding: 18, borderWidth: 1, borderColor: C.border },
  section: { color: C.text, fontSize: 18, fontWeight: '700', marginTop: 26, marginBottom: 12 },
  kicker: { color: C.sub, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  lvl: { color: C.accent, fontSize: 44, fontWeight: '800' },
  lvlRow: { flexDirection: 'row', alignItems: 'center' },
  barBg: { height: 10, backgroundColor: C.border, borderRadius: 5 },
  barFill: { height: 10, backgroundColor: C.accent, borderRadius: 5 },
  sub: { color: C.sub, fontSize: 13, marginTop: 8 },
  statRow: { flexDirection: 'row', gap: 20, marginTop: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statText: { color: C.text, fontWeight: '600' },

  remRow: { flexDirection: 'row', alignItems: 'center' },
  remTitle: { color: C.text, fontSize: 16, fontWeight: '700' },
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 16 },
  round: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  time: { color: C.text, fontSize: 26, fontWeight: '800' },
  test: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.card2, paddingVertical: 11, borderRadius: 12, marginTop: 16 },
  testText: { color: C.accent, fontWeight: '700' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badge: { width: '47.8%', backgroundColor: C.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border },
  bIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  bTitle: { color: C.text, fontWeight: '800', fontSize: 15, marginTop: 10 },
  bDesc: { color: C.sub, fontSize: 12, marginTop: 3, lineHeight: 17 },
  bDate: { fontSize: 11, fontWeight: '700', marginTop: 8 },
});