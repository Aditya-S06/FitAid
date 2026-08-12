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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Sit or stand tall with a long spine. Soften the jaw and unclench the teeth. Imagine a string gently lifting the crown of your head so the neck lengthens without forcing the chest up. Keep the eyes on the horizon—do not look down—and let the shoulders stay heavy and relaxed. This is your ready position: tall, calm, and prepared to glide the head straight back rather than nod.',
        pose: 'seated-neutral',
        durationHintSec: 3,
        imageAsset: 'setup',
        checklist: [
          'Spine long, jaw soft',
          'Eyes level (horizon)',
          'Shoulders relaxed and heavy',
          'Ready to glide back—not nod',
        ],
      },
      {
        id: 'peak',
        title: 'Chin glide (peak)',
        instruction:
          'Gently draw the chin straight back as if making a soft double chin, keeping the eyes level the whole time. The motion is a horizontal glide, not a look-down nod and not a hard clamp of the throat. You should feel light, deep activation under the jaw and along the front of the neck—not a burn in the upper traps. Hold for about five seconds while breathing quietly; if you feel sharp pain, dizziness, or arm symptoms, ease out immediately.',
        pose: 'seated-chin-tuck',
        durationHintSec: 5,
        imageAsset: 'peak',
        checklist: [
          'Chin back, not down',
          'Eyes stay level',
          'Light deep-neck effort only',
          'Upper traps stay quiet',
        ],
      },
      {
        id: 'return',
        title: 'Return',
        instruction:
          'Ease the head forward toward your tall neutral start without thrusting the chin out or collapsing into a forward-head poke. Move slowly so the deep neck muscles control both directions. Reset the long spine and relaxed shoulders, then prepare for the next gentle glide. Quality reps beat aggressive end-range forcing.',
        pose: 'seated-neutral',
        imageAsset: 'return',
        checklist: [
          'Slow controlled release',
          'No aggressive chin poke',
          'Return to tall neutral',
          'Reset before next rep',
        ],
      },
    ],
    mistakes: [
      {
        title: 'Nodding down',
        description:
          'Looking at the floor flexes the neck the wrong way. Glide the chin straight back with eyes level.',
        pose: 'seated-neutral',
      },
      {
        title: 'Shrugging traps',
        description: 'Keep shoulders heavy. Upper traps should stay quiet during the glide and hold.',
      },
    ],
    captionScript:
      'Lengthen tall, glide chin straight back, hold five seconds, return to neutral.',
  },

  'scapular-wall-slide': {
    primaryView: 'front',
    tempo: '3 up · 3 down',
    introDurationSec: 45,
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Stand with feet a small step from the wall. Place head, upper back, and tailbone toward the wall as comfortable. Soften the knees and gently drop the ribs so the low back is not forced into a big arch. Bring arms into a goal-post shape with elbows and wrists near the wall—this is your ready position before any slide.',
        pose: 'wall-slide-start',
        imageAsset: 'setup',
        checklist: [
          'Feet a step from wall',
          'Ribs gently down',
          'Goal-post arms ready',
          'No forced lumbar arch',
        ],
      },
      {
        id: 'peak',
        title: 'Slide up',
        instruction:
          'Slowly slide the arms upward while keeping as much elbow and wrist wall contact as your mobility allows. Stop before the low back arches or the shoulders shrug hard into the ears. Think long reach and scapular upward rotation—breathe steadily at the top for a beat.',
        pose: 'wall-slide-top',
        durationHintSec: 3,
        imageAsset: 'peak',
        checklist: [
          'Keep wall contact as able',
          'Ribs stay stacked',
          'Scapulae upward rotate',
          'Stop before pain or arch',
        ],
      },
      {
        id: 'return',
        title: 'Slide down',
        instruction:
          'Control the arms back down to the goal-post start. Do not collapse into a shrug or lose the tall rib position. Reset and prepare for the next slow slide.',
        pose: 'wall-slide-start',
        durationHintSec: 3,
        imageAsset: 'return',
        checklist: [
          'Slow controlled descent',
          'Elbows soft',
          'No shrug on the way down',
          'Reset goal-post start',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Lie on your side with hips and knees bent about 90° and stacked. Support the head so the neck is neutral. Arms rest together in front of the chest as if holding a closed book. Quiet the pelvis—this stability is what makes the rotation thoracic rather than a hip roll.',
        pose: 'open-book-closed',
        imageAsset: 'setup',
        checklist: [
          'Knees stacked ~90°',
          'Pelvis quiet',
          'Neck supported/neutral',
          'Arms start together',
        ],
      },
      {
        id: 'peak',
        title: 'Open the book',
        instruction:
          'Rotate the top arm and chest open toward the ceiling or floor behind you while the knees stay stacked. Follow the top hand with your eyes and breathe into the rotation. Move only to a mild comfortable stretch—never sharp shoulder or rib pain.',
        pose: 'open-book-open',
        durationHintSec: 3,
        imageAsset: 'peak',
        checklist: [
          'Rotate chest and arm',
          'Knees stay stacked',
          'Eyes follow the hand',
          'Mild stretch only',
        ],
      },
      {
        id: 'return',
        title: 'Close',
        instruction:
          'Return the top arm and chest with control to the starting closed position. Keep the pelvis quiet on the way back. Reset breathing before the next open.',
        pose: 'open-book-closed',
        imageAsset: 'return',
        checklist: [
          'Controlled close',
          'Pelvis still stable',
          'No momentum snap',
          'Reset before next rep',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Stand tall with a long neck and ribs gently down. Hold a light band at chest height with soft elbows. The band should have just enough tension to feel, not yank you forward. Soften the knees slightly and keep the gaze level.',
        pose: 'band-pull-start',
        imageAsset: 'setup',
        checklist: [
          'Band at chest height',
          'Elbows soft',
          'Neck long, ribs down',
          'Light band tension',
        ],
      },
      {
        id: 'peak',
        title: 'Pull apart',
        instruction:
          'Pull the band apart by gently squeezing the shoulder blades together. Keep the neck long and avoid shrugging toward the ears. Pause briefly when the arms are wide and the mid-back is working—not when the traps take over.',
        pose: 'band-pull-end',
        durationHintSec: 1,
        imageAsset: 'peak',
        checklist: [
          'Scapular squeeze',
          'No upper-trap shrug',
          'Ribs stay quiet',
          'Pause with control',
        ],
      },
      {
        id: 'return',
        title: 'Return',
        instruction:
          'Control the band back to the start—do not let it snap. Keep elbows soft and the neck long on the way in. Reset posture before the next rep.',
        pose: 'band-pull-start',
        durationHintSec: 2,
        imageAsset: 'return',
        checklist: [
          'Slow eccentric return',
          'No band snap',
          'Elbows stay soft',
          'Reset tall posture',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Lie face down with the forehead lightly supported if needed. Place the arms in a wide Y (about 130°), thumbs pointing up. Keep the neck neutral and the ribs on the floor—this is not a chest-lift exercise yet.',
        pose: 'prone-y-down',
        imageAsset: 'setup',
        checklist: [
          'Arms in Y, thumbs up',
          'Neck neutral',
          'Ribs on the floor',
          'Ready for a small lift',
        ],
      },
      {
        id: 'peak',
        title: 'Lift Y',
        instruction:
          'Lift the arms a few inches by using mid and lower trapezius—think “pockets down, arms long,” not a shrug. Pause briefly with thumbs still up. If the upper traps take over or the chest heaves high off the floor, reduce the range.',
        pose: 'prone-y-up',
        durationHintSec: 1,
        imageAsset: 'peak',
        checklist: [
          'Small clean lift',
          'Thumbs stay up',
          'Lower traps, not shrug',
          'Chest stays relatively quiet',
        ],
      },
      {
        id: 'return',
        title: 'Lower',
        instruction:
          'Lower the arms slowly to the floor without collapsing into the upper traps. Reset the Y shape and neck position before the next lift.',
        pose: 'prone-y-down',
        durationHintSec: 2,
        imageAsset: 'return',
        checklist: [
          'Slow lower',
          'No trap collapse',
          'Maintain Y shape',
          'Reset neck neutral',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Place the forearm on a doorframe with the elbow about 90°. Soften the front knee for a gentle step-through. Stand tall with quiet ribs—you should feel ready for a mild chest stretch, not a forceful lunge into the shoulder.',
        pose: 'doorway-pec',
        imageAsset: 'setup',
        checklist: [
          'Forearm on frame ~90°',
          'Soft forward step ready',
          'Ribs quiet',
          'Shoulder pain-free start',
        ],
      },
      {
        id: 'peak',
        title: 'Lean & breathe',
        instruction:
          'Step through until you feel a mild stretch across the chest or front of the shoulder. Breathe slowly for about 30 seconds. Do not bounce, and stop immediately if you feel pinching or sharp pain deep in the shoulder.',
        pose: 'doorway-pec',
        durationHintSec: 30,
        imageAsset: 'peak',
        checklist: [
          'Mild stretch only',
          'Steady breathing',
          'No bouncing',
          'Stop if pinching pain',
        ],
      },
      {
        id: 'return',
        title: 'Ease out + set',
        instruction:
          'Ease out of the lean slightly, then gently set the shoulder blade down and back. This pairs mobility with a light postural reset before switching sides or finishing.',
        pose: 'doorway-pec',
        imageAsset: 'return',
        checklist: [
          'Ease out of stretch',
          'Scapula down and back',
          'Ribs stay stacked',
          'Reset before next side',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Half-kneeling setup',
        instruction:
          'Kneel with the rear knee down and the front foot planted. Stand the torso tall over the pelvis. Soften the front knee slightly and find balance before any tuck or forward shift.',
        pose: 'half-kneel-start',
        imageAsset: 'setup',
        checklist: [
          'Rear knee down, front foot firm',
          'Torso tall',
          'Balanced base',
          'Ready to tuck pelvis',
        ],
      },
      {
        id: 'peak',
        title: 'Tuck, squeeze, shift',
        instruction:
          'Gently tuck the pelvis (posterior tilt) and squeeze the rear glute. Then make a small forward shift until you feel a stretch on the front of the rear hip—not a big low-back arch. Hold and breathe about 30 seconds while the glute stays lightly on.',
        pose: 'half-kneel-stretch',
        durationHintSec: 30,
        imageAsset: 'peak',
        checklist: [
          'Posterior pelvic tuck',
          'Rear glute active',
          'Small forward shift only',
          'No lumbar dump',
        ],
      },
      {
        id: 'return',
        title: 'Ease out',
        instruction:
          'Ease the hips back toward the tall half-kneeling start, releasing the stretch without collapsing the posture. Reset balance before switching sides.',
        pose: 'half-kneel-start',
        imageAsset: 'return',
        checklist: [
          'Controlled exit',
          'Return to tall half-kneel',
          'Keep balance',
          'Reset before switch',
        ],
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
    productionStatus: 'stills-only',
    phases: [
      {
        id: 'setup',
        title: 'Setup',
        instruction:
          'Stand tall with the working elbow bent about 90° and lightly pinned to your side (a towel between elbow and ribs can help). Hold a light band. Keep the scapula gently set and the ribs quiet—rotation should come from the shoulder, not the trunk.',
        pose: 'er-start',
        imageAsset: 'setup',
        checklist: [
          'Elbow ~90° at side',
          'Light band only',
          'Scapula gently set',
          'Trunk quiet',
        ],
      },
      {
        id: 'peak',
        title: 'Rotate out',
        instruction:
          'Rotate the forearm outward against the band without letting the elbow leave the side. Stop in a strong but comfortable range—do not force end range. Keep the neck long and avoid twisting the torso to cheat the motion.',
        pose: 'er-end',
        imageAsset: 'peak',
        checklist: [
          'Elbow stays pinned',
          'Rotate from shoulder',
          'No trunk twist',
          'Comfortable end range',
        ],
      },
      {
        id: 'return',
        title: 'Return',
        instruction:
          'Slowly return the forearm inward to the start under control. Keep the elbow fixed and the scapula set. Reset before the next rep.',
        pose: 'er-start',
        imageAsset: 'return',
        checklist: [
          'Slow controlled return',
          'Elbow still fixed',
          'No momentum',
          'Reset posture',
        ],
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
