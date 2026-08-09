/** FitAid domain types */

export type WorkoutModeId = 'desk-recovery' | 'muscle-building' | 'alignment';

export type MuscleId =
  | 'deep-neck-flexors'
  | 'upper-traps'
  | 'levator-scapulae'
  | 'pecs'
  | 'mid-lower-traps'
  | 'rhomboids'
  | 'serratus-anterior'
  | 'rotator-cuff'
  | 'thoracic-extensors'
  | 'hip-flexors'
  | 'glute-max'
  | 'glute-med'
  | 'hip-internal-rotators'
  | 'quads'
  | 'hamstrings'
  | 'calves'
  | 'core'
  | 'foot-intrinsics'
  | 'lats'
  | 'delts'
  | 'biceps'
  | 'triceps'
  | 'adductors';

export type Equipment =
  | 'none'
  | 'dumbbells'
  | 'resistance-band'
  | 'yoga-mat'
  | 'chair'
  | 'foam-roller'
  | 'wall';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type EvidenceLevel = 'systematic-review' | 'rct' | 'clinical-guideline' | 'narrative-review' | 'expert-consensus';

export interface EvidenceNote {
  summary: string;
  sources: string[];
  level: EvidenceLevel;
}

/** Schematic pose id for offline SVG form diagrams (Phase 0–1) */
export type FormPoseId =
  | 'seated-neutral'
  | 'seated-chin-tuck'
  | 'wall-slide-start'
  | 'wall-slide-top'
  | 'open-book-closed'
  | 'open-book-open'
  | 'band-pull-start'
  | 'band-pull-end'
  | 'prone-y-down'
  | 'prone-y-up'
  | 'doorway-pec'
  | 'half-kneel-start'
  | 'half-kneel-stretch'
  | 'er-start'
  | 'er-end'
  | 'plank'
  | 'pushup-low'
  | 'squat-stand'
  | 'squat-depth'
  | 'hinge-stand'
  | 'hinge-bottom'
  | 'row-hang'
  | 'row-pull'
  | 'press-start'
  | 'press-top'
  | 'split-stand'
  | 'split-low'
  | 'bridge-down'
  | 'bridge-up'
  | 'side-lie-leg-down'
  | 'side-lie-leg-up'
  | 'seated-hip-ir-start'
  | 'seated-hip-ir-end'
  | 'foot-flat'
  | 'foot-dome'
  | 'single-leg'
  | 'monster-stance'
  | 'monster-step'
  | 'toe-yoga-big'
  | 'toe-yoga-lesser'
  | 'wall-sit'
  | 'sl-rdl'
  | 'gait-stance'
  | 'gait-step';

export type AnimationView =
  | 'side'
  | 'front'
  | 'back'
  | '45-degree'
  | 'top-down'
  | 'close-up-foot';

export type AnimationProductionStatus =
  | 'storyboard'
  | 'stills-only'
  | 'loop-ready'
  | 'complete';

export interface ExercisePhase {
  id: string;
  title: string;
  instruction: string;
  durationHintSec?: number;
  /** SVG schematic pose until real stills/Lottie ship */
  pose: FormPoseId;
  /** Optional future: local image key */
  imageAsset?: string;
  muscleFocus?: MuscleId[];
  checklist?: string[];
}

export interface ExerciseMistakeVisual {
  title: string;
  description: string;
  pose?: FormPoseId;
  imageAsset?: string;
}

export interface ExerciseAnimation {
  primaryView: AnimationView;
  secondaryView?: AnimationView;
  tempo: string;
  introDurationSec: number;
  phases: ExercisePhase[];
  mistakes: ExerciseMistakeVisual[];
  loop?: {
    type: 'lottie' | 'video' | 'rive';
    assetKey: string;
    durationSec: number;
    reducedMotionFallback: 'first-phase' | 'phase-carousel';
  };
  captionScript?: string;
  productionStatus: AnimationProductionStatus;
  /** Show structural caveat under player (alignment) */
  showStructuralCaveat?: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  modeIds: WorkoutModeId[];
  summary: string;
  musclesPrimary: MuscleId[];
  musclesSecondary: MuscleId[];
  equipment: Equipment[];
  difficulty: Difficulty;
  defaultSets: number;
  defaultReps: number | string;
  defaultHoldSec?: number;
  restSec: number;
  formCues: string[];
  commonMistakes: string[];
  progressions: string[];
  regressions: string[];
  evidence: EvidenceNote;
  /** Safety flags shown on detail / session */
  safetyNotes?: string[];
  /** Alignment-mode structural caveat */
  structuralCaveat?: string;
  /** @deprecated use animation — kept for labels */
  animationLabel: string;
  bodyView: 'front' | 'back' | 'both';
  /** Phase-based form instruction (required for teachable UX) */
  animation: ExerciseAnimation;
}

export interface WorkoutMode {
  id: WorkoutModeId;
  title: string;
  shortTitle: string;
  description: string;
  focusAreas: string[];
  icon: string;
  color: string;
  disclaimer?: string;
}

export interface RedFlagAnswer {
  questionId: string;
  answer: boolean;
}

/** Red-flag training gate after onboarding */
export type RedFlagClearance = 'not-applicable' | 'blocked' | 'cleared';

export interface OnboardingProfile {
  completed: boolean;
  name: string;
  goals: WorkoutModeId[];
  painHistory: string[];
  redFlags: RedFlagAnswer[];
  hasRedFlags: boolean;
  /**
   * blocked: red flags reported — no plan/session until clinician clearance recorded.
   * cleared: user recorded clinical follow-up; training allowed.
   * not-applicable: no red flags at onboarding.
   */
  redFlagClearance: RedFlagClearance;
  equipment: Equipment[];
  alignmentIssues: AlignmentIssue[];
  experience: 'beginner' | 'intermediate' | 'advanced';
  daysPerWeek: number;
  sessionMinutes: number;
  medicalAcknowledged: boolean;
}

export type AlignmentIssue =
  | 'out-toeing'
  | 'knee-valgus'
  | 'hip-flaring'
  | 'unknown'
  | 'none';

export interface PlannedExercise {
  exerciseId: string;
  sets: number;
  reps: number | string;
  holdSec?: number;
  restSec: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  modeIds: WorkoutModeId[];
  exercises: PlannedExercise[];
  estimatedMinutes: number;
  createdAt: string;
}

export interface SetLog {
  setIndex: number;
  completed: boolean;
  repsCompleted?: number;
  durationSec?: number;
  completedAt?: string;
}

export interface ExerciseSessionLog {
  exerciseId: string;
  sets: SetLog[];
  skipped: boolean;
}

export interface WorkoutSession {
  id: string;
  planId?: string;
  modeId: WorkoutModeId | 'mixed';
  startedAt: string;
  endedAt?: string;
  exercises: ExerciseSessionLog[];
  currentExerciseIndex: number;
  currentSetIndex: number;
  status: 'active' | 'resting' | 'completed' | 'abandoned';
  restEndsAt?: string;
}

export interface ProgressStats {
  streak: number;
  lastWorkoutDate?: string;
  totalWorkouts: number;
  totalSets: number;
  workoutsByMode: Record<string, number>;
  history: WorkoutHistoryEntry[];
}

export interface WorkoutHistoryEntry {
  sessionId: string;
  date: string;
  modeId: string;
  durationSec: number;
  exercisesCompleted: number;
  setsCompleted: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: string;
}
