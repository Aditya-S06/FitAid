import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModeCard } from '@/components/ModeCard';
import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { WORKOUT_MODES } from '@/data/modes';
import { planForMode } from '@/lib/planGenerator';
import {
  assertCanStartWorkout,
  isTrainingBlocked,
  RED_FLAG_CLINICIAN_MESSAGE,
} from '@/lib/workoutSafety';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';
import type { WorkoutModeId } from '@/types';

export default function HomeScreen() {
  const name = useOnboardingStore((s) => s.profile.name);
  const profile = useOnboardingStore((s) => s.profile);
  const clearRedFlagBlock = useOnboardingStore((s) => s.clearRedFlagBlock);
  const stats = useProgressStore((s) => s.stats);
  const activePlan = useProgressStore((s) => s.activePlan);
  const setPlan = useProgressStore((s) => s.setPlan);
  const blocked = isTrainingBlocked(profile);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const startMode = (modeId: WorkoutModeId) => {
    if (!assertCanStartWorkout(profile)) return;
    const plan = planForMode(modeId, profile);
    setPlan(plan);
    router.push(`/workout/${modeId}`);
  };

  const startMixed = () => {
    if (!assertCanStartWorkout(profile)) return;
    if (activePlan) {
      if (activePlan.modeIds.length > 1) {
        router.push('/workout/mixed');
      } else {
        router.push(`/workout/${activePlan.modeIds[0]}`);
      }
      return;
    }
    const plan = planForMode(profile.goals[0] ?? 'desk-recovery', profile);
    setPlan(plan);
    router.push(`/workout/${plan.modeIds[0]}`);
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <AppText variant="caption" color={colors.accent}>
          FITAID
        </AppText>
        <AppText variant="hero">
          {greeting}
          {name ? `, ${name}` : ''}
        </AppText>
        <AppText variant="body" muted>
          Evidence-based sessions. Curated library only.
        </AppText>
      </View>

      {blocked && (
        <Card style={styles.blockCard}>
          <AppText variant="captionBold" color={colors.danger}>
            TRAINING PAUSED — RED FLAGS
          </AppText>
          <AppText variant="caption" muted style={{ marginTop: 8, lineHeight: 18 }}>
            {RED_FLAG_CLINICIAN_MESSAGE}
          </AppText>
          <Button
            label="I've been cleared by a clinician"
            variant="secondary"
            onPress={clearRedFlagBlock}
            style={{ marginTop: spacing.md }}
          />
        </Card>
      )}

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <AppText variant="title" color={colors.accent} center>
            {stats.streak}
          </AppText>
          <AppText variant="micro" muted center>
            DAY STREAK
          </AppText>
        </Card>
        <Card style={styles.statCard}>
          <AppText variant="title" color={colors.accent} center>
            {stats.totalWorkouts}
          </AppText>
          <AppText variant="micro" muted center>
            WORKOUTS
          </AppText>
        </Card>
        <Card style={styles.statCard}>
          <AppText variant="title" color={colors.accent} center>
            {stats.totalSets}
          </AppText>
          <AppText variant="micro" muted center>
            SETS LOGGED
          </AppText>
        </Card>
      </View>

      {activePlan && !blocked && (
        <Card style={styles.planCard} accentBorder>
          <AppText variant="captionBold" color={colors.accent}>
            YOUR PLAN
          </AppText>
          <AppText variant="heading" style={{ marginTop: 4 }}>
            {activePlan.name}
          </AppText>
          <AppText variant="caption" muted>
            {activePlan.exercises.length} exercises · ~{activePlan.estimatedMinutes} min ·{' '}
            {activePlan.modeIds.join(' + ')}
          </AppText>
          <Button label="Start planned session" onPress={startMixed} style={{ marginTop: spacing.md }} />
        </Card>
      )}

      <AppText variant="heading" style={styles.section}>
        Modes
      </AppText>
      {WORKOUT_MODES.map((mode) => (
        <ModeCard
          key={mode.id}
          mode={mode}
          workoutsCompleted={stats.workoutsByMode[mode.id] ?? 0}
          progress={Math.min(1, (stats.workoutsByMode[mode.id] ?? 0) / 10)}
          onPress={() => router.push(`/mode/${mode.id}`)}
        />
      ))}

      <Button
        label="Open Alignment deep-dive"
        variant="secondary"
        onPress={() => router.push('/alignment')}
        style={{ marginBottom: spacing.md }}
      />

      <AppText variant="heading" style={styles.section}>
        Quick start
      </AppText>
      <View style={styles.quickRow}>
        {WORKOUT_MODES.map((m) => (
          <Button
            key={m.id}
            label={m.shortTitle}
            variant="ghost"
            size="sm"
            onPress={() => startMode(m.id)}
            style={styles.quickBtn}
          />
        ))}
      </View>

      <View style={{ marginTop: spacing.xl }}>
        <MedicalDisclaimer variant="compact" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
    gap: 6,
  },
  blockCard: {
    marginBottom: spacing.lg,
    borderColor: colors.danger,
    borderWidth: 1,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  planCard: {
    marginBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  quickRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickBtn: {
    flex: 1,
  },
});
