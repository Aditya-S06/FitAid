import { EXERCISES, getExerciseById } from '@/data/exercises';
import type {
  Equipment,
  OnboardingProfile,
  PlannedExercise,
  WorkoutModeId,
  WorkoutPlan,
} from '@/types';

function hasEquipment(required: Equipment[], owned: Equipment[]): boolean {
  if (required.includes('none')) return true;
  return required.some((r) => r === 'none' || owned.includes(r) || r === 'wall' || r === 'chair');
}

function difficultyCap(experience: OnboardingProfile['experience']): number {
  if (experience === 'beginner') return 2;
  if (experience === 'intermediate') return 4;
  return 5;
}

/**
 * Personalized plan from curated library only — never invents exercises.
 * Mixes modes based on goals; doses volume from experience & session length.
 */
export function generatePlan(profile: OnboardingProfile): WorkoutPlan {
  const modes: WorkoutModeId[] =
    profile.goals.length > 0 ? profile.goals : ['desk-recovery'];
  const maxDiff = difficultyCap(profile.experience);
  const targetCount =
    profile.sessionMinutes <= 15 ? 4 : profile.sessionMinutes <= 30 ? 6 : 8;

  const pool = EXERCISES.filter((ex) => {
    const modeMatch = ex.modeIds.some((m) => modes.includes(m));
    const equipOk = hasEquipment(ex.equipment, profile.equipment);
    const diffOk = ex.difficulty <= maxDiff;
    return modeMatch && equipOk && diffOk;
  });

  const selected: typeof pool = [];
  const byMode = new Map<WorkoutModeId, typeof pool>();
  for (const m of modes) {
    byMode.set(
      m,
      pool.filter((e) => e.modeIds.includes(m)),
    );
  }

  let guard = 0;
  while (selected.length < targetCount && guard < 50) {
    guard++;
    for (const m of modes) {
      if (selected.length >= targetCount) break;
      const list = byMode.get(m) ?? [];
      const next = list.find((e) => !selected.some((s) => s.id === e.id));
      if (next) selected.push(next);
    }
    if (selected.length === 0) break;
    if (selected.length < targetCount) {
      for (const e of pool) {
        if (selected.length >= targetCount) break;
        if (!selected.some((s) => s.id === e.id)) selected.push(e);
      }
      break;
    }
  }

  // Alignment: required drills go first (eligible, no duplicates), then the rest
  if (modes.includes('alignment')) {
    const mustIds = ['side-lying-hip-abduction', 'short-foot', 'single-leg-balance'];
    const required: typeof pool = [];
    for (const id of mustIds) {
      const ex = getExerciseById(id);
      if (ex && ex.difficulty <= maxDiff && !required.some((r) => r.id === id)) {
        required.push(ex);
      }
    }
    const rest = selected.filter((s) => !required.some((r) => r.id === s.id));
    selected.length = 0;
    selected.push(...required, ...rest);
  }

  const volumeMult =
    profile.experience === 'beginner' ? 0.85 : profile.experience === 'advanced' ? 1.15 : 1;

  const exercises: PlannedExercise[] = selected.slice(0, targetCount).map((ex) => ({
    exerciseId: ex.id,
    sets: Math.max(1, Math.round(ex.defaultSets * volumeMult)),
    reps: ex.defaultReps,
    holdSec: ex.defaultHoldSec,
    restSec: ex.restSec,
  }));

  const estimatedMinutes = Math.max(
    10,
    Math.round(
      exercises.reduce((acc, e) => {
        const repTime = typeof e.reps === 'number' ? e.reps * 3 : 30;
        return acc + e.sets * (repTime + (e.holdSec ?? 0) + e.restSec);
      }, 0) / 60,
    ),
  );

  return {
    id: `plan-${Date.now()}`,
    name: modes.length > 1 ? 'Mixed Personal Plan' : `${modes[0]} plan`,
    modeIds: modes,
    exercises,
    estimatedMinutes,
    createdAt: new Date().toISOString(),
  };
}

export function planForMode(
  modeId: WorkoutModeId,
  profile?: Partial<OnboardingProfile>,
): WorkoutPlan {
  const full: OnboardingProfile = {
    completed: true,
    name: profile?.name ?? 'Athlete',
    goals: [modeId],
    painHistory: profile?.painHistory ?? [],
    redFlags: profile?.redFlags ?? [],
    hasRedFlags: profile?.hasRedFlags ?? false,
    redFlagClearance: profile?.redFlagClearance ?? 'not-applicable',
    equipment:
      profile?.equipment ?? ['none', 'dumbbells', 'resistance-band', 'yoga-mat', 'wall', 'chair'],
    alignmentIssues: profile?.alignmentIssues ?? [],
    experience: profile?.experience ?? 'beginner',
    daysPerWeek: profile?.daysPerWeek ?? 3,
    sessionMinutes: profile?.sessionMinutes ?? 25,
    medicalAcknowledged: true,
  };
  return generatePlan(full);
}
