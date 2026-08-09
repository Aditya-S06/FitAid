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
  /** wall-clock rest remaining */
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
      // move to next incomplete exercise
      const nextIdx = exercises.findIndex(
        (e, idx) => idx > ei && !e.skipped && e.sets.some((s) => !s.completed),
      );
      if (nextIdx === -1) {
        // check if all done
        const allDone = exercises.every(
          (e) => e.skipped || e.sets.every((s) => s.completed),
        );
        if (allDone) {
          status = 'completed';
          currentSetIndex = Math.max(0, totalSets - 1);
        } else {
          currentExerciseIndex = ei;
          currentSetIndex = totalSets - 1;
          status = 'active';
        }
      } else {
        currentExerciseIndex = nextIdx;
        currentSetIndex = exercises[nextIdx].sets.findIndex((s) => !s.completed);
        if (currentSetIndex < 0) currentSetIndex = 0;
      }
    }

    const restSec =
      status === 'completed'
        ? 0
        : planned[ei]?.restSec ?? getExerciseById(log.exerciseId)?.restSec ?? 45;

    set({
      session: {
        ...session,
        exercises,
        currentExerciseIndex,
        currentSetIndex: status === 'completed' ? si : currentSetIndex,
        status: status === 'completed' ? 'completed' : 'resting',
        endedAt: status === 'completed' ? new Date().toISOString() : undefined,
        restEndsAt:
          status === 'completed'
            ? undefined
            : new Date(Date.now() + restSec * 1000).toISOString(),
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
    const nextIdx = exercises.findIndex(
      (e, idx) => idx > session.currentExerciseIndex && !e.skipped,
    );
    if (nextIdx === -1) {
      set({
        session: {
          ...session,
          exercises,
          status: 'completed',
          endedAt: new Date().toISOString(),
        },
        restRemainingSec: 0,
      });
      return;
    }
    set({
      session: {
        ...session,
        exercises,
        currentExerciseIndex: nextIdx,
        currentSetIndex: 0,
        status: 'active',
      },
      exerciseTimerSec: 0,
    });
  },

  nextExercise: () => {
    const { session } = get();
    if (!session) return;
    const next = Math.min(session.currentExerciseIndex + 1, session.exercises.length - 1);
    set({
      session: {
        ...session,
        currentExerciseIndex: next,
        currentSetIndex: 0,
        status: 'active',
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
    set({
      session: {
        ...session,
        currentExerciseIndex: prev,
        currentSetIndex: 0,
        status: 'active',
      },
      restRemainingSec: 0,
      exerciseTimerSec: 0,
    });
  },

  startRest: (sec = 60) => set({ restRemainingSec: sec, session: get().session ? { ...get().session!, status: 'resting' } : null }),
  tickRest: () => {
    const r = get().restRemainingSec;
    if (r <= 1) {
      set({
        restRemainingSec: 0,
        session: get().session
          ? { ...get().session!, status: 'active', restEndsAt: undefined }
          : null,
      });
    } else {
      set({ restRemainingSec: r - 1 });
    }
  },
  clearRest: () =>
    set({
      restRemainingSec: 0,
      session: get().session ? { ...get().session!, status: 'active' } : null,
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
    };
    set({ session: finished, restRemainingSec: 0, timerRunning: false });
    return finished;
  },

  abandonSession: () => set({ session: null, planned: [], restRemainingSec: 0, exerciseTimerSec: 0, timerRunning: false }),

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
