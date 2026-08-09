import { create } from 'zustand';

import { getExerciseById } from '@/data/exercises';
import type {
  ExerciseSessionLog,
  PlannedExercise,
  SetLog,
  WorkoutModeId,
  WorkoutSession,
} from '@/types';

interface WorkoutState {
  session: WorkoutSession | null;
  planned: PlannedExercise[];
  /** wall-clock rest remaining (derived from restEndsAt on tick) */
  restRemainingSec: number;
  exerciseTimerSec: number;
  timerRunning: boolean;
  startSession: (args: {
    modeId: WorkoutModeId | 'mixed';
    planned: PlannedExercise[];
    planId?: string;
  }) => void;
  completeSet: (repsCompleted?: number) => void;
  skipExercise: () => void;
  nextExercise: () => void;
  prevExercise: () => void;
  startRest: (sec?: number) => void;
  tickRest: () => void;
  clearRest: () => void;
  tickTimer: () => void;
  toggleTimer: () => void;
  resetTimer: () => void;
  finishSession: () => WorkoutSession | null;
  abandonSession: () => void;
  getCurrentPlanned: () => PlannedExercise | undefined;
  getCurrentExerciseId: () => string | undefined;
}

function buildLogs(planned: PlannedExercise[]): ExerciseSessionLog[] {
  return planned.map((p) => ({
    exerciseId: p.exerciseId,
    skipped: false,
    sets: Array.from({ length: p.sets }, (_, i) => ({
      setIndex: i,
      completed: false,
    })),
  }));
}

function firstIncompleteSetIndex(exercise: ExerciseSessionLog): number {
  const i = exercise.sets.findIndex((s) => !s.completed);
  return i >= 0 ? i : 0;
}

/**
 * Search after `fromIndex`, wrap to the beginning, pick first non-skipped
 * exercise that still has incomplete sets. Does not re-select `fromIndex`
 * unless the walk wraps and it still has pending work (only possible if
 * called without finishing that exercise).
 */
function findNextPendingExercise(
  exercises: ExerciseSessionLog[],
  fromIndex: number,
): { exerciseIndex: number; setIndex: number } | null {
  const n = exercises.length;
  if (n === 0) return null;

  for (let step = 1; step <= n; step++) {
    const idx = (fromIndex + step) % n;
    const e = exercises[idx];
    if (e.skipped) continue;
    const setIndex = e.sets.findIndex((s) => !s.completed);
    if (setIndex >= 0) {
      return { exerciseIndex: idx, setIndex };
    }
  }
  return null;
}

function restRemainingFromEndsAt(restEndsAt?: string): number {
  if (!restEndsAt) return 0;
  return Math.max(0, Math.ceil((new Date(restEndsAt).getTime() - Date.now()) / 1000));
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  session: null,
  planned: [],
  restRemainingSec: 0,
  exerciseTimerSec: 0,
  timerRunning: false,

  startSession: ({ modeId, planned, planId }) => {
    const session: WorkoutSession = {
      id: `session-${Date.now()}`,
      planId,
      modeId,
      startedAt: new Date().toISOString(),
      exercises: buildLogs(planned),
      currentExerciseIndex: 0,
      currentSetIndex: 0,
      status: 'active',
    };
    set({
      session,
      planned,
      restRemainingSec: 0,
      exerciseTimerSec: 0,
      timerRunning: false,
    });
  },

  completeSet: (repsCompleted) => {
    const { session, planned } = get();
    if (!session || session.status === 'completed') return;

    const exercises = session.exercises.map((e) => ({
      ...e,
      sets: e.sets.map((s) => ({ ...s })),
    }));
    const ei = session.currentExerciseIndex;
    const si = session.currentSetIndex;
    const log = exercises[ei];
    if (!log || log.skipped) return;

    const setLog: SetLog = {
      setIndex: si,
      completed: true,
      repsCompleted,
      durationSec: get().exerciseTimerSec || undefined,
      completedAt: new Date().toISOString(),
    };
    log.sets[si] = setLog;

    const totalSets = log.sets.length;
    let currentExerciseIndex = ei;
    let currentSetIndex = si + 1;
    let status: WorkoutSession['status'] = 'resting';

    if (currentSetIndex >= totalSets) {
      const next = findNextPendingExercise(exercises, ei);
      if (!next) {
        status = 'completed';
        currentSetIndex = Math.max(0, totalSets - 1);
      } else {
        currentExerciseIndex = next.exerciseIndex;
        currentSetIndex = next.setIndex;
      }
    }

    const restSec =
      status === 'completed'
        ? 0
        : planned[ei]?.restSec ?? getExerciseById(log.exerciseId)?.restSec ?? 45;

    const restEndsAt =
      status === 'completed' ? undefined : new Date(Date.now() + restSec * 1000).toISOString();

    set({
      session: {
        ...session,
        exercises,
        currentExerciseIndex,
        currentSetIndex: status === 'completed' ? si : currentSetIndex,
        status: status === 'completed' ? 'completed' : 'resting',
        endedAt: status === 'completed' ? new Date().toISOString() : undefined,
        restEndsAt,
      },
      restRemainingSec: status === 'completed' ? 0 : restSec,
      exerciseTimerSec: 0,
      timerRunning: false,
    });
  },

  skipExercise: () => {
    const { session } = get();
    if (!session) return;
    const exercises = session.exercises.map((e, i) =>
      i === session.currentExerciseIndex ? { ...e, skipped: true } : e,
    );
    const next = findNextPendingExercise(exercises, session.currentExerciseIndex);
    if (!next) {
      set({
        session: {
          ...session,
          exercises,
          status: 'completed',
          endedAt: new Date().toISOString(),
          restEndsAt: undefined,
        },
        restRemainingSec: 0,
      });
      return;
    }
    set({
      session: {
        ...session,
        exercises,
        currentExerciseIndex: next.exerciseIndex,
        currentSetIndex: next.setIndex,
        status: 'active',
        restEndsAt: undefined,
      },
      restRemainingSec: 0,
      exerciseTimerSec: 0,
    });
  },

  nextExercise: () => {
    const { session } = get();
    if (!session) return;
    const next = Math.min(session.currentExerciseIndex + 1, session.exercises.length - 1);
    const target = session.exercises[next];
    set({
      session: {
        ...session,
        currentExerciseIndex: next,
        currentSetIndex: target ? firstIncompleteSetIndex(target) : 0,
        status: 'active',
        restEndsAt: undefined,
      },
      restRemainingSec: 0,
      exerciseTimerSec: 0,
      timerRunning: false,
    });
  },

  prevExercise: () => {
    const { session } = get();
    if (!session) return;
    const prev = Math.max(session.currentExerciseIndex - 1, 0);
    const target = session.exercises[prev];
    set({
      session: {
        ...session,
        currentExerciseIndex: prev,
        currentSetIndex: target ? firstIncompleteSetIndex(target) : 0,
        status: 'active',
        restEndsAt: undefined,
      },
      restRemainingSec: 0,
      exerciseTimerSec: 0,
    });
  },

  startRest: (sec = 60) => {
    const restEndsAt = new Date(Date.now() + sec * 1000).toISOString();
    const session = get().session;
    set({
      restRemainingSec: sec,
      session: session ? { ...session, status: 'resting', restEndsAt } : null,
    });
  },

  tickRest: () => {
    const session = get().session;
    if (!session) return;

    const remaining = restRemainingFromEndsAt(session.restEndsAt);
    if (remaining <= 0) {
      set({
        restRemainingSec: 0,
        session: { ...session, status: 'active', restEndsAt: undefined },
      });
    } else {
      set({ restRemainingSec: remaining });
    }
  },

  clearRest: () =>
    set({
      restRemainingSec: 0,
      session: get().session
        ? { ...get().session!, status: 'active', restEndsAt: undefined }
        : null,
    }),

  tickTimer: () => {
    if (get().timerRunning) set({ exerciseTimerSec: get().exerciseTimerSec + 1 });
  },
  toggleTimer: () => set({ timerRunning: !get().timerRunning }),
  resetTimer: () => set({ exerciseTimerSec: 0, timerRunning: false }),

  finishSession: () => {
    const { session } = get();
    if (!session) return null;
    const finished: WorkoutSession = {
      ...session,
      status: 'completed',
      endedAt: new Date().toISOString(),
      restEndsAt: undefined,
    };
    set({ session: finished, restRemainingSec: 0, timerRunning: false });
    return finished;
  },

  abandonSession: () =>
    set({
      session: null,
      planned: [],
      restRemainingSec: 0,
      exerciseTimerSec: 0,
      timerRunning: false,
    }),

  getCurrentPlanned: () => {
    const { session, planned } = get();
    if (!session) return undefined;
    return planned[session.currentExerciseIndex];
  },

  getCurrentExerciseId: () => {
    const { session } = get();
    if (!session) return undefined;
    return session.exercises[session.currentExerciseIndex]?.exerciseId;
  },
}));
