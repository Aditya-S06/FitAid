import { Stack, useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { getExercisesByMode } from '@/data/exercises';
import { getMode } from '@/data/modes';
import { planForMode } from '@/lib/planGenerator';
import { assertCanStartWorkout } from '@/lib/workoutSafety';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';
import type { WorkoutModeId } from '@/types';

export default function ModeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const mode = getMode(id ?? '');
  const exercises = getExercisesByMode((id as WorkoutModeId) ?? 'desk-recovery');
  const profile = useOnboardingStore((s) => s.profile);
  const setPlan = useProgressStore((s) => s.setPlan);
  const stats = useProgressStore((s) => s.stats);

  if (!mode) {
    return (
      <Screen>
        <AppText>Mode not found.</AppText>
      </Screen>
    );
  }

  const start = () => {
    if (!assertCanStartWorkout(profile)) return;
    const plan = planForMode(mode.id, profile);
    setPlan(plan);
    router.push(`/workout/${mode.id}`);
  };

  return (
    <>
      <Stack.Screen options={{ title: mode.title }} />
      <Screen scroll>
        <AppText variant="body" muted style={styles.desc}>
          {mode.description}
        </AppText>

        <AppText variant="caption" color={colors.accent}>
          {stats.workoutsByMode[mode.id] ?? 0} sessions completed
        </AppText>

        <AppText variant="heading" style={styles.section}>
          Focus areas
        </AppText>
        {mode.focusAreas.map((f) => (
          <AppText key={f} variant="body" style={styles.bullet}>
            • {f}
          </AppText>
        ))}

        {mode.disclaimer && (
          <View style={styles.section}>
            <MedicalDisclaimer variant="alignment" />
          </View>
        )}

        <Button label={`Start ${mode.shortTitle} session`} onPress={start} style={{ marginTop: spacing.xl }} />

        <AppText variant="heading" style={styles.section}>
          Exercise library
        </AppText>
        {exercises.map((ex) => (
          <Card
            key={ex.id}
            style={styles.card}
            onPress={() => router.push(`/exercise/${ex.id}`)}
          >
            <AppText variant="bodyBold">{ex.name}</AppText>
            <AppText variant="caption" muted numberOfLines={2}>
              {ex.summary}
            </AppText>
            <AppText variant="micro" color={colors.accent} style={{ marginTop: 6 }}>
              Evidence-Backed · Diff {ex.difficulty}/5
            </AppText>
          </Card>
        ))}

        <View style={{ marginTop: spacing.lg }}>
          <MedicalDisclaimer variant="compact" />
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  desc: {
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  section: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  bullet: {
    marginBottom: 4,
    lineHeight: 22,
  },
  card: {
    marginBottom: spacing.sm,
  },
});
