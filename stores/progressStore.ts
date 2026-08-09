import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ProgressStats, WorkoutHistoryEntry, WorkoutPlan } from '@/types';

function computeStreak(history: WorkoutHistoryEntry[], lastDate?: string): number {
  if (!history.length && !lastDate) return 0;
  const days = new Set(history.map((h) => h.date.slice(0, 10)));
  if (lastDate) days.add(lastDate.slice(0, 10));
  const sorted = [...days].sort().reverse();
  if (!sorted.length) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const mostRecent = new Date(sorted[0]);
  mostRecent.setHours(0, 0, 0, 0);
  const diffDays = Math.round((today.getTime() - mostRecent.getTime()) / 86400000);
  if (diffDays > 1) return 0;

  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = new Date(sorted[i]);
    const b = new Date(sorted[i + 1]);
    a.setHours(0, 0, 0, 0);
    b.setHours(0, 0, 0, 0);
    const gap = Math.round((a.getTime() - b.getTime()) / 86400000);
    if (gap === 1) streak++;
    else break;
  }
  return streak;
}

interface ProgressState {
  stats: ProgressStats;
  activePlan: WorkoutPlan | null;
  setPlan: (plan: WorkoutPlan) => void;
  recordWorkout: (entry: WorkoutHistoryEntry) => void;
  clearHistory: () => void;
}

const emptyStats: ProgressStats = {
  streak: 0,
  totalWorkouts: 0,
  totalSets: 0,
  workoutsByMode: {},
  history: [],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      stats: emptyStats,
      activePlan: null,
      setPlan: (plan) => set({ activePlan: plan }),
      recordWorkout: (entry) => {
        const prev = get().stats;
        if (prev.history.some((h) => h.sessionId === entry.sessionId)) {
          return;
        }
        const history = [entry, ...prev.history].slice(0, 100);
        const workoutsByMode = { ...prev.workoutsByMode };
        workoutsByMode[entry.modeId] = (workoutsByMode[entry.modeId] ?? 0) + 1;
        const stats: ProgressStats = {
          history,
          totalWorkouts: prev.totalWorkouts + 1,
          totalSets: prev.totalSets + entry.setsCompleted,
          lastWorkoutDate: entry.date,
          workoutsByMode,
          streak: computeStreak(history, entry.date),
        };
        set({ stats });
      },
      clearHistory: () => set({ stats: emptyStats }),
    }),
    {
      name: 'fitaid-progress',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
