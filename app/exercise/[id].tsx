import { Stack, useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ExerciseAnimationPlayer } from '@/components/animation/ExerciseAnimationPlayer';
import { BodyMap } from '@/components/BodyMap';
import { EvidenceBadge } from '@/components/EvidenceBadge';
import { FormCues } from '@/components/FormCues';
import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { getExerciseById } from '@/data/exercises';
import { getMuscleLabels } from '@/data/muscles';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';
import { planForMode } from '@/lib/planGenerator';
import { assertCanStartWorkout } from '@/lib/workoutSafety';

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = getExerciseById(id ?? '');
  const profile = useOnboardingStore((s) => s.profile);
  const setPlan = useProgressStore((s) => s.setPlan);

  if (!exercise) {
    return (
      <Screen>
        <AppText>Exercise not found in curated library.</AppText>
      </Screen>
    );
  }

  const start = () => {
    if (!assertCanStartWorkout(profile)) return;
    const modeId = exercise.modeIds[0];
    const plan = planForMode(modeId, profile);
    // Pin selected exercise first; drop duplicates; keep plan length (cap 8)
    const pinned = {
      exerciseId: exercise.id,
      sets: exercise.defaultSets,
      reps: exercise.defaultReps,
      holdSec: exercise.defaultHoldSec,
      restSec: exercise.restSec,
    };
    const rest = plan.exercises.filter((e) => e.exerciseId !== exercise.id);
    // Keep full generated length (no hard 6-cap); absolute max 8 from plan generator
    plan.exercises = [pinned, ...rest].slice(0, 8);
    setPlan(plan);
    router.push(`/workout/${modeId}`);
  };

  return (
    <>
      <Stack.Screen options={{ title: exercise.name }} />
      <Screen scroll>
        <ExerciseAnimationPlayer exercise={exercise} variant="detail" autoPlay showMistakes />

        <View style={styles.meta}>
          <View style={styles.badges}>
            {exercise.modeIds.map((m) => (
              <Badge key={m} label={m.replace(/-/g, ' ')} />
            ))}
            <Badge label={`Difficulty ${exercise.difficulty}/5`} tone="muted" />
          </View>
          <AppText variant="body" muted style={styles.summary}>
            {exercise.summary}
          </AppText>
          <AppText variant="caption" muted>
            Sets {exercise.defaultSets} · Reps {exercise.defaultReps}
            {exercise.defaultHoldSec ? ` · Hold ${exercise.defaultHoldSec}s` : ''} · Rest{' '}
            {exercise.restSec}s
          </AppText>
          <AppText variant="caption" color={colors.accent}>
            Tempo: {exercise.animation.tempo} · {exercise.animation.phases.length} teaching steps
          </AppText>
          <AppText variant="caption" color={colors.accent} style={{ marginTop: 4 }}>
            Primary: {getMuscleLabels(exercise.musclesPrimary).join(', ')}
          </AppText>
        </View>

        <AppText variant="heading" style={styles.section}>
          Targeted muscles
        </AppText>
        <BodyMap
          highlighted={[...exercise.musclesPrimary, ...exercise.musclesSecondary]}
          showLegend
          height={280}
        />

        <View style={styles.section}>
          <FormCues cues={exercise.formCues} mistakes={exercise.commonMistakes} />
        </View>

        <Card style={styles.section}>
          <AppText variant="heading">Progressions</AppText>
          {exercise.progressions.map((p) => (
            <AppText key={p} variant="caption" muted style={styles.bullet}>
              ↑ {p}
            </AppText>
          ))}
          <AppText variant="heading" style={{ marginTop: spacing.md }}>
            Regressions
          </AppText>
          {exercise.regressions.map((p) => (
            <AppText key={p} variant="caption" muted style={styles.bullet}>
              ↓ {p}
            </AppText>
          ))}
        </Card>

        <View style={styles.section}>
          <EvidenceBadge evidence={exercise.evidence} />
        </View>

        {exercise.structuralCaveat && (
          <View style={styles.section}>
            <AppText variant="captionBold" color={colors.warning}>
              Structural caveat
            </AppText>
            <AppText variant="caption" muted style={{ marginTop: 6, lineHeight: 18 }}>
              {exercise.structuralCaveat}
            </AppText>
          </View>
        )}

        {exercise.safetyNotes?.map((n) => (
          <AppText key={n} variant="caption" color={colors.danger} style={{ marginBottom: 4 }}>
            ⚠ {n}
          </AppText>
        ))}

        <Button label="Start session with this exercise" onPress={start} style={{ marginTop: spacing.lg }} />
        <View style={{ marginTop: spacing.lg, marginBottom: spacing.xl }}>
          <MedicalDisclaimer variant="stop" />
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  meta: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  summary: {
    lineHeight: 22,
  },
  section: {
    marginTop: spacing.xl,
  },
  bullet: {
    marginTop: 4,
    lineHeight: 18,
  },
});
