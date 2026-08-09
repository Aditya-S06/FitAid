import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { ExerciseAnimationPlayer } from '@/components/animation/ExerciseAnimationPlayer';
import { FormBriefModal } from '@/components/animation/FormBriefModal';
import { SetTracker } from '@/components/SetTracker';
import { ExerciseStopwatch, RestTimer } from '@/components/WorkoutTimer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { getExerciseById } from '@/data/exercises';
import { WORKOUT_MODES } from '@/data/modes';
import { generatePlan, planForMode } from '@/lib/planGenerator';
import { assertCanStartWorkout } from '@/lib/workoutSafety';
import { colors, radius, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useProgressStore } from '@/stores/progressStore';
import { useWorkoutStore } from '@/stores/workoutStore';
import type { WorkoutModeId } from '@/types';

const VALID_MODE_IDS = new Set<string>([
  'mixed',
  ...WORKOUT_MODES.map((m) => m.id),
]);

export default function ActiveWorkoutScreen() {
  const { modeId } = useLocalSearchParams<{ modeId: string }>();
  const insets = useSafeAreaInsets();
  const profile = useOnboardingStore((s) => s.profile);
  const activePlan = useProgressStore((s) => s.activePlan);
  const recordWorkout = useProgressStore((s) => s.recordWorkout);

  const session = useWorkoutStore((s) => s.session);
  const planned = useWorkoutStore((s) => s.planned);
  const startSession = useWorkoutStore((s) => s.startSession);
  const completeSet = useWorkoutStore((s) => s.completeSet);
  const skipExercise = useWorkoutStore((s) => s.skipExercise);
  const nextExercise = useWorkoutStore((s) => s.nextExercise);
  const prevExercise = useWorkoutStore((s) => s.prevExercise);
  const finishSession = useWorkoutStore((s) => s.finishSession);
  const abandonSession = useWorkoutStore((s) => s.abandonSession);

  const [briefSeen, setBriefSeen] = useState<Record<string, boolean>>({});
  const [briefOpen, setBriefOpen] = useState(false);
  const [formExpanded, setFormExpanded] = useState(true);
  const [invalidMode, setInvalidMode] = useState(false);

  const modeValid = Boolean(modeId && VALID_MODE_IDS.has(modeId));

  useEffect(() => {
    if (!modeId || !VALID_MODE_IDS.has(modeId)) {
      setInvalidMode(true);
      return;
    }
    setInvalidMode(false);

    if (session?.status === 'active' || session?.status === 'resting') return;
    if (session?.status === 'completed') return;

    if (!assertCanStartWorkout(profile)) {
      router.replace('/(tabs)');
      return;
    }

    const mid = modeId as WorkoutModeId | 'mixed';
    let plan = activePlan;
    if (!plan || (mid !== 'mixed' && !plan.modeIds.includes(mid as WorkoutModeId))) {
      if (mid === 'mixed') {
        plan = generatePlan({
          ...profile,
          goals: profile.goals.length > 0 ? profile.goals : ['desk-recovery'],
          completed: true,
          medicalAcknowledged: true,
        });
      } else {
        plan = planForMode(mid as WorkoutModeId, profile);
      }
    }
    startSession({
      modeId: mid,
      planned: plan.exercises,
      planId: plan.id,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modeId]);

  const currentId = session?.exercises[session.currentExerciseIndex]?.exerciseId;
  const exercise = currentId ? getExerciseById(currentId) : undefined;
  const plannedEx = session ? planned[session.currentExerciseIndex] : undefined;
  const setLog = session?.exercises[session.currentExerciseIndex];

  useEffect(() => {
    if (!currentId || !exercise) return;
    if (!briefSeen[currentId]) {
      setBriefOpen(true);
    }
  }, [currentId, exercise, briefSeen]);

  const progressPct = useMemo(() => {
    if (!session) return 0;
    const total = session.exercises.reduce((a, e) => a + e.sets.length, 0);
    const done = session.exercises.reduce(
      (a, e) => a + e.sets.filter((s) => s.completed).length,
      0,
    );
    return total ? done / total : 0;
  }, [session]);

  const onCompleteSet = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      /* web may not support */
    }
    const reps =
      typeof plannedEx?.reps === 'number'
        ? plannedEx.reps
        : exercise && typeof exercise.defaultReps === 'number'
          ? exercise.defaultReps
          : undefined;
    completeSet(reps);
  };

  const onFinish = () => {
    const finished = finishSession() ?? session;
    if (finished) {
      const setsCompleted = finished.exercises.reduce(
        (a, e) => a + e.sets.filter((s) => s.completed).length,
        0,
      );
      const exercisesCompleted = finished.exercises.filter(
        (e) => !e.skipped && e.sets.some((s) => s.completed),
      ).length;
      const start = new Date(finished.startedAt).getTime();
      const end = new Date(finished.endedAt ?? Date.now()).getTime();
      recordWorkout({
        sessionId: finished.id,
        date: new Date().toISOString(),
        modeId: String(finished.modeId),
        durationSec: Math.max(0, Math.round((end - start) / 1000)),
        exercisesCompleted,
        setsCompleted,
      });
    }
    abandonSession();
    router.replace('/(tabs)/progress');
  };

  if (invalidMode || !modeValid) {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <AppText variant="title" center>
          Workout mode not found
        </AppText>
        <AppText variant="body" muted center style={{ marginVertical: spacing.md }}>
          “{modeId ?? 'unknown'}” is not a valid FitAid mode.
        </AppText>
        <Button label="Back home" onPress={() => router.replace('/(tabs)')} />
      </Screen>
    );
  }

  if (!session || !exercise) {
    return (
      <Screen>
        <AppText>Preparing session…</AppText>
      </Screen>
    );
  }

  if (session.status === 'completed') {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <AppText variant="hero" center color={colors.accent}>
          Session complete
        </AppText>
        <AppText variant="body" muted center style={{ marginVertical: spacing.lg }}>
          Progress will be saved to your history.
        </AppText>
        <Button label="Save & view progress" onPress={onFinish} />
        <Button
          label="Back home"
          variant="ghost"
          onPress={() => {
            onFinish();
            router.replace('/(tabs)');
          }}
          style={{ marginTop: spacing.md }}
        />
      </Screen>
    );
  }

  const totalSets = plannedEx?.sets ?? exercise.defaultSets;
  const formTip = exercise.formCues[session.currentSetIndex % exercise.formCues.length];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Session progress */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => {
            abandonSession();
            router.back();
          }}
          hitSlop={12}
        >
          <AppText variant="captionBold" color={colors.textSecondary}>
            Exit
          </AppText>
        </Pressable>
        <AppText variant="caption" muted>
          {session.currentExerciseIndex + 1}/{session.exercises.length}
        </AppText>
        <Pressable onPress={onFinish} hitSlop={12}>
          <AppText variant="captionBold" color={colors.accent}>
            Finish
          </AppText>
        </Pressable>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${Math.round(progressPct * 100)}%` }]} />
      </View>

      <Screen scroll padded edges={['left', 'right', 'bottom']}>
        <AppText variant="micro" color={colors.accent} center>
          {String(session.modeId).replace(/-/g, ' ').toUpperCase()}
        </AppText>
        <AppText variant="title" center style={styles.name}>
          {exercise.name}
        </AppText>

        <Pressable onPress={() => setFormExpanded((v) => !v)} style={styles.formToggle}>
          <AppText variant="captionBold" color={colors.accent}>
            {formExpanded ? 'Hide form guide' : 'Show form guide'}
          </AppText>
        </Pressable>

        {formExpanded && (
          <View style={styles.formPlayer}>
            <ExerciseAnimationPlayer
              exercise={exercise}
              variant="session"
              autoPlay
              showMistakes
            />
          </View>
        )}

        <View style={styles.repBlock}>
          <AppText variant="micro" muted center>
            TARGET REPS / HOLD
          </AppText>
          <AppText variant="repCount" color={colors.accent} center>
            {plannedEx?.reps ?? exercise.defaultReps}
          </AppText>
          {plannedEx?.holdSec || exercise.defaultHoldSec ? (
            <AppText variant="caption" muted center>
              Hold {plannedEx?.holdSec ?? exercise.defaultHoldSec}s each
            </AppText>
          ) : null}
          <AppText variant="caption" muted center style={{ marginTop: 4 }}>
            Tempo: {exercise.animation.tempo}
          </AppText>
        </View>

        <SetTracker
          sets={setLog?.sets ?? []}
          currentSetIndex={session.currentSetIndex}
          totalSets={totalSets}
        />

        <View style={styles.tip}>
          <AppText variant="micro" color={colors.accent}>
            FORM TIP · PHASE CUE
          </AppText>
          <AppText variant="body" style={styles.tipText}>
            {formTip}
          </AppText>
          <Pressable
            onPress={() => setBriefOpen(true)}
            style={{ marginTop: spacing.sm }}
          >
            <AppText variant="captionBold" color={colors.accent}>
              Replay full form brief
            </AppText>
          </Pressable>
        </View>

        <FormBriefModal
          visible={briefOpen}
          exercise={exercise}
          onDismiss={() => {
            if (currentId) {
              setBriefSeen((s) => ({ ...s, [currentId]: true }));
            }
            setBriefOpen(false);
          }}
        />

        <RestTimer />
        <ExerciseStopwatch />

        <View style={styles.actions}>
          <Button label="Complete set" onPress={onCompleteSet} size="lg" />
          <View style={styles.rowActions}>
            <Button label="Prev" variant="ghost" onPress={prevExercise} style={{ flex: 1 }} />
            <Button label="Skip" variant="ghost" onPress={skipExercise} style={{ flex: 1 }} />
            <Button label="Next" variant="secondary" onPress={nextExercise} style={{ flex: 1 }} />
          </View>
        </View>

        <AppText variant="caption" muted center style={styles.safety}>
          Stop if sharp pain, numbness, or dizziness. Mild muscular effort is OK.
        </AppText>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  progressTrack: {
    height: 4,
    backgroundColor: colors.bgElevated,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
  },
  name: {
    marginVertical: spacing.sm,
  },
  formToggle: {
    alignSelf: 'center',
    paddingVertical: spacing.sm,
  },
  formPlayer: {
    marginBottom: spacing.md,
  },
  repBlock: {
    marginVertical: spacing.lg,
    alignItems: 'center',
  },
  tip: {
    marginVertical: spacing.lg,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.accentMuted,
  },
  tipText: {
    marginTop: 4,
    lineHeight: 22,
  },
  actions: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  rowActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  safety: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
});
