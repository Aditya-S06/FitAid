import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { AppText } from './ui/AppText';

interface AnimationPlaceholderProps {
  label: string;
  height?: number;
}

export function AnimationPlaceholder({ label, height = 200 }: AnimationPlaceholderProps) {
  return (
    <View style={[styles.wrap, { height }]} accessibilityLabel={`Animation placeholder: ${label}`}>
      <View style={styles.glow} />
      <Ionicons name="play-circle-outline" size={48} color={colors.accent} />
      <AppText variant="captionBold" color={colors.accent} style={styles.title}>
        Form Animation
      </AppText>
      <AppText variant="caption" muted center>
        {label}
      </AppText>
      <AppText variant="micro" muted style={styles.hint}>
        Placeholder for high-quality form video / Lottie
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: spacing.lg,
  },
  glow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.accentSoft,
  },
  title: {
    marginTop: spacing.sm,
  },
  hint: {
    marginTop: spacing.xs,
  },
});
