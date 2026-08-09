# FitAid

AI-powered, **strictly evidence-based** workout helper for desk recovery, muscle building, and lower-limb alignment.

Dark medical-fitness aesthetic · Cyan muscle highlighting · Curated exercise library only

## Core concept

| Mode | Focus |
|------|--------|
| **Desk Recovery** | Neck, shoulders, upper back, hip flexors (upper crossed syndrome). Mobility **+** activation. |
| **Muscle Building** | Progressive bodyweight + dumbbell strength/hypertrophy (ACSM progressive overload). |
| **Lower-Limb Alignment** | Out-toeing, knee valgus tendency, hip ER bias via hip IR, glute med, foot intrinsics, single-leg control, gait cues. |

**Non-negotiable:** Every exercise ships with an **Evidence-Backed** note grounded in PT research, systematic reviews, or clinical guidelines. The AI **never invents exercises** — it only sequences and doses the curated library.

**Structural caveat (Alignment):** True bony torsion (tibial torsion / femoral anteversion) **cannot** be fully corrected by exercise. FitAid improves control, strength, and function.

## Stack

- **Expo SDK 57** + **Expo Router** (React Native, TypeScript)
- **Zustand** + AsyncStorage (offline profile, plans, progress)
- **react-native-svg** (anatomical body maps)
- Constrained coach chat (offline rule engine; SpaceXAI-ready)

## Design tokens

```text
Background   #0F1115 → #161A21
Cards        #1C212B
Accent       #00E5C3  (progress, CTAs, muscle glow)
Text         high-contrast off-white + muted gray
```

Defined in `constants/theme.ts`.

## Form teaching (animations)

Every exercise has a **phase-based form guide** (not an empty play button):

- Named steps: Setup → Peak → Return (with tempo)
- Offline **SVG schematic diagrams** per phase
- Checklist bullets + **mistake compare** chips
- Auto-advancing carousel (respects reduced motion)
- **Form brief** modal on first visit in a workout session
- Alignment exercises show structural torsion caveats on the player

Data: `data/exerciseAnimations.ts` · Player: `components/animation/`  
Future: swap poses for WebP stills / Lottie loops without changing UX.

## Screens

- **Onboarding** — goals, pain history, red flags, equipment, alignment self-report, medical ack
- **Home** — greeting, mode cards + progress, streak/stats, plan CTA
- **Mode detail** — library list for a mode
- **Exercise detail** — step-by-step form player, body map, form cues, progressions, Evidence-Backed badge
- **Active workout** — form guide, form brief, rep counter, stopwatch, set tracking, rest timer, session progress
- **Body map** — front/back selectable regions
- **Alignment** — lower-body focus map + corrective list + structural disclaimer
- **Progress** — streak, history, by-mode stats
- **Coach chat** — constrained tips (library only)

## Run

Requires **Node.js 22.13.x or newer**.

```bash
npm install
npm run web      # fastest preview
npm start       # Expo dev server
npm run android
npm run ios     # macOS only
```

## Project layout

```text
app/                 Expo Router screens
components/          UI + BodyMap, timers, EvidenceBadge
constants/theme.ts   Design tokens
data/                Modes, muscles, exercises, disclaimers
lib/                 Plan generator + constrained AI coach
stores/              Onboarding, progress, live workout session
types/               Domain types
```

## AI role

1. Personalizes **plans, sequencing, volume, difficulty** from the pre-vetted library (`lib/planGenerator.ts`)
2. Does **not** invent exercises
3. Chat (`lib/aiChat.ts`) is constrained to form tips, motivation, listed regressions/progressions
4. Optional future: SpaceXAI (`XAI_API_KEY` → `https://api.x.ai/v1`) with the same system constraints; camera form feedback later

## Safety

- Red-flag questionnaire at onboarding
- Medical disclaimers on key screens
- Stop-if-pain messaging in sessions
- Alignment structural caveats on relevant exercises

## License

Proprietary — **all rights reserved** (see `LICENSE`). Not MIT-licensed.
