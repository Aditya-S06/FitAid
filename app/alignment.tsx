import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BodyMap } from '@/components/BodyMap';
import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { getExercisesByMode } from '@/data/exercises';
import { planForMode } from '@/lib/planGenerator';
import { assertCanStartWorkout } from '@/lib/workoutSafety';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';

const HIGHLIGHT = [
  'hip-internal-rotators',
  'glute-med',
  'foot-intrinsics',
  'glute-max',
  'quads',
] as const;

export default function AlignmentScreen() {
  const exercises = getExercisesByMode('alignment');
  const profile = useOnboardingStore((s) => s.profile);
  const setPlan = useProgressStore((s) => s.setPlan);

  const start = () => {
    if (!assertCanStartWorkout(profile)) return;
    const plan = planForMode('alignment', profile);
    setPlan(plan);
    router.push('/workout/alignment');
  };

  return (
    <Screen scroll>
      <AppText variant="title">Lower-Limb Alignment</AppText>
      <AppText variant="body" muted style={styles.lead}>
        Corrective work for out-toeing, knee valgus tendency, and hip external-rotation bias —
        through control, strength, and gait awareness.
      </AppText>

      <MedicalDisclaimer variant="alignment" />

      <AppText variant="heading" style={styles.section}>
        Target map
      </AppText>
      <AppText variant="caption" muted style={{ marginBottom: spacing.sm }}>
        Hip internal rotators · Glute medius · Foot intrinsics · Posture/gait cues
      </AppText>
      <BodyMap
        highlighted={[...HIGHLIGHT]}
        lowerBodyFocus
        showLegend
        height={340}
      />

      <Card style={styles.cues}>
        <AppText variant="heading">Posture & gait cues</AppText>
        <AppText variant="caption" muted style={styles.bullet}>
          • Soft knee at contact; avoid forcing toes fully straight against bony preference
        </AppText>
        <AppText variant="caption" muted style={styles.bullet}>
          • Knee tracks over 2nd toe under load (anti-valgus intent)
        </AppText>
        <AppText variant="caption" muted style={styles.bullet}>
          • Level pelvis in single-leg stance (limit Trendelenburg drop)
        </AppText>
        <AppText variant="caption" muted style={styles.bullet}>
          • Short-foot awareness mid-stance without toe clawing
        </AppText>
      </Card>

      <Button label="Start alignment session" onPress={start} style={{ marginTop: spacing.xl }} />

      <AppText variant="heading" style={styles.section}>
        Corrective library
      </AppText>
      {exercises.map((ex) => (
        <Card key={ex.id} style={styles.card} onPress={() => router.push(`/exercise/${ex.id}`)}>
          <AppText variant="bodyBold">{ex.name}</AppText>
          <AppText variant="caption" muted numberOfLines={2}>
            {ex.summary}
          </AppText>
          {ex.structuralCaveat && (
            <AppText variant="micro" color={colors.warning} style={{ marginTop: 6 }} numberOfLines={2}>
              Caveat: {ex.structuralCaveat}
            </AppText>
          )}
        </Card>
      ))}

      <View style={{ marginTop: spacing.lg, marginBottom: spacing.xl }}>
        <MedicalDisclaimer variant="stop" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    marginVertical: spacing.md,
    lineHeight: 22,
  },
  section: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  cues: {
    marginTop: spacing.lg,
  },
  bullet: {
    marginTop: 6,
    lineHeight: 18,
  },
  card: {
    marginBottom: spacing.sm,
  },
});
