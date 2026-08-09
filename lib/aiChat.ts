import { getAllExerciseIds, getExerciseById } from '@/data/exercises';
import { ALIGNMENT_STRUCTURAL_CAVEAT, MEDICAL_DISCLAIMER, STOP_IF_PAIN } from '@/data/disclaimers';

/**
 * Constrained AI assistant for form tips, motivation, and minor adjustments.
 * Does NOT invent exercises outside the curated library.
 * Offline-friendly: rule-based responses when no API key is present.
 * Future: swap body with SpaceXAI (xAI) call using same system constraints.
 */

const SYSTEM_CONSTRAINTS = `
You are FitAid Coach — a constrained assistant for an evidence-based workout app.
Rules:
1. Only discuss exercises that exist in the FitAid curated library.
2. Never invent new exercises, stretches, or medical diagnoses.
3. For form tips, use the exercise's form cues and common mistakes.
4. For volume tweaks, only suggest small adjustments (e.g. ±1 set, easier regression, listed progression).
5. Always prioritize safety: ${STOP_IF_PAIN}
6. Alignment issues: remind that bony torsion cannot be fully fixed by exercise.
7. You are not a substitute for a physical therapist or physician.
`.trim();

export function getSystemPrompt(): string {
  return `${SYSTEM_CONSTRAINTS}\n\nAllowed exercise IDs: ${getAllExerciseIds().join(', ')}\n\n${MEDICAL_DISCLAIMER}`;
}

/** Match keyword as standalone word/phrase (not a substring of a longer word). */
function matchesKeyword(text: string, kw: string): boolean {
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, 'i');
  return pattern.test(text);
}

function findMentionedExercise(text: string) {
  const lower = text.toLowerCase();
  const ids = getAllExerciseIds();
  for (const id of ids) {
    const ex = getExerciseById(id);
    if (!ex) continue;
    const idPhrase = id.replace(/-/g, ' ');
    if (matchesKeyword(lower, idPhrase) || lower.includes(ex.name.toLowerCase())) {
      return ex;
    }
  }
  // partial keyword matches (order preserved)
  const keywords: [string, string][] = [
    ['chin', 'chin-tuck'],
    ['push-up', 'push-up'],
    ['pushup', 'push-up'],
    ['squat', 'goblet-squat'],
    ['glute', 'glute-bridge'],
    ['short foot', 'short-foot'],
    ['monster', 'monster-walk'],
    ['abduction', 'side-lying-hip-abduction'],
    ['row', 'db-row'],
    ['plank', 'plank'],
    ['gait', 'gait-cue-drill'],
    ['toe', 'toe-yoga'],
    ['wall sit', 'wall-sit-tracking'],
    ['hip ir', 'seated-hip-ir'],
    ['internal rotation', 'seated-hip-ir'],
    ['pec', 'doorway-pec-stretch'],
    ['pull-apart', 'band-pull-apart'],
    ['rdl', 'db-romanian-deadlift'],
  ];
  for (const [kw, id] of keywords) {
    if (matchesKeyword(lower, kw)) {
      const ex = getExerciseById(id);
      if (ex) return ex;
    }
  }
  return undefined;
}

export function constrainedCoachReply(userMessage: string): string {
  const msg = userMessage.trim();
  if (!msg) {
    return 'Ask me about form cues, rest, regressions, or motivation for any FitAid library exercise.';
  }

  const lower = msg.toLowerCase();

  if (
    lower.includes('diagnose') ||
    lower.includes('what is wrong') ||
    lower.includes('do i have')
  ) {
    return `I can't diagnose conditions. ${MEDICAL_DISCLAIMER}\n\nI can share form cues and progressions from our evidence-backed library. If you have pain or red-flag symptoms, please see a licensed clinician.`;
  }

  if (
    lower.includes('bony') ||
    lower.includes('torsion') ||
    lower.includes('anteversion') ||
    lower.includes('duck feet')
  ) {
    return `${ALIGNMENT_STRUCTURAL_CAVEAT}\n\nIn FitAid's Alignment mode we train hip IR control, glute medius, foot intrinsics, and single-leg stability to improve function—not to claim bone remodeling. Try short foot, side-lying hip abduction, and single-leg balance from the library.`;
  }

  if (lower.includes('pain') || lower.includes('hurt')) {
    return `${STOP_IF_PAIN}\n\nIf symptoms are sharp, radiating, or worsening, stop the session and seek professional care. For mild muscle effort only, consider a listed regression on the exercise detail screen.`;
  }

  if (lower.includes('motivate') || lower.includes('tired') || lower.includes('skip')) {
    return 'Consistency beats intensity. Even a shortened desk-recovery block (chin tucks + band pull-aparts + hip flexor stretch) maintains your streak. Mark sets honestly—progress is logged from completed work, not perfection.';
  }

  if (lower.includes('rest') || lower.includes('how long')) {
    return 'Use the in-session rest timer. Strength sets often need 60–120s (ACSM-aligned). Mobility/activation sets may only need 20–45s. When unsure, follow the rest value on the exercise card.';
  }

  const ex = findMentionedExercise(msg);
  if (ex) {
    if (lower.includes('regress') || lower.includes('easier') || lower.includes('modify')) {
      return `**${ex.name}** — easier options from our library notes:\n• ${ex.regressions.join('\n• ')}\n\nForm focus: ${ex.formCues[0]}\n\nEvidence: ${ex.evidence.summary}`;
    }
    if (lower.includes('progress') || lower.includes('harder') || lower.includes('advance')) {
      return `**${ex.name}** — progressions (only after clean form):\n• ${ex.progressions.join('\n• ')}\n\nAvoid: ${ex.commonMistakes[0]}`;
    }
    if (lower.includes('mistake') || lower.includes('wrong')) {
      return `**${ex.name}** — common mistakes:\n• ${ex.commonMistakes.join('\n• ')}\n\nCues:\n• ${ex.formCues.join('\n• ')}`;
    }
    return `**${ex.name}**\n${ex.summary}\n\n**Form cues**\n• ${ex.formCues.join('\n• ')}\n\n**Evidence-backed**\n${ex.evidence.summary}\n\n${ex.structuralCaveat ? `**Structural note:** ${ex.structuralCaveat}` : ''}\n\nI can only coach exercises from the FitAid library—ask for a regression or progression if you need a tweak.`;
  }

  if (lower.includes('exercise') || lower.includes('what should') || lower.includes('recommend')) {
    return "I personalize sequencing only from FitAid's curated library (desk recovery, muscle building, alignment). Open Home → pick a mode, or complete onboarding for a mixed plan. I never invent new movements. Ask about a specific library exercise for form tips.";
  }

  return `I can help with:\n• Form cues & common mistakes for library exercises\n• Regressions / progressions already listed\n• Rest & motivation\n• Alignment structural caveats\n\nTry: "form tips for chin tuck" or "easier push-up"\n\n${STOP_IF_PAIN}`;
}

/** Offline coach reply (async surface for future online wiring). */
export async function coachReplyAsync(userMessage: string): Promise<string> {
  return constrainedCoachReply(userMessage);
}

export { SYSTEM_CONSTRAINTS };
