import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/constants/theme';
import { AppText } from './ui/AppText';

interface FormCuesProps {
  cues: string[];
  mistakes?: string[];
}

export function FormCues({ cues, mistakes }: FormCuesProps) {
  return (
    <View style={styles.wrap}>
      <AppText variant="heading" style={styles.title}>
        Form cues
      </AppText>
      {cues.map((cue, i) => (
        <View key={i} style={styles.row}>
          <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
          <AppText variant="body" style={styles.text}>
            {cue}
          </AppText>
        </View>
      ))}
      {mistakes && mistakes.length > 0 && (
        <>
          <AppText variant="heading" style={[styles.title, styles.mistakesTitle]}>
            Common mistakes
          </AppText>
          {mistakes.map((m, i) => (
            <View key={i} style={styles.row}>
              <Ionicons name="close-circle" size={18} color={colors.danger} />
              <AppText variant="body" style={styles.text}>
                {m}
              </AppText>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  title: {
    marginBottom: spacing.xs,
  },
  mistakesTitle: {
    marginTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  text: {
    flex: 1,
    lineHeight: 22,
  },
});
