import { StyleSheet, View } from 'react-native';

import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { WORKOUT_MODES } from '@/data/modes';
import { colors, radius, spacing } from '@/constants/theme';
import { useProgressStore } from '@/stores/progressStore';

export default function ProgressScreen() {
  const stats = useProgressStore((s) => s.stats);

  return (
    <Screen scroll>
      <AppText variant="body" muted style={styles.intro}>
        Offline-friendly history of completed sessions and sets.
      </AppText>

      <View style={styles.grid}>
        <Card style={styles.bigStat}>
          <AppText variant="hero" color={colors.accent} center>
            {stats.streak}
          </AppText>
          <AppText variant="caption" muted center>
            Current streak (days)
          </AppText>
        </Card>
        <Card style={styles.bigStat}>
          <AppText variant="hero" color={colors.accent} center>
            {stats.totalWorkouts}
          </AppText>
          <AppText variant="caption" muted center>
            Workouts completed
          </AppText>
        </Card>
      </View>

      <AppText variant="heading" style={styles.section}>
        By mode
      </AppText>
      {WORKOUT_MODES.map((m) => {
        const count = stats.workoutsByMode[m.id] ?? 0;
        const max = Math.max(1, ...Object.values(stats.workoutsByMode), 1);
        const pct = Math.round((count / max) * 100);
        return (
          <View key={m.id} style={styles.modeRow}>
            <View style={styles.modeLabel}>
              <AppText variant="bodyBold">{m.shortTitle}</AppText>
              <AppText variant="caption" muted>
                {count}
              </AppText>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
          </View>
        );
      })}

      <AppText variant="heading" style={styles.section}>
        Recent history
      </AppText>
      {stats.history.length === 0 ? (
        <Card>
          <AppText variant="body" muted>
            No sessions yet. Complete a workout to log progress.
          </AppText>
        </Card>
      ) : (
        stats.history.slice(0, 15).map((h) => (
          <Card key={h.sessionId} style={styles.histCard}>
            <View style={styles.histRow}>
              <AppText variant="bodyBold">{h.modeId}</AppText>
              <AppText variant="caption" muted>
                {new Date(h.date).toLocaleDateString()}
              </AppText>
            </View>
            <AppText variant="caption" muted>
              {h.exercisesCompleted} exercises · {h.setsCompleted} sets ·{' '}
              {Math.round(h.durationSec / 60)} min
            </AppText>
          </Card>
        ))
      )}

      <View style={{ marginTop: spacing.xl }}>
        <MedicalDisclaimer variant="compact" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginBottom: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  bigStat: {
    flex: 1,
  },
  section: {
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
  modeRow: {
    marginBottom: spacing.md,
  },
  modeLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  barTrack: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: radius.full,
  },
  histCard: {
    marginBottom: spacing.sm,
  },
  histRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
});
