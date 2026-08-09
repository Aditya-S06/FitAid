import { colors } from '@/constants/theme';
import type { WorkoutMode } from '@/types';

export const WORKOUT_MODES: WorkoutMode[] = [
  {
    id: 'desk-recovery',
    title: 'Desk Recovery',
    shortTitle: 'Desk',
    description:
      'Posture & mobility for computer workers. Targets neck, shoulders, upper back, and hip flexors (upper crossed syndrome focus). Combines mobility with activation—not stretch-only.',
    focusAreas: [
      'Deep neck flexors',
      'Scapular stabilizers',
      'Thoracic mobility',
      'Hip flexor length + glute activation',
    ],
    icon: 'desktop-outline',
    color: colors.accent,
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    shortTitle: 'Build',
    description:
      'Progressive bodyweight and dumbbell training for general strength and hypertrophy, grounded in ACSM progressive overload principles.',
    focusAreas: [
      'Compound patterns',
      'Progressive overload',
      'Full-body balance',
      'Recoverable volume',
    ],
    icon: 'barbell-outline',
    color: colors.accent,
  },
  {
    id: 'alignment',
    title: 'Lower-Limb Alignment',
    shortTitle: 'Align',
    description:
      'Corrective work for out-toeing, knee valgus tendency, and hip external-rotation bias via hip IR, glute medius, foot intrinsics, single-leg control, and gait cues.',
    focusAreas: [
      'Hip internal rotation control',
      'Gluteus medius',
      'Foot intrinsics',
      'Single-leg stability',
      'Gait awareness',
    ],
    icon: 'walk-outline',
    color: colors.accent,
    disclaimer:
      'Exercise can improve neuromuscular control, strength, and function. True bony torsion (tibial torsion / femoral anteversion) cannot be fully corrected by exercise alone. See a qualified clinician for assessment if alignment concerns persist or pain is present.',
  },
];

export function getMode(id: string): WorkoutMode | undefined {
  return WORKOUT_MODES.find((m) => m.id === id);
}
