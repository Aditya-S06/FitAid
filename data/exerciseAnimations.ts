import type { Exercise, ExerciseAnimation, FormPoseId } from '@/types';

/**
 * Phase-based form instruction for every library exercise.
 * Pose ids drive offline SVG diagrams until stills/Lottie ship.
 */
export const EXERCISE_ANIMATIONS: Record<string, ExerciseAnimation> = {
  'chin-tuck': {
    primaryView: 'side',
    tempo: 'Hold 5s · 10 reps',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Sit or stand tall. Soften the jaw. Imagine a string lifting the crown of your head.',
        pose: 'seated-neutral',
        durationHintSec: 3,
        checklist: ['Spine long', 'Shoulders relaxed', 'Eyes on the horizon'],
      },
      {
        id: 'start',
        title: 'Start',
        instruction: 'Keep eyes level. Do not look down. Prepare to glide the head backward.',
        pose: 'seated-neutral',
        checklist: ['No nodding', 'Neck long'],
      },
      {
        id: 'peak',
        title: 'Chin glide (peak)',
        instruction:
          'Gently draw the chin straight back (a soft double-chin). Feel light work deep in the front of the neck—not a hard squeeze.',
        pose: 'seated-chin-tuck',
        durationHintSec: 5,
        checklist: ['Chin back, not down', 'Eyes level', 'Light deep-neck effort'],
      },
      {
        id: 'return',
        title: 'Return',
        instruction: 'Ease forward to neutral without poking the chin forward aggressively.',
        pose: 'seated-neutral',
      },
    ],
    mistakes: [
      {
        title: 'Nodding down',
        description: 'Looking at the floor flexes the neck the wrong way. Glide back with eyes level.',
        pose: 'seated-neutral',
      },
      {
        title: 'Shrugging traps',
        description: 'Keep shoulders heavy. Upper traps should stay quiet.',
      },
    ],
    captionScript:
      'Lengthen tall, glide chin straight back, hold five seconds, return to neutral.',
  },

  'scapular-wall-slide': {
    primaryView: 'front',
    tempo: '3 up · 3 down',
    introDurationSec: 45,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Stand with back to wall. Head, upper back, and tailbone toward the wall as able. Ribs gently down.',
        pose: 'wall-slide-start',
        checklist: ['Feet a step from wall', 'Soft knees', 'No forced lumbar arch'],
      },
      {
        id: 'start',
        title: 'Arms ready',
        instruction: 'Elbows and wrists contact the wall in a goal-post shape if mobility allows.',
        pose: 'wall-slide-start',
      },
      {
        id: 'top',
        title: 'Slide up',
        instruction:
          'Slide arms upward while keeping as much wall contact as you can without pain. Stop before you arch the low back.',
        pose: 'wall-slide-top',
        durationHintSec: 3,
        checklist: ['Ribs down', 'Scapulae upward rotate', 'Breathe'],
      },
      {
        id: 'return',
        title: 'Slide down',
        instruction: 'Slowly return to the start position with control.',
        pose: 'wall-slide-start',
        durationHintSec: 3,
      },
    ],
    mistakes: [
      { title: 'Arching low back', description: 'Reduce range; keep ribs stacked over pelvis.' },
      { title: 'Only shrugging', description: 'Think “reach long,” not “ears to shoulders.”' },
    ],
  },

  'thoracic-extension-open-book': {
    primaryView: '45-degree',
    tempo: 'Slow open 3s',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'Lie on your side, hips and knees bent ~90°, head supported. Knees stacked.',
        pose: 'open-book-closed',
        checklist: ['Pelvis stable', 'Knees together'],
      },
      {
        id: 'open',
        title: 'Open the book',
        instruction:
          'Rotate the top arm and chest open toward the ceiling/floor behind you. Follow the hand with your eyes.',
        pose: 'open-book-open',
        durationHintSec: 3,
        checklist: ['Breathe into rotation', 'Pelvis stays put'],
      },
      {
        id: 'return',
        title: 'Close',
        instruction: 'Return the arm with control to the start.',
        pose: 'open-book-closed',
      },
    ],
    mistakes: [
      { title: 'Knees rolling open', description: 'Hug a pillow between knees if needed to stabilize.' },
      { title: 'Forcing the shoulder', description: 'Stay in a mild stretch—never sharp pain.' },
    ],
  },

  'band-pull-apart': {
    primaryView: 'front',
    tempo: '2-1-2',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'Hold a light band at chest height, elbows soft, neck long, ribs down.',
        pose: 'band-pull-start',
      },
      {
        id: 'pull',
        title: 'Pull apart',
        instruction: 'Pull the band apart by squeezing the shoulder blades gently together.',
        pose: 'band-pull-end',
        durationHintSec: 1,
        checklist: ['Scapular squeeze', 'No shrug'],
      },
      {
        id: 'return',
        title: 'Return',
        instruction: 'Control the band back—do not let it snap.',
        pose: 'band-pull-start',
        durationHintSec: 2,
      },
    ],
    mistakes: [
      { title: 'Shrugging to ears', description: 'Depress shoulders lightly as you pull.' },
      { title: 'Using momentum', description: 'Slow tempo wins; reduce band tension if needed.' },
    ],
  },

  'prone-y-raise': {
    primaryView: 'back',
    tempo: '2-1-2',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'Lie face down. Arms in a Y (~130°). Thumbs up. Forehead on a towel if needed.',
        pose: 'prone-y-down',
      },
      {
        id: 'lift',
        title: 'Lift Y',
        instruction: 'Lift arms by using mid/lower traps—think “pockets down, arms long,” not shrug.',
        pose: 'prone-y-up',
        durationHintSec: 1,
        checklist: ['Thumbs up', 'Neck neutral'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower slowly without collapsing into the upper traps.',
        pose: 'prone-y-down',
        durationHintSec: 2,
      },
    ],
    mistakes: [
      { title: 'Upper-trap shrug', description: 'Smaller range with clean scapular motion is better.' },
      { title: 'Lifting the chest high', description: 'Keep ribs on the floor; only arms move.' },
    ],
  },

  'doorway-pec-stretch': {
    primaryView: '45-degree',
    tempo: 'Hold 30s',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'Forearm on doorframe, elbow about 90°. Soft front knee step.',
        pose: 'doorway-pec',
      },
      {
        id: 'stretch',
        title: 'Lean & breathe',
        instruction: 'Step through until a mild chest stretch. Breathe. No bounce.',
        pose: 'doorway-pec',
        durationHintSec: 30,
        checklist: ['Mild stretch only', 'Ribs quiet'],
      },
      {
        id: 'set',
        title: 'Scapular set',
        instruction: 'After the stretch, gently set the shoulder blade down and back.',
        pose: 'doorway-pec',
      },
    ],
    mistakes: [
      { title: 'Painful overstretch', description: 'Back off immediately if shoulder pinches.' },
      { title: 'Flaring ribs', description: 'Keep a gentle core brace so the low back does not dump.' },
    ],
  },

  'hip-flexor-lunge-stretch': {
    primaryView: 'side',
    tempo: 'Hold 30s',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Half-kneeling',
        instruction: 'Rear knee down, front foot planted. Tall torso.',
        pose: 'half-kneel-start',
      },
      {
        id: 'tuck',
        title: 'Pelvic tuck',
        instruction: 'Gently tuck the pelvis (posterior tilt) and squeeze the rear glute.',
        pose: 'half-kneel-stretch',
        checklist: ['Glute on', 'No lumbar arch'],
      },
      {
        id: 'shift',
        title: 'Shift & hold',
        instruction: 'Small forward shift until you feel the front of the rear hip. Hold and breathe.',
        pose: 'half-kneel-stretch',
        durationHintSec: 30,
      },
    ],
    mistakes: [
      { title: 'Arching low back', description: 'Retuck pelvis; reduce forward shift.' },
      { title: 'No glute set', description: 'Activation + stretch together is the point—squeeze rear glute.' },
    ],
  },

  'band-external-rotation': {
    primaryView: 'front',
    tempo: '2-0-2',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'Elbow bent 90° and pinned lightly to your side. Light band or no load.',
        pose: 'er-start',
      },
      {
        id: 'rotate',
        title: 'Rotate out',
        instruction: 'Rotate the forearm outward without letting the elbow leave the side.',
        pose: 'er-end',
        checklist: ['Elbow fixed', 'Scapula set'],
      },
      {
        id: 'return',
        title: 'Return',
        instruction: 'Slowly return inward under control.',
        pose: 'er-start',
      },
    ],
    mistakes: [
      { title: 'Elbow drifting', description: 'Place a towel between elbow and ribs as a cue.' },
      { title: 'Trunk twisting', description: 'Only the shoulder rotates—keep ribs quiet.' },
    ],
  },

  'push-up': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'High plank',
        instruction: 'Hands under shoulders, body rigid from head to heels. Brace lightly.',
        pose: 'plank',
        checklist: ['Glutes on', 'No hip sag'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower the chest with elbows about 45° from the body.',
        pose: 'pushup-low',
        durationHintSec: 2,
      },
      {
        id: 'press',
        title: 'Press',
        instruction: 'Push the floor away to full lockout without shrugging.',
        pose: 'plank',
        durationHintSec: 2,
      },
    ],
    mistakes: [
      { title: 'Hip sag', description: 'Regress to incline or knees; keep a straight line.' },
      { title: 'Elbows at 90° flare', description: 'Keep ~45° to protect the shoulders.' },
    ],
  },

  'goblet-squat': {
    primaryView: 'front',
    tempo: '2-1-2',
    introDurationSec: 45,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Stand',
        instruction: 'Feet about shoulder-width. Hold DB at chest if using load. Brace trunk.',
        pose: 'squat-stand',
      },
      {
        id: 'down',
        title: 'Sit down',
        instruction: 'Sit hips down/back. Knees track over mid-foot. Chest tall.',
        pose: 'squat-depth',
        durationHintSec: 2,
        checklist: ['Heels down', 'Knees track', 'No collapse inward'],
      },
      {
        id: 'up',
        title: 'Stand',
        instruction: 'Drive the floor away. Squeeze glutes tall at the top.',
        pose: 'squat-stand',
        durationHintSec: 2,
      },
    ],
    mistakes: [
      { title: 'Knees cave in', description: 'Push knees gently toward 2nd toes; reduce depth/load.' },
      { title: 'Heels lift', description: 'Shorten depth or elevate heels slightly only if coached.' },
    ],
  },

  'db-romanian-deadlift': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 45,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Stand',
        instruction: 'Soft knees, tall spine, dumbbells against thighs.',
        pose: 'hinge-stand',
      },
      {
        id: 'hinge',
        title: 'Hinge',
        instruction: 'Push hips back. Keep DBs close. Stop before the low back rounds.',
        pose: 'hinge-bottom',
        durationHintSec: 2,
        checklist: ['Neutral spine', 'Hamstring load'],
      },
      {
        id: 'stand',
        title: 'Hip drive',
        instruction: 'Drive hips forward to stand. Squeeze glutes; do not hyperextend the back.',
        pose: 'hinge-stand',
      },
    ],
    mistakes: [
      { title: 'Rounding low back', description: 'Reduce range; hinge only as far as spine stays neutral.' },
      { title: 'Squatting the hinge', description: 'More hips back, less knee bend.' },
    ],
  },

  'db-row': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Support hinge',
        instruction: 'Hand/knee or hand on bench. Spine long. DB hangs under shoulder.',
        pose: 'row-hang',
      },
      {
        id: 'pull',
        title: 'Row',
        instruction: 'Pull elbow toward the hip. Squeeze the shoulder blade. Quiet torso.',
        pose: 'row-pull',
        checklist: ['No twist', 'No shrug'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower under control to full hang without losing hinge posture.',
        pose: 'row-hang',
      },
    ],
    mistakes: [
      { title: 'Trunk rotation', description: 'Lower the weight; keep hips and chest square.' },
      { title: 'Shrugging', description: 'Lead with elbow, not trap elevation.' },
    ],
  },

  'db-overhead-press': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Rack',
        instruction: 'DBs at shoulders. Ribs down. Glutes lightly on. Soft knees.',
        pose: 'press-start',
      },
      {
        id: 'press',
        title: 'Press',
        instruction: 'Press overhead without dumping into a big lumbar arch.',
        pose: 'press-top',
        checklist: ['Ribs stacked', 'Biceps near ears if mobile'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower to shoulders under control.',
        pose: 'press-start',
      },
    ],
    mistakes: [
      { title: 'Rib flare / back dump', description: 'Regress to half-kneeling press; brace harder.' },
      { title: 'Pressing forward', description: 'Path is up—stack weight over mid-foot.' },
    ],
  },

  'split-squat': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 45,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Staggered stance',
        instruction: 'Front heel planted. Rear foot light. Torso tall.',
        pose: 'split-stand',
      },
      {
        id: 'down',
        title: 'Lower',
        instruction: 'Lower until the back knee approaches the floor. Front knee tracks mid-foot.',
        pose: 'split-low',
        checklist: ['No valgus', 'Front heel down'],
      },
      {
        id: 'up',
        title: 'Drive up',
        instruction: 'Push through the front foot to stand.',
        pose: 'split-stand',
      },
    ],
    mistakes: [
      { title: 'Front knee caves', description: 'Widen stance slightly; think knee over 2nd toe.' },
      { title: 'Slamming rear knee', description: 'Control the descent—touch lightly or hover.' },
    ],
  },

  'glute-bridge': {
    primaryView: 'side',
    tempo: '2-1-2',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction: 'On back, feet hip-width, heels under knees. Arms by sides.',
        pose: 'bridge-down',
      },
      {
        id: 'drive',
        title: 'Bridge up',
        instruction: 'Posteriorly tilt slightly, then drive through heels. Squeeze glutes at top.',
        pose: 'bridge-up',
        durationHintSec: 1,
        checklist: ['Glutes, not low back', 'Ribs down'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower vertebra by vertebra.',
        pose: 'bridge-down',
      },
    ],
    mistakes: [
      { title: 'Overarching lumbar', description: 'Tuck pelvis more; lower the peak height.' },
      { title: 'Pushing only through toes', description: 'Keep heels heavy.' },
    ],
  },

  plank: {
    primaryView: 'side',
    tempo: 'Hold 30–45s',
    introDurationSec: 30,
    productionStatus: 'storyboard',
    phases: [
      {
        id: 'setup',
        title: 'Set plank',
        instruction: 'Elbows under shoulders. Body straight. Push floor away.',
        pose: 'plank',
        checklist: ['Glutes light on', 'Neck neutral'],
      },
      {
        id: 'hold',
        title: 'Hold & breathe',
        instruction: 'Maintain line without sagging or piking. Steady breathing.',
        pose: 'plank',
        durationHintSec: 30,
      },
    ],
    mistakes: [
      { title: 'Hips sag', description: 'Shorten hold or drop to knees.' },
      { title: 'Hips piked', description: 'Nudge hips slightly down until body is straight.' },
    ],
  },

  'side-lying-hip-abduction': {
    primaryView: 'front',
    tempo: '2-0-2',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Side-lying',
        instruction: 'Pelvis stacked. Bottom leg bent for support. Top leg long and slightly behind midline.',
        pose: 'side-lie-leg-down',
      },
      {
        id: 'lift',
        title: 'Lift',
        instruction: 'Lift the top leg without rolling the pelvis backward. Lead with the heel.',
        pose: 'side-lie-leg-up',
        checklist: ['Pelvis stacked', 'Toes level or slightly down'],
      },
      {
        id: 'lower',
        title: 'Lower',
        instruction: 'Lower slowly without dropping the pelvis.',
        pose: 'side-lie-leg-down',
      },
    ],
    mistakes: [
      { title: 'Pelvis rolls back', description: 'Reduces glute med bias—keep hips stacked; smaller ROM.' },
      { title: 'Hiking with the waist', description: 'Move from the hip, not the side of the trunk.' },
    ],
  },

  'seated-hip-ir': {
    primaryView: 'front',
    tempo: 'Hold 5s',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Seated tall',
        instruction: 'Sit tall. Feet free or in a comfortable 90/90 as able.',
        pose: 'seated-hip-ir-start',
      },
      {
        id: 'rotate',
        title: 'Internal rotate',
        instruction: 'Rotate the thigh inward only within pain-free available range. Pelvis stays quiet.',
        pose: 'seated-hip-ir-end',
        durationHintSec: 5,
        checklist: ['Motion from hip', 'No spinal twist'],
      },
      {
        id: 'return',
        title: 'Return',
        instruction: 'Return to start without forcing end range.',
        pose: 'seated-hip-ir-start',
      },
    ],
    mistakes: [
      { title: 'Twisting from the low back', description: 'Stabilize pelvis; reduce range.' },
      { title: 'Pinching groin pain', description: 'Stop. Range should feel controlled, not jammed.' },
    ],
  },

  'short-foot': {
    primaryView: 'close-up-foot',
    tempo: 'Hold 5s',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Foot flat',
        instruction: 'Foot on floor. Toes relaxed and long. Weight even across the tripod of the foot.',
        pose: 'foot-flat',
        checklist: ['Heel', '1st met head', '5th met head'],
      },
      {
        id: 'dome',
        title: 'Short foot (dome)',
        instruction:
          'Draw the ball of the foot toward the heel to gently dome the arch. Do not claw the toes.',
        pose: 'foot-dome',
        durationHintSec: 5,
        checklist: ['Toes long', '1st met grounded'],
      },
      {
        id: 'release',
        title: 'Release',
        instruction: 'Relax back to flat without collapsing hard into the arch.',
        pose: 'foot-flat',
      },
    ],
    mistakes: [
      { title: 'Toe clawing', description: 'Keep toes soft—arch comes from intrinsic foot action.' },
      { title: 'Rolling only to outer edge', description: 'Keep big-toe mound down.' },
    ],
  },

  'single-leg-balance': {
    primaryView: 'front',
    tempo: 'Hold 20–40s',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Two feet',
        instruction: 'Stand tall. Soften knees. Find level hips.',
        pose: 'single-leg',
      },
      {
        id: 'hold',
        title: 'Single-leg hold',
        instruction:
          'Lift one foot. Keep pelvis level, knee over 2nd toe, gentle arch awareness. Eyes forward.',
        pose: 'single-leg',
        durationHintSec: 30,
        checklist: ['No hip drop', 'No knee cave', 'Breathe'],
      },
    ],
    mistakes: [
      { title: 'Trendelenburg hip drop', description: 'Use fingertip support; think “hip high.”' },
      { title: 'Knee valgus', description: 'Track knee over mid-foot; shorten hold time.' },
    ],
  },

  'monster-walk': {
    primaryView: 'front',
    tempo: 'Controlled steps',
    introDurationSec: 40,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Athletic stance',
        instruction: 'Band above knees (easier) or ankles. Soft hinge, knees soft, chest tall.',
        pose: 'monster-stance',
      },
      {
        id: 'step',
        title: 'Lateral step',
        instruction: 'Step sideways keeping tension on the band. Trail leg follows without collapsing.',
        pose: 'monster-step',
        checklist: ['Knees track', 'Stay in hinge'],
      },
    ],
    mistakes: [
      { title: 'Standing fully upright', description: 'Keep a slight hip hinge for glute med bias.' },
      { title: 'Feet coming together', description: 'Maintain band tension every step.' },
    ],
  },

  'toe-yoga': {
    primaryView: 'close-up-foot',
    tempo: 'Slow & precise',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'big',
        title: 'Big toe up',
        instruction: 'Lift only the big toe; keep lesser toes down and long.',
        pose: 'toe-yoga-big',
        checklist: ['Quality over height'],
      },
      {
        id: 'lesser',
        title: 'Lesser toes up',
        instruction: 'Lift the lesser toes; keep the big toe down.',
        pose: 'toe-yoga-lesser',
      },
    ],
    mistakes: [
      { title: 'Whole foot rolls', description: 'Stabilize the heel; move only toes.' },
      { title: 'Rushing', description: 'Slow reps build control—count 2 seconds each way.' },
    ],
  },

  'wall-sit-tracking': {
    primaryView: 'front',
    tempo: 'Hold 20–40s',
    introDurationSec: 35,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Wall sit',
        instruction: 'Back on wall. Slide down to a tolerable angle (45–90°). Heels down.',
        pose: 'wall-sit',
      },
      {
        id: 'hold',
        title: 'Track & hold',
        instruction: 'Knees track over 2nd toes—not collapsing inward. Even left/right pressure.',
        pose: 'wall-sit',
        durationHintSec: 30,
        checklist: ['Anti-valgus', 'Breathe'],
      },
    ],
    mistakes: [
      { title: 'Knees dive in', description: 'Raise the sit height; push knees gently outward.' },
      { title: 'Heels lift', description: 'Shift weight mid-foot; reduce depth.' },
    ],
  },

  'single-leg-rdl': {
    primaryView: 'side',
    tempo: '2-0-2',
    introDurationSec: 50,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'setup',
        title: 'Stand on one leg',
        instruction: 'Soft stance knee. Light support finger if needed. Tall posture.',
        pose: 'sl-rdl',
      },
      {
        id: 'hinge',
        title: 'Hinge',
        instruction:
          'Hips go back. Pelvis stays square (limit rotation/drop). Spine long. Kickstand leg reaches back.',
        pose: 'sl-rdl',
        checklist: ['Square pelvis', 'Stance knee tracks mid-foot'],
      },
      {
        id: 'return',
        title: 'Return',
        instruction: 'Drive the floor away to stand tall.',
        pose: 'single-leg',
      },
    ],
    mistakes: [
      { title: 'Pelvis opens like a gate', description: 'Reduce depth; face both hip bones down.' },
      { title: 'Stance knee caves', description: 'Shorten range; track over 2nd toe.' },
    ],
  },

  'gait-cue-drill': {
    primaryView: 'side',
    secondaryView: 'front',
    tempo: 'Easy walk pace',
    introDurationSec: 50,
    productionStatus: 'storyboard',
    showStructuralCaveat: true,
    phases: [
      {
        id: 'stance',
        title: 'Stance awareness',
        instruction:
          'Walk easily. Notice foot progression angle—do not force toes fully straight against bony preference.',
        pose: 'gait-stance',
        checklist: ['Comfortable, not cosmetic'],
      },
      {
        id: 'step',
        title: 'Step & push-off',
        instruction:
          'Soft knee at contact. Gentle arch awareness mid-stance. Push through the big-toe complex.',
        pose: 'gait-step',
        checklist: ['Even arm swing', 'No robotic stiff walk'],
      },
    ],
    mistakes: [
      {
        title: 'Forcing extreme in-toeing',
        description:
          'Structural torsion may set baseline angle. Cue efficiency—not aggressive correction.',
      },
      { title: 'Ignoring pain', description: 'Stop if knee/hip/foot pain increases.' },
    ],
  },
};

/** Pick a schematic pose that matches the exercise region (avoid misleading squat/plank defaults). */
function poseForExercise(exercise: Omit<Exercise, 'animation'>): FormPoseId {
  const id = exercise.id;
  const primary = exercise.musclesPrimary;

  if (id.includes('chin') || primary.includes('deep-neck-flexors')) return 'seated-chin-tuck';
  if (id.includes('foot') || id.includes('toe') || primary.includes('foot-intrinsics')) {
    return 'foot-dome';
  }
  if (id.includes('gait') || id.includes('walk')) return 'gait-step';
  if (id.includes('wall-slide') || id.includes('scapular')) return 'wall-slide-start';
  if (id.includes('open-book') || id.includes('thoracic')) return 'open-book-open';
  if (id.includes('pull-apart')) return 'band-pull-end';
  if (id.includes('prone-y')) return 'prone-y-up';
  if (id.includes('pec') || id.includes('doorway')) return 'doorway-pec';
  if (id.includes('hip-flexor') || id.includes('lunge')) return 'half-kneel-stretch';
  if (id.includes('external-rotation') || id.includes('band-external')) return 'er-end';
  if (id.includes('push-up') || id.includes('pushup')) return 'plank';
  if (id.includes('squat') || id.includes('wall-sit')) return 'squat-depth';
  if (id.includes('deadlift') || id.includes('rdl') || id.includes('hinge')) return 'hinge-bottom';
  if (id.includes('row')) return 'row-pull';
  if (id.includes('press') || id.includes('overhead')) return 'press-top';
  if (id.includes('split')) return 'split-low';
  if (id.includes('bridge') || id.includes('hip-thrust')) return 'bridge-up';
  if (id.includes('plank')) return 'plank';
  if (id.includes('abduction') || primary.includes('glute-med')) return 'side-lie-leg-up';
  if (id.includes('hip-ir') || id.includes('internal')) return 'seated-hip-ir-end';
  if (id.includes('balance') || id.includes('single-leg')) return 'single-leg';
  if (primary.includes('glute-max') || primary.includes('hamstrings')) return 'hinge-stand';
  if (primary.includes('quads')) return 'squat-stand';
  if (primary.includes('pecs') || primary.includes('triceps')) return 'plank';
  if (primary.includes('lats') || primary.includes('rhomboids')) return 'row-hang';

  return 'squat-stand';
}

/** Fallback if an exercise is missing authored animation data */
export function buildFallbackAnimation(exercise: Omit<Exercise, 'animation'>): ExerciseAnimation {
  const pose = poseForExercise(exercise);
  const cues =
    exercise.formCues.length > 0
      ? exercise.formCues.slice(0, 4)
      : [
          `Set up for ${exercise.name} with controlled posture.`,
          exercise.summary || 'Move through the range with smooth control.',
          'Breathe steadily and stop if sharp pain occurs.',
        ];

  return {
    primaryView: 'side',
    tempo:
      typeof exercise.defaultReps === 'number'
        ? `${exercise.defaultReps} reps`
        : String(exercise.defaultReps),
    introDurationSec: 30,
    productionStatus: 'storyboard',
    showStructuralCaveat: Boolean(exercise.structuralCaveat),
    phases: cues.map((cue, i) => ({
      id: `step-${i + 1}`,
      title: i === 0 ? 'Setup' : `Step ${i + 1}`,
      instruction: cue,
      pose,
      checklist: i === 0 ? cues.slice(0, 2) : undefined,
    })),
    mistakes: exercise.commonMistakes.slice(0, 2).map((m) => ({
      title: 'Watch for',
      description: m,
    })),
  };
}

export function getAnimationForExercise(
  exercise: Omit<Exercise, 'animation'>,
): ExerciseAnimation {
  return EXERCISE_ANIMATIONS[exercise.id] ?? buildFallbackAnimation(exercise);
}
