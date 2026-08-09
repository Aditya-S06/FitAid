import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { AppText } from './AppText';

interface BadgeProps {
  label: string;
  tone?: 'accent' | 'muted' | 'warning' | 'danger' | 'success';
}

export function Badge({ label, tone = 'accent' }: BadgeProps) {
  const bg =
    tone === 'accent'
      ? colors.accentMuted
      : tone === 'warning'
        ? 'rgba(245, 166, 35, 0.15)'
        : tone === 'danger'
          ? colors.dangerMuted
          : tone === 'success'
            ? 'rgba(61, 220, 151, 0.15)'
            : colors.bgElevated;
  const fg =
    tone === 'accent'
      ? colors.accent
      : tone === 'warning'
        ? colors.warning
        : tone === 'danger'
          ? colors.danger
          : tone === 'success'
            ? colors.success
            : colors.textSecondary;

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <AppText variant="micro" color={fg} style={styles.text}>
        {label.toUpperCase()}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  text: {
    letterSpacing: 0.8,
  },
});
