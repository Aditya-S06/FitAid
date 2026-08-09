import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { MUSCLES } from '@/data/muscles';
import { colors, radius, spacing } from '@/constants/theme';
import type { MuscleId } from '@/types';
import { AppText } from './ui/AppText';

type ViewSide = 'front' | 'back';

interface BodyMapProps {
  highlighted?: MuscleId[];
  selectable?: boolean;
  onSelectMuscle?: (id: MuscleId | null) => void;
  showLegend?: boolean;
  lowerBodyFocus?: boolean;
  height?: number;
}

const FRONT_SELECTABLE: MuscleId[] = [
  'deep-neck-flexors',
  'pecs',
  'core',
  'hip-flexors',
  'hip-internal-rotators',
  'quads',
  'delts',
  'foot-intrinsics',
  'glute-med',
];

const BACK_SELECTABLE: MuscleId[] = [
  'upper-traps',
  'mid-lower-traps',
  'rhomboids',
  'lats',
  'thoracic-extensors',
  'glute-max',
  'glute-med',
  'hamstrings',
  'calves',
  'triceps',
];

/**
 * Anatomical silhouette with cyan muscle highlights.
 * Selection uses Pressable legend chips — SVG onPress is unreliable on web.
 */
export function BodyMap({
  highlighted = [],
  selectable,
  onSelectMuscle,
  showLegend = true,
  lowerBodyFocus,
  height = 320,
}: BodyMapProps) {
  const [side, setSide] = useState<ViewSide>('front');
  const [selected, setSelected] = useState<MuscleId | null>(null);

  const active = useMemo(() => {
    const set = new Set(highlighted);
    if (selected) set.add(selected);
    return set;
  }, [highlighted, selected]);

  const isOn = (id: MuscleId) => active.has(id);

  const fill = (id: MuscleId) => (isOn(id) ? colors.muscleActiveSoft : 'none');
  const stroke = (id: MuscleId) => (isOn(id) ? colors.accent : colors.bodyOutline);
  const sw = (id: MuscleId) => (isOn(id) ? 2 : 1);

  const handleSelect = (id: MuscleId) => {
    if (!selectable) return;
    const next = selected === id ? null : id;
    setSelected(next);
    onSelectMuscle?.(next);
  };

  const legendIds = useMemo(() => {
    if (highlighted.length) return highlighted;
    if (lowerBodyFocus) {
      return ['glute-med', 'hip-internal-rotators', 'foot-intrinsics', 'glute-max'] as MuscleId[];
    }
    if (selectable) {
      return side === 'front' ? FRONT_SELECTABLE : BACK_SELECTABLE;
    }
    return [] as MuscleId[];
  }, [highlighted, lowerBodyFocus, selectable, side]);

  return (
    <View style={styles.wrap}>
      <View style={styles.toggleRow}>
        {(['front', 'back'] as ViewSide[]).map((s) => (
          <Pressable
            key={s}
            onPress={() => setSide(s)}
            style={[styles.toggle, side === s && styles.toggleActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: side === s }}
          >
            <AppText
              variant="captionBold"
              color={side === s ? colors.textInverse : colors.textSecondary}
            >
              {s === 'front' ? 'Front' : 'Back'}
            </AppText>
          </Pressable>
        ))}
      </View>

      <View style={[styles.canvas, { height }]} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 200 360">
          <G opacity={0.95}>
            <Circle
              cx={100}
              cy={28}
              r={18}
              fill={colors.bodySilhouette}
              stroke={colors.bodyOutline}
              strokeWidth={1.5}
            />
            <Rect
              x={92}
              y={44}
              width={16}
              height={14}
              rx={4}
              fill={colors.bodySilhouette}
            />
            <Path
              d="M70 58 L130 58 L138 150 L128 200 L72 200 L62 150 Z"
              fill={colors.bodySilhouette}
              stroke={colors.bodyOutline}
              strokeWidth={1.5}
            />
            <Path
              d="M70 62 L48 70 L38 140 L52 142 L62 90 L70 100"
              fill={colors.bodySilhouette}
              stroke={colors.bodyOutline}
              strokeWidth={1.2}
            />
            <Path
              d="M130 62 L152 70 L162 140 L148 142 L138 90 L130 100"
              fill={colors.bodySilhouette}
              stroke={colors.bodyOutline}
              strokeWidth={1.2}
            />
            <Path
              d="M72 198 L128 198 L132 240 L118 340 L100 340 L94 250 L100 250 L106 340 L88 340 L68 240 Z"
              fill={colors.bodySilhouette}
              stroke={colors.bodyOutline}
              strokeWidth={1.5}
            />
          </G>

          {side === 'front' ? (
            <G>
              <Ellipse
                cx={100}
                cy={48}
                rx={8}
                ry={6}
                fill={fill('deep-neck-flexors')}
                stroke={stroke('deep-neck-flexors')}
                strokeWidth={sw('deep-neck-flexors')}
              />
              <Ellipse
                cx={82}
                cy={90}
                rx={16}
                ry={14}
                fill={fill('pecs')}
                stroke={stroke('pecs')}
                strokeWidth={sw('pecs')}
              />
              <Ellipse
                cx={118}
                cy={90}
                rx={16}
                ry={14}
                fill={fill('pecs')}
                stroke={stroke('pecs')}
                strokeWidth={sw('pecs')}
              />
              <Ellipse
                cx={100}
                cy={145}
                rx={18}
                ry={28}
                fill={fill('core')}
                stroke={stroke('core')}
                strokeWidth={sw('core')}
              />
              <Ellipse
                cx={88}
                cy={200}
                rx={10}
                ry={16}
                fill={fill('hip-flexors')}
                stroke={stroke('hip-flexors')}
                strokeWidth={sw('hip-flexors')}
              />
              <Ellipse
                cx={112}
                cy={200}
                rx={10}
                ry={16}
                fill={fill('hip-flexors')}
                stroke={stroke('hip-flexors')}
                strokeWidth={sw('hip-flexors')}
              />
              <Ellipse
                cx={78}
                cy={215}
                rx={8}
                ry={10}
                fill={fill('hip-internal-rotators')}
                stroke={stroke('hip-internal-rotators')}
                strokeWidth={sw('hip-internal-rotators')}
              />
              <Ellipse
                cx={122}
                cy={215}
                rx={8}
                ry={10}
                fill={fill('hip-internal-rotators')}
                stroke={stroke('hip-internal-rotators')}
                strokeWidth={sw('hip-internal-rotators')}
              />
              <Ellipse
                cx={88}
                cy={270}
                rx={12}
                ry={32}
                fill={fill('quads')}
                stroke={stroke('quads')}
                strokeWidth={sw('quads')}
              />
              <Ellipse
                cx={112}
                cy={270}
                rx={12}
                ry={32}
                fill={fill('quads')}
                stroke={stroke('quads')}
                strokeWidth={sw('quads')}
              />
              <Circle
                cx={58}
                cy={72}
                r={10}
                fill={fill('delts')}
                stroke={stroke('delts')}
                strokeWidth={sw('delts')}
              />
              <Circle
                cx={142}
                cy={72}
                r={10}
                fill={fill('delts')}
                stroke={stroke('delts')}
                strokeWidth={sw('delts')}
              />
              <Ellipse
                cx={90}
                cy={348}
                rx={10}
                ry={6}
                fill={fill('foot-intrinsics')}
                stroke={stroke('foot-intrinsics')}
                strokeWidth={sw('foot-intrinsics')}
              />
              <Ellipse
                cx={110}
                cy={348}
                rx={10}
                ry={6}
                fill={fill('foot-intrinsics')}
                stroke={stroke('foot-intrinsics')}
                strokeWidth={sw('foot-intrinsics')}
              />
              <Ellipse
                cx={70}
                cy={210}
                rx={7}
                ry={12}
                fill={fill('glute-med')}
                stroke={stroke('glute-med')}
                strokeWidth={sw('glute-med')}
              />
              <Ellipse
                cx={130}
                cy={210}
                rx={7}
                ry={12}
                fill={fill('glute-med')}
                stroke={stroke('glute-med')}
                strokeWidth={sw('glute-med')}
              />
            </G>
          ) : (
            <G>
              <Path
                d="M78 60 L122 60 L118 85 L100 95 L82 85 Z"
                fill={fill('upper-traps')}
                stroke={stroke('upper-traps')}
                strokeWidth={sw('upper-traps')}
              />
              <Ellipse
                cx={100}
                cy={115}
                rx={20}
                ry={18}
                fill={fill('mid-lower-traps')}
                stroke={stroke('mid-lower-traps')}
                strokeWidth={sw('mid-lower-traps')}
              />
              <Ellipse
                cx={100}
                cy={105}
                rx={14}
                ry={10}
                fill={fill('rhomboids')}
                stroke={stroke('rhomboids')}
                strokeWidth={sw('rhomboids')}
              />
              <Ellipse
                cx={78}
                cy={130}
                rx={12}
                ry={28}
                fill={fill('lats')}
                stroke={stroke('lats')}
                strokeWidth={sw('lats')}
              />
              <Ellipse
                cx={122}
                cy={130}
                rx={12}
                ry={28}
                fill={fill('lats')}
                stroke={stroke('lats')}
                strokeWidth={sw('lats')}
              />
              <Rect
                x={94}
                y={70}
                width={12}
                height={70}
                rx={4}
                fill={fill('thoracic-extensors')}
                stroke={stroke('thoracic-extensors')}
                strokeWidth={sw('thoracic-extensors')}
              />
              <Ellipse
                cx={88}
                cy={210}
                rx={16}
                ry={18}
                fill={fill('glute-max')}
                stroke={stroke('glute-max')}
                strokeWidth={sw('glute-max')}
              />
              <Ellipse
                cx={112}
                cy={210}
                rx={16}
                ry={18}
                fill={fill('glute-max')}
                stroke={stroke('glute-max')}
                strokeWidth={sw('glute-max')}
              />
              <Ellipse
                cx={74}
                cy={200}
                rx={8}
                ry={12}
                fill={fill('glute-med')}
                stroke={stroke('glute-med')}
                strokeWidth={sw('glute-med')}
              />
              <Ellipse
                cx={126}
                cy={200}
                rx={8}
                ry={12}
                fill={fill('glute-med')}
                stroke={stroke('glute-med')}
                strokeWidth={sw('glute-med')}
              />
              <Ellipse
                cx={88}
                cy={280}
                rx={11}
                ry={30}
                fill={fill('hamstrings')}
                stroke={stroke('hamstrings')}
                strokeWidth={sw('hamstrings')}
              />
              <Ellipse
                cx={112}
                cy={280}
                rx={11}
                ry={30}
                fill={fill('hamstrings')}
                stroke={stroke('hamstrings')}
                strokeWidth={sw('hamstrings')}
              />
              <Ellipse
                cx={90}
                cy={330}
                rx={9}
                ry={16}
                fill={fill('calves')}
                stroke={stroke('calves')}
                strokeWidth={sw('calves')}
              />
              <Ellipse
                cx={110}
                cy={330}
                rx={9}
                ry={16}
                fill={fill('calves')}
                stroke={stroke('calves')}
                strokeWidth={sw('calves')}
              />
              <Ellipse
                cx={45}
                cy={110}
                rx={8}
                ry={18}
                fill={fill('triceps')}
                stroke={stroke('triceps')}
                strokeWidth={sw('triceps')}
              />
              <Ellipse
                cx={155}
                cy={110}
                rx={8}
                ry={18}
                fill={fill('triceps')}
                stroke={stroke('triceps')}
                strokeWidth={sw('triceps')}
              />
            </G>
          )}
        </Svg>
      </View>

      {showLegend && legendIds.length > 0 && (
        <View style={styles.legend}>
          {legendIds.map((id) => {
            const on = isOn(id);
            const chip = (
              <View style={[styles.legendItem, on && styles.legendItemOn]}>
                <View style={[styles.dot, on && styles.dotOn]} />
                <AppText variant="caption" color={on ? colors.accent : colors.textSecondary}>
                  {MUSCLES[id]?.shortLabel ?? id}
                </AppText>
              </View>
            );
            if (!selectable) {
              return <View key={id}>{chip}</View>;
            }
            return (
              <Pressable
                key={id}
                onPress={() => handleSelect(id)}
                accessibilityRole="button"
                accessibilityState={{ selected: selected === id }}
                accessibilityLabel={MUSCLES[id]?.label ?? id}
              >
                {chip}
              </Pressable>
            );
          })}
        </View>
      )}

      {selectable && selected && (
        <AppText variant="caption" color={colors.accent} center style={styles.selectedLabel}>
          {MUSCLES[selected]?.label}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  toggleRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.full,
    padding: 4,
    marginBottom: spacing.sm,
  },
  toggle: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  toggleActive: {
    backgroundColor: colors.accent,
  },
  canvas: {
    width: '100%',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    backgroundColor: colors.bgElevated,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.transparent,
  },
  legendItemOn: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.muscleIdle,
  },
  dotOn: {
    backgroundColor: colors.accent,
    ...(Platform.OS === 'web'
      ? { boxShadow: `0 0 6px ${colors.accentGlow}` }
      : {}),
  },
  selectedLabel: {
    marginTop: spacing.sm,
  },
});
