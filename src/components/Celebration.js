import { useEffect, useMemo, useRef } from 'react';
import { View, Text, Modal, Pressable, Animated, StyleSheet, Dimensions, Easing, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../theme';
import { modules } from '../data/homeData';
import { BADGES } from '../data/badges';
import { useProgress } from '../context/ProgressContext';

const { width: W, height: H } = Dimensions.get('window');
const COLORS = ['#22d3ee', '#3b82f6', '#a855f7', '#22c55e', '#f59e0b', '#ef4444'];
const TOP = (Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 50) + 8;

function Piece({ p }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, {
      toValue: 1, duration: p.dur, delay: p.delay,
      easing: Easing.out(Easing.quad), useNativeDriver: true,
    }).start();
  }, []);
  return (
    <Animated.View
      style={{
        position: 'absolute', left: p.x, top: 0, width: p.size, height: p.size * 1.6,
        backgroundColor: p.color, borderRadius: 2,
        opacity: v.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
        transform: [
          { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [-40, H + 40] }) },
          { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, p.drift] }) },
          { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.rot}deg`] }) },
        ],
      }}
    />
  );
}

function ModuleCelebration({ ev, onClose }) {
  const mod = modules.find((m) => m.id === ev.id);
  const scale = useRef(new Animated.Value(0.3)).current;
  const pieces = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        x: Math.random() * W,
        size: 6 + Math.random() * 8,
        delay: Math.random() * 600,
        dur: 1800 + Math.random() * 1400,
        drift: (Math.random() - 0.5) * 140,
        rot: 180 + Math.random() * 540,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })),
    []
  );

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  }, []);

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <View style={s.backdrop}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          {pieces.map((p, i) => (
            <Piece key={i} p={p} />
          ))}
        </View>
        <Animated.View style={[s.card, { transform: [{ scale }] }]}>
          <View style={s.trophy}>
            <Ionicons name="trophy" size={46} color={C.orange} />
          </View>
          <Text style={s.kicker}>MODULE COMPLETE</Text>
          <Text style={s.title}>{mod ? mod.title : `Module ${ev.id}`}</Text>
          {ev.first && <Text style={s.xp}>+50 XP</Text>}
          <Text style={s.sub}>The next module is unlocked on your Roadmap.</Text>
          <Pressable style={s.btn} onPress={onClose}>
            <Text style={s.btnText}>Continue</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

function BadgeToast({ ev, onClose }) {
  const b = BADGES.find((x) => x.id === ev.id);
  const y = useRef(new Animated.Value(-160)).current;

  useEffect(() => {
    if (!b) {
      onClose();
      return undefined;
    }
    Animated.spring(y, { toValue: 0, friction: 7, useNativeDriver: true }).start();
    const t = setTimeout(() => {
      Animated.timing(y, { toValue: -160, duration: 250, useNativeDriver: true }).start(onClose);
    }, 3200);
    return () => clearTimeout(t);
  }, []);

  if (!b) return null;
  return (
    <Animated.View style={[s.toast, { top: TOP, transform: [{ translateY: y }] }]}>
      <Pressable style={s.toastRow} onPress={onClose}>
        <View style={[s.toastIcon, { backgroundColor: b.color + '33' }]}>
          <Ionicons name={b.icon} size={24} color={b.color} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.toastKicker}>BADGE UNLOCKED</Text>
          <Text style={s.toastTitle}>{b.title}</Text>
          <Text style={s.toastDesc}>{b.desc}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function Celebration() {
  const { events, dismissEvent } = useProgress();
  const ev = events[0];
  if (!ev) return null;
  return ev.type === 'module' ? (
    <ModuleCelebration key={ev.k} ev={ev} onClose={dismissEvent} />
  ) : (
    <BadgeToast key={ev.k} ev={ev} onClose={dismissEvent} />
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(2,6,23,0.85)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 360, backgroundColor: C.card, borderRadius: 24, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  trophy: { width: 84, height: 84, borderRadius: 42, backgroundColor: C.orange + '22', alignItems: 'center', justifyContent: 'center' },
  kicker: { color: C.accent, fontWeight: '800', letterSpacing: 2, fontSize: 12, marginTop: 16 },
  title: { color: C.text, fontSize: 26, fontWeight: '800', marginTop: 6, textAlign: 'center' },
  xp: { color: C.orange, fontWeight: '800', fontSize: 18, marginTop: 8 },
  sub: { color: C.sub, textAlign: 'center', marginTop: 10, lineHeight: 20 },
  btn: { backgroundColor: C.primary, paddingVertical: 14, borderRadius: 12, alignSelf: 'stretch', alignItems: 'center', marginTop: 20 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },

  toast: { position: 'absolute', left: 12, right: 12, backgroundColor: C.card2, borderRadius: 16, borderWidth: 1, borderColor: C.border, elevation: 10, zIndex: 99 },
  toastRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  toastIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  toastKicker: { color: C.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  toastTitle: { color: C.text, fontSize: 16, fontWeight: '800', marginTop: 1 },
  toastDesc: { color: C.sub, fontSize: 12, marginTop: 1 },
});