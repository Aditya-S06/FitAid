import type { MuscleId } from '@/types';

export interface MuscleMeta {
  id: MuscleId;
  label: string;
  shortLabel: string;
  region: 'neck' | 'torso' | 'upper' | 'lower' | 'foot' | 'core';
  views: Array<'front' | 'back'>;
}

export const MUSCLES: Record<MuscleId, MuscleMeta> = {
  'deep-neck-flexors': {
    id: 'deep-neck-flexors',
    label: 'Deep neck flexors',
    shortLabel: 'Neck flexors',
    region: 'neck',
    views: ['front'],
  },
  'upper-traps': {
    id: 'upper-traps',
    label: 'Upper trapezius',
    shortLabel: 'Upper traps',
    region: 'torso',
    views: ['back', 'front'],
  },
  'levator-scapulae': {
    id: 'levator-scapulae',
    label: 'Levator scapulae',
    shortLabel: 'Levator',
    region: 'torso',
    views: ['back'],
  },
  pecs: {
    id: 'pecs',
    label: 'Pectoralis major / minor',
    shortLabel: 'Pecs',
    region: 'torso',
    views: ['front'],
  },
  'mid-lower-traps': {
    id: 'mid-lower-traps',
    label: 'Mid / lower trapezius',
    shortLabel: 'Mid-lower traps',
    region: 'torso',
    views: ['back'],
  },
  rhomboids: {
    id: 'rhomboids',
    label: 'Rhomboids',
    shortLabel: 'Rhomboids',
    region: 'torso',
    views: ['back'],
  },
  'serratus-anterior': {
    id: 'serratus-anterior',
    label: 'Serratus anterior',
    shortLabel: 'Serratus',
    region: 'torso',
    views: ['front'],
  },
  'rotator-cuff': {
    id: 'rotator-cuff',
    label: 'Rotator cuff',
    shortLabel: 'Rotator cuff',
    region: 'upper',
    views: ['front', 'back'],
  },
  'thoracic-extensors': {
    id: 'thoracic-extensors',
    label: 'Thoracic extensors',
    shortLabel: 'T-spine',
    region: 'torso',
    views: ['back'],
  },
  'hip-flexors': {
    id: 'hip-flexors',
    label: 'Hip flexors (iliopsoas)',
    shortLabel: 'Hip flexors',
    region: 'lower',
    views: ['front'],
  },
  'glute-max': {
    id: 'glute-max',
    label: 'Gluteus maximus',
    shortLabel: 'Glute max',
    region: 'lower',
    views: ['back'],
  },
  'glute-med': {
    id: 'glute-med',
    label: 'Gluteus medius',
    shortLabel: 'Glute med',
    region: 'lower',
    views: ['back', 'front'],
  },
  'hip-internal-rotators': {
    id: 'hip-internal-rotators',
    label: 'Hip internal rotators',
    shortLabel: 'Hip IR',
    region: 'lower',
    views: ['front'],
  },
  quads: {
    id: 'quads',
    label: 'Quadriceps',
    shortLabel: 'Quads',
    region: 'lower',
    views: ['front'],
  },
  hamstrings: {
    id: 'hamstrings',
    label: 'Hamstrings',
    shortLabel: 'Hams',
    region: 'lower',
    views: ['back'],
  },
  calves: {
    id: 'calves',
    label: 'Calves',
    shortLabel: 'Calves',
    region: 'lower',
    views: ['back'],
  },
  core: {
    id: 'core',
    label: 'Core / trunk',
    shortLabel: 'Core',
    region: 'core',
    views: ['front', 'back'],
  },
  'foot-intrinsics': {
    id: 'foot-intrinsics',
    label: 'Foot intrinsic muscles',
    shortLabel: 'Foot',
    region: 'foot',
    views: ['front'],
  },
  lats: {
    id: 'lats',
    label: 'Latissimus dorsi',
    shortLabel: 'Lats',
    region: 'torso',
    views: ['back'],
  },
  delts: {
    id: 'delts',
    label: 'Deltoids',
    shortLabel: 'Delts',
    region: 'upper',
    views: ['front', 'back'],
  },
  biceps: {
    id: 'biceps',
    label: 'Biceps',
    shortLabel: 'Biceps',
    region: 'upper',
    views: ['front'],
  },
  triceps: {
    id: 'triceps',
    label: 'Triceps',
    shortLabel: 'Triceps',
    region: 'upper',
    views: ['back'],
  },
  adductors: {
    id: 'adductors',
    label: 'Hip adductors',
    shortLabel: 'Adductors',
    region: 'lower',
    views: ['front'],
  },
};

export function getMuscleLabels(ids: MuscleId[]): string[] {
  return ids.map((id) => MUSCLES[id]?.shortLabel ?? id);
}
