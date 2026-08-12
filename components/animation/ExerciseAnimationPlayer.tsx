import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { FormDiagram } from '@/components/animation/FormDiagram';
import { useReducedMotion } from '@/components/animation/useReducedMotion';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { getPhaseStill, hasAnyStills } from '@/data/animationAssets';
import { ALIGNMENT_STRUCTURAL_CAVEAT } from '@/data/disclaimers';
import { colors, radius, spacing } from '@/constants/theme';
import type { Exercise, ExercisePhase } from '@/types';

export type PlayerVariant = 'detail' | 'session' | 'brief';

interface ExerciseAnimationPlayerProps {
  exercise: Exercise;
  variant?: PlayerVariant;
  autoPlay?: boolean;
  showMistakes?: boolean;
  onPhaseChange?: (phase: ExercisePhase, index: number) => void;
}

export function ExerciseAnimationPlayer({
  exercise,
  variant = 'detail',
  autoPlay = true,
  showMistakes = true,
  onPhaseChange,
}: ExerciseAnimationPlayerProps) {
  const anim = exercise.animation;
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  // Start paused when autoPlay is off or OS reduce-motion is on (no surprise motion).
  const [paused, setPaused] = useState(!autoPlay || reducedMotion);
  /**
   * Accessibility trade-off: reduce-motion blocks *auto-start* only.
   * Once the user explicitly presses play (`userInitiated`), the phase carousel
   * may advance — at a slower tempo — so the control is not a dead button.
   */
  const [userInitiated, setUserInitiated] = useState(false);
  const [showMistakeIdx, setShowMistakeIdx] = useState<number | null>(null);

  const phases = anim.phases;
  const phase = phases[index] ?? phases[0];
  const isCompact = variant === 'session';
  const isBrief = variant === 'brief';
  const diagramHeight = isCompact ? 140 : isBrief ? 180 : 230;

  useEffect(() => {
    setIndex(0);
    setUserInitiated(false);
    setPaused(!autoPlay || reducedMotion);
    setShowMistakeIdx(null);
  }, [exercise.id, autoPlay, reducedMotion]);

  useEffect(() => {
    if (phase) onPhaseChange?.(phase, index);
  }, [index, phase, onPhaseChange]);

  useEffect(() => {
    if (paused || phases.length < 2 || showMistakeIdx !== null) return;
    // Reduced motion: wait for explicit play; do not permanently block the interval.
    if (reducedMotion && !userInitiated) return;

    // Use full declared phase duration (e.g. 30s holds) — do not cap for carousel speed.
    const baseMs = Math.max(1800, (phase?.durationHintSec ?? 2.5) * 1000);
    // Gentler ~1.7× dwell under reduce-motion when user opts in to playback.
    const ms = reducedMotion ? Math.round(baseMs * 1.7) : baseMs;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % phases.length);
    }, ms);
    return () => clearInterval(id);
  }, [
    paused,
    reducedMotion,
    userInitiated,
    phases.length,
    phase?.durationHintSec,
    showMistakeIdx,
  ]);

  const viewLabel = useMemo(() => {
    const v = anim.primaryView.replace(/-/g, ' ');
    return `${v} view · ${anim.tempo}`;
  }, [anim.primaryView, anim.tempo]);

  const togglePlay = () => {
    if (paused) {
      setUserInitiated(true);
      setPaused(false);
      setShowMistakeIdx(null);
    } else {
      setPaused(true);
    }
  };

  const go = (i: number) => {
    setIndex(i);
    setPaused(true);
    setShowMistakeIdx(null);
  };

  const mistake =
    showMistakeIdx !== null ? anim.mistakes[showMistakeIdx] : undefined;

  const phaseStill = !mistake
    ? getPhaseStill(exercise.id, phase?.imageAsset ?? phase?.id ?? '')
    : undefined;

  const badgeLabel =
    anim.productionStatus === 'storyboard'
      ? 'Step-by-step form'
      : anim.productionStatus === 'stills-only' || hasAnyStills(exercise.id)
        ? 'Form stills'
        : anim.productionStatus;

  return (
    <View style={[styles.wrap, isCompact && styles.wrapCompact]}>
      <View style={styles.headerRow}>
        <Badge label={badgeLabel} tone="accent" />
        <AppText variant="micro" muted style={styles.viewLabel}>
          {viewLabel}
        </AppText>
      </View>

      <View style={styles.stage}>
        {mistake ? (
          <FormDiagram
            pose={mistake.pose ?? phase.pose}
            height={diagramHeight}
            highlight="mistake"
            label="Common mistake"
          />
        ) : phaseStill ? (
          <Image
            source={phaseStill}
            style={[styles.still, { height: diagramHeight }]}
            resizeMode="contain"
            accessibilityLabel={`Form still: ${phase.title}`}
          />
        ) : (
          <FormDiagram
            pose={phase.pose}
            height={diagramHeight}
            highlight="correct"
            label={phase.title}
          />
        )}

        <View style={styles.stageControls}>
          <Pressable
            onPress={togglePlay}
            style={styles.iconBtn}
            accessibilityLabel={paused ? 'Play phases' : 'Pause phases'}
          >
            <Ionicons
              name={paused ? 'play' : 'pause'}
              size={18}
              color={colors.accent}
            />
          </Pressable>
          <AppText variant="micro" muted>
            {index + 1}/{phases.length}
            {reducedMotion ? ' · reduced motion' : ''}
          </AppText>
        </View>
      </View>

      {/* Phase scrubber */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrubber}
      >
        {phases.map((p, i) => {
          const on = i === index && showMistakeIdx === null;
          return (
            <Pressable
              key={p.id}
              onPress={() => go(i)}
              style={[styles.chip, on && styles.chipOn]}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
            >
              <AppText
                variant="micro"
                color={on ? colors.textInverse : colors.textSecondary}
              >
                {i + 1}. {p.title}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.instructionBox}>
        <AppText variant="heading" style={styles.phaseTitle}>
          {mistake ? mistake.title : phase.title}
          {phase.durationHintSec && !mistake ? (
            <AppText variant="caption" color={colors.accent}>
              {'  '}
              {phase.durationHintSec}s
            </AppText>
          ) : null}
        </AppText>
        <AppText variant="body" style={styles.instruction}>
          {mistake ? mistake.description : phase.instruction}
        </AppText>

        {!mistake && phase.checklist && phase.checklist.length > 0 && !isCompact && (
          <View style={styles.checkList}>
            {phase.checklist.map((c) => (
              <View key={c} style={styles.checkRow}>
                <Ionicons name="checkmark-circle" size={16} color={colors.accent} />
                <AppText variant="caption" style={styles.checkText}>
                  {c}
                </AppText>
              </View>
            ))}
          </View>
        )}
      </View>

      {showMistakes && anim.mistakes.length > 0 && !isBrief && (
        <View style={styles.mistakesRow}>
          <AppText variant="micro" muted style={{ marginBottom: 6 }}>
            TAP TO COMPARE MISTAKES
          </AppText>
          <View style={styles.mistakeChips}>
            {anim.mistakes.map((m, i) => (
              <Pressable
                key={m.title + i}
                onPress={() =>
                  setShowMistakeIdx((cur) => (cur === i ? null : i))
                }
                style={[
                  styles.mistakeChip,
                  showMistakeIdx === i && styles.mistakeChipOn,
                ]}
              >
                <Ionicons
                  name="close-circle"
                  size={14}
                  color={showMistakeIdx === i ? colors.danger : colors.textMuted}
                />
                <AppText
                  variant="micro"
                  color={showMistakeIdx === i ? colors.danger : colors.textSecondary}
                >
                  {m.title}
                </AppText>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {(anim.showStructuralCaveat || exercise.structuralCaveat) && !isCompact && (
        <AppText variant="caption" color={colors.warning} style={styles.caveat}>
          {exercise.structuralCaveat ?? ALIGNMENT_STRUCTURAL_CAVEAT}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    padding: spacing.md,
    overflow: 'hidden',
  },
  wrapCompact: {
    padding: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  viewLabel: {
    flex: 1,
    textAlign: 'right',
  },
  stage: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  still: {
    width: '100%',
    backgroundColor: colors.bg,
  },
  stageControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrubber: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipOn: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  instructionBox: {
    gap: 6,
  },
  phaseTitle: {
    marginBottom: 2,
  },
  instruction: {
    lineHeight: 22,
  },
  checkList: {
    marginTop: spacing.sm,
    gap: 6,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkText: {
    flex: 1,
    lineHeight: 18,
  },
  mistakesRow: {
    marginTop: spacing.md,
  },
  mistakeChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  mistakeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mistakeChipOn: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerMuted,
  },
  caveat: {
    marginTop: spacing.md,
    lineHeight: 18,
  },
});
