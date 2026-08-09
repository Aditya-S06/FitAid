import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AlignmentIssue, Equipment, OnboardingProfile, WorkoutModeId } from '@/types';

const defaultProfile: OnboardingProfile = {
  completed: false,
  name: '',
  goals: [],
  painHistory: [],
  redFlags: [],
  hasRedFlags: false,
  redFlagClearance: 'not-applicable',
  equipment: ['none'],
  alignmentIssues: [],
  experience: 'beginner',
  daysPerWeek: 3,
  sessionMinutes: 25,
  medicalAcknowledged: false,
};

interface OnboardingState {
  profile: OnboardingProfile;
  step: number;
  setName: (name: string) => void;
  toggleGoal: (goal: WorkoutModeId) => void;
  setPainHistory: (items: string[]) => void;
  setRedFlag: (questionId: string, answer: boolean) => void;
  toggleEquipment: (item: Equipment) => void;
  toggleAlignment: (item: AlignmentIssue) => void;
  setExperience: (e: OnboardingProfile['experience']) => void;
  setDaysPerWeek: (n: number) => void;
  setSessionMinutes: (n: number) => void;
  setMedicalAcknowledged: (v: boolean) => void;
  setStep: (n: number) => void;
  /** Completes onboarding; blocks training if red flags were reported */
  complete: () => void;
  /** Record clinical follow-up so training may proceed after a red-flag block */
  clearRedFlagBlock: () => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      step: 0,
      setName: (name) => set({ profile: { ...get().profile, name } }),
      toggleGoal: (goal) => {
        const goals = get().profile.goals.includes(goal)
          ? get().profile.goals.filter((g) => g !== goal)
          : [...get().profile.goals, goal];
        set({ profile: { ...get().profile, goals } });
      },
      setPainHistory: (painHistory) => set({ profile: { ...get().profile, painHistory } }),
      setRedFlag: (questionId, answer) => {
        const rest = get().profile.redFlags.filter((r) => r.questionId !== questionId);
        const redFlags = [...rest, { questionId, answer }];
        const hasRedFlags = redFlags.some((r) => r.answer);
        set({ profile: { ...get().profile, redFlags, hasRedFlags } });
      },
      toggleEquipment: (item) => {
        const eq = get().profile.equipment;
        const equipment = eq.includes(item) ? eq.filter((e) => e !== item) : [...eq, item];
        set({ profile: { ...get().profile, equipment } });
      },
      toggleAlignment: (item) => {
        const cur = get().profile.alignmentIssues;
        let alignmentIssues: AlignmentIssue[];
        if (item === 'none') {
          alignmentIssues = ['none'];
        } else {
          alignmentIssues = cur.includes(item)
            ? cur.filter((a) => a !== item)
            : [...cur.filter((a) => a !== 'none'), item];
        }
        set({ profile: { ...get().profile, alignmentIssues } });
      },
      setExperience: (experience) => set({ profile: { ...get().profile, experience } }),
      setDaysPerWeek: (daysPerWeek) => set({ profile: { ...get().profile, daysPerWeek } }),
      setSessionMinutes: (sessionMinutes) => set({ profile: { ...get().profile, sessionMinutes } }),
      setMedicalAcknowledged: (medicalAcknowledged) =>
        set({ profile: { ...get().profile, medicalAcknowledged } }),
      setStep: (step) => set({ step }),
      complete: () => {
        const profile = get().profile;
        const redFlagClearance = profile.hasRedFlags ? 'blocked' : 'not-applicable';
        set({
          profile: { ...profile, completed: true, redFlagClearance },
          step: 0,
        });
      },
      clearRedFlagBlock: () =>
        set({
          profile: { ...get().profile, redFlagClearance: 'cleared' },
        }),
      reset: () => set({ profile: defaultProfile, step: 0 }),
    }),
    {
      name: 'fitaid-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
      merge: (persisted, current) => {
        const p = (persisted as Partial<OnboardingState> | undefined) ?? {};
        const profile = {
          ...current.profile,
          ...(p.profile ?? {}),
        } as OnboardingProfile;
        // Migrate older persisted profiles missing redFlagClearance
        if (profile.redFlagClearance == null) {
          profile.redFlagClearance = profile.hasRedFlags ? 'blocked' : 'not-applicable';
        }
        return {
          ...current,
          ...p,
          profile,
        };
      },
    },
  ),
);
