import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import type { WorkoutMode } from '@/types';
import { AppText } from './ui/AppText';
import { Card } from './ui/Card';

interface ModeCardProps {
  mode: WorkoutMode;
  progress?: number; // 0–1
  workoutsCompleted?: number;
  onPress: () => void;
}

export function ModeCard({ mode, progress = 0, workoutsCompleted = 0, onPress }: ModeCardProps) {
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Ionicons name={mode.icon as keyof typeof Ionicons.glyphMap} size={22} color={colors.accent} />
        </View>
        <View style={styles.meta}>
          <AppText variant="heading">{mode.title}</AppText>
          <AppText variant="caption" muted numberOfLines={2} style={styles.desc}>
            {mode.description}
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>

      <View style={styles.footer}>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${pct}%` }]} />
        </View>
        <AppText variant="micro" muted>
          {workoutsCompleted} sessions · {pct}% plan
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flex: 1,
  },
  desc: {
    marginTop: 4,
    lineHeight: 18,
  },
  footer: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  barTrack: {
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
});
