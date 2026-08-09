import { Alert } from 'react-native';

import type { OnboardingProfile } from '@/types';
import { useOnboardingStore } from '@/stores/onboardingStore';

export const RED_FLAG_CLINICIAN_MESSAGE =
  'You reported one or more medical red flags. FitAid will not create a workout plan or start a training session until a licensed clinician (PT, MD, or DO) has evaluated you and you record that clearance in the app. Seek professional care before exercising.';

/** True when onboarding marked the profile blocked due to red flags. */
export function isTrainingBlocked(profile?: OnboardingProfile): boolean {
  const p = profile ?? useOnboardingStore.getState().profile;
  return p.redFlagClearance === 'blocked';
}

/**
 * Shared workout-start safety guard.
 * Returns false (and shows clinician guidance) when training is blocked.
 * Does not create a plan or navigate.
 */
export function assertCanStartWorkout(profile?: OnboardingProfile): boolean {
  if (!isTrainingBlocked(profile)) return true;
  Alert.alert('Clinical clearance required', RED_FLAG_CLINICIAN_MESSAGE);
  return false;
}
