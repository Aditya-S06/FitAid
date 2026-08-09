import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing } from '@/constants/theme';
import { useWorkoutStore } from '@/stores/workoutStore';
import { AppText } from './ui/AppText';

function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

/** Built-in stopwatch for active exercise work */
export function ExerciseStopwatch() {
  const sec = useWorkoutStore((s) => s.exerciseTimerSec);
  const running = useWorkoutStore((s) => s.timerRunning);
  const tick = useWorkoutStore((s) => s.tickTimer);
  const toggle = useWorkoutStore((s) => s.toggleTimer);
  const reset = useWorkoutStore((s) => s.resetTimer);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => tick(), 1000);
    return () => clearInterval(id);
  }, [running, tick]);

  return (
    <View style={styles.box}>
      <AppText variant="micro" muted>
        STOPWATCH
      </AppText>
      <AppText variant="timer" color={colors.accent}>
        {formatTime(sec)}
      </AppText>
      <View style={styles.controls}>
        <Pressable onPress={toggle} style={styles.iconBtn} accessibilityLabel={running ? 'Pause' : 'Start'}>
          <Ionicons name={running ? 'pause' : 'play'} size={22} color={colors.accent} />
        </Pressable>
        <Pressable onPress={reset} style={styles.iconBtn} accessibilityLabel="Reset timer">
          <Ionicons name="refresh" size={22} color={colors.textSecondary} />
        </Pressable>
      </View>
    </View>
  );
}

/** Rest countdown between sets */
export function RestTimer() {
  const remaining = useWorkoutStore((s) => s.restRemainingSec);
  const tickRest = useWorkoutStore((s) => s.tickRest);
  const clearRest = useWorkoutStore((s) => s.clearRest);
  const status = useWorkoutStore((s) => s.session?.status);

  useEffect(() => {
    if (status !== 'resting' || remaining <= 0) return;
    const id = setInterval(() => tickRest(), 1000);
    return () => clearInterval(id);
  }, [status, remaining, tickRest]);

  if (status !== 'resting' || remaining <= 0) return null;

  return (
    <View style={styles.restOverlay}>
      <AppText variant="micro" color={colors.accent}>
        REST
      </AppText>
      <AppText variant="timer" color={colors.text}>
        {formatTime(remaining)}
      </AppText>
      <Pressable onPress={clearRest} style={styles.skipRest}>
        <AppText variant="captionBold" color={colors.accent}>
          Skip rest
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.sm,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restOverlay: {
    alignItems: 'center',
    backgroundColor: colors.accentMuted,
    borderRadius: radius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.accent,
    marginVertical: spacing.md,
  },
  skipRest: {
    marginTop: spacing.md,
    padding: spacing.sm,
  },
});
