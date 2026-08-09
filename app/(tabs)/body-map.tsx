import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BodyMap } from '@/components/BodyMap';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { getExercisesByMode } from '@/data/exercises';
import { MUSCLES } from '@/data/muscles';
import { colors, spacing } from '@/constants/theme';
import type { MuscleId } from '@/types';
import { router } from 'expo-router';

export default function BodyMapScreen() {
  const [selected, setSelected] = useState<MuscleId | null>(null);

  const related = selected
    ? [
        ...getExercisesByMode('desk-recovery'),
        ...getExercisesByMode('muscle-building'),
        ...getExercisesByMode('alignment'),
      ]
        .filter(
          (e, i, arr) =>
            arr.findIndex((x) => x.id === e.id) === i &&
            (e.musclesPrimary.includes(selected) || e.musclesSecondary.includes(selected)),
        )
        .slice(0, 6)
    : [];

  return (
    <Screen scroll>
      <AppText variant="body" muted style={styles.intro}>
        Tap a muscle chip below the map to explore library exercises. Cyan = active focus.
      </AppText>

      <BodyMap
        selectable
        highlighted={selected ? [selected] : ['mid-lower-traps', 'glute-med', 'deep-neck-flexors']}
        onSelectMuscle={setSelected}
        showLegend
        height={360}
      />

      {selected && (
        <View style={styles.detail}>
          <AppText variant="heading" color={colors.accent}>
            {MUSCLES[selected]?.label}
          </AppText>
          <AppText variant="caption" muted>
            Region: {MUSCLES[selected]?.region}
          </AppText>
          {related.map((ex) => (
            <Card
              key={ex.id}
              style={styles.exCard}
              onPress={() => router.push(`/exercise/${ex.id}`)}
            >
              <AppText variant="bodyBold">{ex.name}</AppText>
              <AppText variant="caption" muted numberOfLines={2}>
                {ex.summary}
              </AppText>
            </Card>
          ))}
          {related.length === 0 && (
            <AppText variant="caption" muted>
              No library exercises map to this region yet.
            </AppText>
          )}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  detail: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  exCard: {
    marginTop: spacing.sm,
  },
});
