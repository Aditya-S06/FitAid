import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { ONBOARDING_ACK, RED_FLAG_QUESTIONS } from '@/data/disclaimers';
import { WORKOUT_MODES } from '@/data/modes';
import { generatePlan } from '@/lib/planGenerator';
import { RED_FLAG_CLINICIAN_MESSAGE } from '@/lib/workoutSafety';
import { colors, radius, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';
import type { AlignmentIssue, Equipment, WorkoutModeId } from '@/types';

const EQUIPMENT: { id: Equipment; label: string }[] = [
  { id: 'none', label: 'Bodyweight only' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'resistance-band', label: 'Resistance band' },
  { id: 'yoga-mat', label: 'Yoga mat' },
  { id: 'foam-roller', label: 'Foam roller' },
  { id: 'chair', label: 'Chair' },
  { id: 'wall', label: 'Wall space' },
];

const ALIGNMENT: { id: AlignmentIssue; label: string }[] = [
  { id: 'out-toeing', label: 'Out-toeing (duck feet)' },
  { id: 'knee-valgus', label: 'Knees cave inward' },
  { id: 'hip-flaring', label: 'Hip flaring / ER bias' },
  { id: 'unknown', label: 'Not sure' },
  { id: 'none', label: 'None of these' },
];

const STEPS = 7;

export default function OnboardingScreen() {
  const {
    profile,
    step,
    setName,
    toggleGoal,
    setRedFlag,
    toggleEquipment,
    toggleAlignment,
    setExperience,
    setDaysPerWeek,
    setSessionMinutes,
    setMedicalAcknowledged,
    setStep,
    complete,
  } = useOnboardingStore();
  const setPlan = useProgressStore((s) => s.setPlan);
  const [painText, setPainText] = useState(profile.painHistory.join(', '));

  const next = () => setStep(Math.min(step + 1, STEPS - 1));
  const back = () => setStep(Math.max(step - 1, 0));

  const finish = () => {
    if (painText.trim()) {
      useOnboardingStore.setState({
        profile: {
          ...useOnboardingStore.getState().profile,
          painHistory: painText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
    }

    const hasRedFlags = useOnboardingStore.getState().profile.hasRedFlags;
    // Always complete onboarding; block training + skip plan when red flags present
    complete();

    if (hasRedFlags || useOnboardingStore.getState().profile.redFlagClearance === 'blocked') {
      Alert.alert('Clinical clearance required', RED_FLAG_CLINICIAN_MESSAGE);
      router.replace('/(tabs)');
      return;
    }

    const plan = generatePlan(useOnboardingStore.getState().profile);
    setPlan(plan);
    router.replace('/(tabs)');
  };

  const canContinue = (): boolean => {
    if (step === 0) return profile.name.trim().length > 0;
    if (step === 1) return profile.goals.length > 0;
    if (step === 3) return profile.redFlags.length >= RED_FLAG_QUESTIONS.length;
    if (step === 6) return profile.medicalAcknowledged;
    return true;
  };

  return (
    <Screen scroll>
      <View style={styles.progressRow}>
        {Array.from({ length: STEPS }).map((_, i) => (
          <View key={i} style={[styles.pip, i <= step && styles.pipOn]} />
        ))}
      </View>

      <AppText variant="micro" color={colors.accent} style={styles.stepLabel}>
        STEP {step + 1} / {STEPS}
      </AppText>

      {step === 0 && (
        <View style={styles.block}>
          <AppText variant="hero">Welcome to FitAid</AppText>
          <AppText variant="body" muted style={styles.sub}>
            Evidence-based recovery, strength, and alignment — never random workouts.
          </AppText>
          <AppText variant="captionBold" style={styles.fieldLabel}>
            What should we call you?
          </AppText>
          <TextInput
            value={profile.name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            autoCapitalize="words"
          />
        </View>
      )}

      {step === 1 && (
        <View style={styles.block}>
          <AppText variant="title">Your goals</AppText>
          <AppText variant="body" muted style={styles.sub}>
            Select one or more modes. Plans can mix them.
          </AppText>
          {WORKOUT_MODES.map((m) => {
            const on = profile.goals.includes(m.id);
            return (
              <Chip
                key={m.id}
                label={m.title}
                selected={on}
                selectionMode="multi"
                onPress={() => toggleGoal(m.id as WorkoutModeId)}
              />
            );
          })}
        </View>
      )}

      {step === 2 && (
        <View style={styles.block}>
          <AppText variant="title">Pain history</AppText>
          <AppText variant="body" muted style={styles.sub}>
            Optional. List areas of past or current discomfort (comma-separated). This does not diagnose.
          </AppText>
          <TextInput
            value={painText}
            onChangeText={setPainText}
            placeholder="e.g. neck stiffness, right knee"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, styles.multiline]}
            multiline
          />
          <MedicalDisclaimer variant="stop" />
        </View>
      )}

      {step === 3 && (
        <View style={styles.block}>
          <AppText variant="title">Safety screen</AppText>
          <AppText variant="body" muted style={styles.sub}>
            Red-flag questions. If you answer Yes to any, see a clinician before training.
          </AppText>
          {RED_FLAG_QUESTIONS.map((q) => {
            const ans = profile.redFlags.find((r) => r.questionId === q.id)?.answer;
            return (
              <View key={q.id} style={styles.flagCard}>
                <AppText variant="body" style={styles.flagQ}>
                  {q.text}
                </AppText>
                <View style={styles.flagRow}>
                  <Chip
                    label="No"
                    selected={ans === false}
                    selectionMode="single"
                    accessibilityLabel={`${q.text}: No`}
                    onPress={() => setRedFlag(q.id, false)}
                  />
                  <Chip
                    label="Yes"
                    selected={ans === true}
                    selectionMode="single"
                    accessibilityLabel={`${q.text}: Yes`}
                    onPress={() => setRedFlag(q.id, true)}
                    danger
                  />
                </View>
              </View>
            );
          })}
          {profile.hasRedFlags && (
            <View style={styles.alert}>
              <AppText variant="captionBold" color={colors.danger}>
                You reported one or more red flags. FitAid is not appropriate as primary care — consult a licensed professional before exercising.
              </AppText>
            </View>
          )}
        </View>
      )}

      {step === 4 && (
        <View style={styles.block}>
          <AppText variant="title">Equipment</AppText>
          <AppText variant="body" muted style={styles.sub}>
            We only prescribe from the library using gear you have.
          </AppText>
          {EQUIPMENT.map((e) => (
            <Chip
              key={e.id}
              label={e.label}
              selected={profile.equipment.includes(e.id)}
              selectionMode="multi"
              onPress={() => toggleEquipment(e.id)}
            />
          ))}
          <AppText variant="title" style={{ marginTop: spacing.xl }}>
            Alignment (self-report)
          </AppText>
          <AppText variant="body" muted style={styles.sub}>
            Optional. Exercise improves control — not fixed bony torsion.
          </AppText>
          {ALIGNMENT.map((a) => (
            <Chip
              key={a.id}
              label={a.label}
              selected={profile.alignmentIssues.includes(a.id)}
              selectionMode="multi"
              onPress={() => toggleAlignment(a.id)}
            />
          ))}
          <MedicalDisclaimer variant="alignment" />
        </View>
      )}

      {step === 5 && (
        <View style={styles.block}>
          <AppText variant="title">Experience & schedule</AppText>
          {(['beginner', 'intermediate', 'advanced'] as const).map((e) => (
            <Chip
              key={e}
              label={e.charAt(0).toUpperCase() + e.slice(1)}
              selected={profile.experience === e}
              selectionMode="single"
              onPress={() => setExperience(e)}
            />
          ))}
          <AppText variant="captionBold" style={styles.fieldLabel}>
            Days per week: {profile.daysPerWeek}
          </AppText>
          <View style={styles.flagRow}>
            {[2, 3, 4, 5].map((n) => (
              <Chip
                key={n}
                label={`${n}`}
                selected={profile.daysPerWeek === n}
                selectionMode="single"
                onPress={() => setDaysPerWeek(n)}
              />
            ))}
          </View>
          <AppText variant="captionBold" style={styles.fieldLabel}>
            Session length: {profile.sessionMinutes} min
          </AppText>
          <View style={styles.flagRow}>
            {[15, 25, 40].map((n) => (
              <Chip
                key={n}
                label={`${n}m`}
                selected={profile.sessionMinutes === n}
                selectionMode="single"
                onPress={() => setSessionMinutes(n)}
              />
            ))}
          </View>
        </View>
      )}

      {step === 6 && (
        <View style={styles.block}>
          <AppText variant="title">Before you start</AppText>
          <MedicalDisclaimer variant="full" />
          <View style={{ height: spacing.md }} />
          <MedicalDisclaimer variant="alignment" />
          <Pressable
            onPress={() => setMedicalAcknowledged(!profile.medicalAcknowledged)}
            style={styles.ackRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: profile.medicalAcknowledged }}
          >
            <View style={[styles.checkbox, profile.medicalAcknowledged && styles.checkboxOn]} />
            <AppText variant="caption" style={{ flex: 1, lineHeight: 18 }}>
              {ONBOARDING_ACK}
            </AppText>
          </Pressable>
        </View>
      )}

      <View style={styles.nav}>
        {step > 0 && <Button label="Back" variant="ghost" onPress={back} style={{ flex: 1 }} />}
        {step < STEPS - 1 ? (
          <Button
            label="Continue"
            onPress={next}
            disabled={!canContinue()}
            style={{ flex: 2 }}
          />
        ) : (
          <Button
            label="Create my plan"
            onPress={finish}
            disabled={!canContinue()}
            style={{ flex: 2 }}
          />
        )}
      </View>
    </Screen>
  );
}

function Chip({
  label,
  selected,
  onPress,
  danger,
  selectionMode = 'multi',
  accessibilityLabel,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  danger?: boolean;
  /** multi → checkbox; single → radio */
  selectionMode?: 'multi' | 'single';
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={selectionMode === 'multi' ? 'checkbox' : 'radio'}
      accessibilityState={
        selectionMode === 'multi' ? { checked: selected } : { selected }
      }
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.chip,
        selected && styles.chipOn,
        selected && danger && styles.chipDanger,
      ]}
    >
      <AppText
        variant="captionBold"
        color={selected ? (danger ? colors.danger : colors.accent) : colors.textSecondary}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  pip: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  pipOn: {
    backgroundColor: colors.accent,
  },
  stepLabel: {
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },
  block: {
    gap: spacing.sm,
  },
  sub: {
    marginBottom: spacing.md,
    lineHeight: 22,
  },
  fieldLabel: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
    color: colors.text,
    fontSize: 16,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  chip: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    marginBottom: spacing.sm,
  },
  chipOn: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  chipDanger: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerMuted,
  },
  flagCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  flagQ: {
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  flagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  alert: {
    backgroundColor: colors.dangerMuted,
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.sm,
  },
  ackRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    marginTop: 2,
  },
  checkboxOn: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  nav: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xxxl,
    marginBottom: spacing.xl,
  },
});
