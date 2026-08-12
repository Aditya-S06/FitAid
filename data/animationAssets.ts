import type { ImageSourcePropType } from 'react-native';

// Relative import (not @/assets/*) so Metro never treats this as an asset path.
import {
  ANIMATION_STILLS,
  type StillPhaseId,
} from '../components/animation/formStills';

export type { StillPhaseId };

/** Map free-form phase ids onto still slots (setup | peak | return). */
export function resolveStillPhaseId(phaseId: string): StillPhaseId | null {
  const id = phaseId.toLowerCase();

  if (id === 'setup' || id === 'start' || id === 'half-kneeling') return 'setup';

  if (
    id === 'peak' ||
    id === 'top' ||
    id === 'lift' ||
    id === 'pull' ||
    id === 'open' ||
    id === 'action' ||
    id === 'stretch' ||
    id === 'tuck' ||
    id === 'shift' ||
    id === 'rotate' ||
    id === 'set' ||
    id === 'chin-glide' ||
    id.includes('peak') ||
    id.includes('glide')
  ) {
    return 'peak';
  }

  if (
    id === 'return' ||
    id === 'release' ||
    id === 'close' ||
    id === 'lower' ||
    id === 'slide-down'
  ) {
    return 'return';
  }

  return null;
}

export function getPhaseStill(
  exerciseId: string,
  phaseId: string,
): ImageSourcePropType | undefined {
  const byExercise = ANIMATION_STILLS[exerciseId];
  if (!byExercise) return undefined;

  if (phaseId === 'setup' || phaseId === 'peak' || phaseId === 'return') {
    return byExercise[phaseId];
  }

  const slot = resolveStillPhaseId(phaseId);
  if (!slot) return undefined;
  return byExercise[slot];
}

export function hasAnyStills(exerciseId: string): boolean {
  return Boolean(ANIMATION_STILLS[exerciseId]);
}

export function listExercisesWithStills(): string[] {
  return Object.keys(ANIMATION_STILLS);
}
