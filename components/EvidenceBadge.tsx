import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import type { EvidenceNote } from '@/types';
import { AppText } from './ui/AppText';
import { Badge } from './ui/Badge';

interface EvidenceBadgeProps {
  evidence: EvidenceNote;
  compact?: boolean;
}

export function EvidenceBadge({ evidence, compact }: EvidenceBadgeProps) {
  return (
    <View style={styles.wrap} accessibilityRole="text">
      <View style={styles.header}>
        <Badge label="Evidence-Backed" tone="accent" />
        <AppText variant="micro" muted>
          {evidence.level.replace(/-/g, ' ')}
        </AppText>
      </View>
      <AppText variant={compact ? 'caption' : 'body'} style={styles.summary}>
        {evidence.summary}
      </AppText>
      {!compact && (
        <View style={styles.sources}>
          {evidence.sources.map((s) => (
            <AppText key={s} variant="caption" muted style={styles.source}>
              • {s}
            </AppText>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.accentMuted,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  summary: {
    lineHeight: 22,
  },
  sources: {
    marginTop: spacing.md,
    gap: 4,
  },
  source: {
    lineHeight: 18,
  },
});
