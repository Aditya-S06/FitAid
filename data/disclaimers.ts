export const MEDICAL_DISCLAIMER =
  'FitAid is an educational fitness tool, not a medical device or substitute for professional care. It does not diagnose, treat, or cure any condition. Stop any exercise that causes sharp, radiating, or worsening pain and consult a licensed clinician (PT, MD, or DO) before starting a new program—especially if you have pain, injury, surgery history, dizziness, numbness, or medical red flags.';

export const ALIGNMENT_STRUCTURAL_CAVEAT =
  'True bony torsion—such as tibial torsion or femoral anteversion—cannot be fully corrected by exercise. Training may improve hip and foot control, strength, and functional alignment under load, but structural geometry is largely fixed after skeletal maturity. Seek clinical assessment if concerns persist.';

export const RED_FLAG_QUESTIONS = [
  {
    id: 'unexplained-weight-loss',
    text: 'Have you had unexplained weight loss, fever, or night pain recently?',
  },
  {
    id: 'bowel-bladder',
    text: 'Do you have new bowel/bladder changes or saddle numbness?',
  },
  {
    id: 'trauma',
    text: 'Have you had recent major trauma (fall, crash) with ongoing pain?',
  },
  {
    id: 'cancer-history',
    text: 'Do you have a history of cancer with new bone or back pain?',
  },
  {
    id: 'neuro-weakness',
    text: 'Do you have progressive weakness, foot drop, or loss of coordination?',
  },
  {
    id: 'chest-symptoms',
    text: 'Do you get chest pain, severe shortness of breath, or fainting with activity?',
  },
] as const;

export const STOP_IF_PAIN =
  'Stop immediately if you feel sharp pain, numbness, tingling that worsens, dizziness, or joint instability. Mild muscular effort is expected; pain is not.';

export const MEDICAL_DISCLAIMER_COMPACT =
  'Not medical advice. Stop if pain. Seek professional care for red flags.';

export const ONBOARDING_ACK =
  'I understand FitAid is not medical advice, I will stop if pain occurs, and I will seek professional care for red-flag symptoms or structural concerns.';
