import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import type { SetLog } from '@/types';
import { AppText } from './ui/AppText';

interface SetTrackerProps {
  sets: SetLog[];
  currentSetIndex: number;
  totalSets: number;
}

export function SetTracker({ sets, currentSetIndex, totalSets }: SetTrackerProps) {
  return (
    <View style={styles.wrap}>
      <AppText variant="caption" muted center>
        Set {Math.min(currentSetIndex + 1, totalSets)} / {totalSets}
      </AppText>
      <View style={styles.row}>
        {Array.from({ length: totalSets }).map((_, i) => {
          const done = sets[i]?.completed;
          const current = i === currentSetIndex && !done;
          return (
            <View
              key={i}
              style={[
                styles.dot,
                done && styles.done,
                current && styles.current,
              ]}
              accessibilityLabel={`Set ${i + 1}${done ? ' complete' : current ? ' current' : ''}`}
            >
              <AppText
                variant="micro"
                color={done || current ? colors.textInverse : colors.textMuted}
              >
                {i + 1}
              </AppText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  done: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  current: {
    backgroundColor: colors.accentDark,
    borderColor: colors.accent,
    borderWidth: 2,
  },
});
