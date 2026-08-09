import { StyleSheet, View } from 'react-native';

import {
  ALIGNMENT_STRUCTURAL_CAVEAT,
  MEDICAL_DISCLAIMER,
  STOP_IF_PAIN,
} from '@/data/disclaimers';
import { colors, radius, spacing } from '@/constants/theme';
import { AppText } from './ui/AppText';

interface MedicalDisclaimerProps {
  variant?: 'full' | 'stop' | 'alignment' | 'compact';
}

export function MedicalDisclaimer({ variant = 'full' }: MedicalDisclaimerProps) {
  const text =
    variant === 'stop'
      ? STOP_IF_PAIN
      : variant === 'alignment'
        ? ALIGNMENT_STRUCTURAL_CAVEAT
        : variant === 'compact'
          ? 'Not medical advice. Stop if pain. Seek professional care for red flags.'
          : MEDICAL_DISCLAIMER;

  return (
    <View
      style={[styles.box, variant === 'alignment' && styles.alignment]}
      accessibilityRole="text"
      accessibilityLabel="Medical disclaimer"
    >
      <AppText variant="micro" color={colors.warning} style={styles.label}>
        MEDICAL DISCLAIMER
      </AppText>
      <AppText variant="caption" muted style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: 'rgba(245, 166, 35, 0.08)',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(245, 166, 35, 0.25)',
  },
  alignment: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accentMuted,
  },
  label: {
    marginBottom: spacing.xs,
    letterSpacing: 1,
  },
  text: {
    lineHeight: 18,
  },
});
