import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExerciseAnimationPlayer } from '@/components/animation/ExerciseAnimationPlayer';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { colors, spacing } from '@/constants/theme';
import type { Exercise } from '@/types';

interface FormBriefModalProps {
  visible: boolean;
  exercise: Exercise;
  onDismiss: () => void;
}

/** Full-screen form walkthrough before first set of an exercise */
export function FormBriefModal({ visible, exercise, onDismiss }: FormBriefModalProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onDismiss}>
      <View style={[styles.root, { paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.md }]}>
        <View style={styles.header}>
          <AppText variant="micro" color={colors.accent}>
            FORM BRIEF
          </AppText>
          <AppText variant="title">{exercise.name}</AppText>
          <AppText variant="caption" muted>
            Walk through the steps once, then start your set. You can reopen form tips anytime.
          </AppText>
        </View>

        <View style={styles.player}>
          <ExerciseAnimationPlayer
            exercise={exercise}
            variant="brief"
            autoPlay
            showMistakes
          />
        </View>

        <Button label="Got it — start set" onPress={onDismiss} size="lg" />
        <Pressable onPress={onDismiss} style={styles.skip}>
          <AppText variant="caption" muted center>
            Skip for now
          </AppText>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.lg,
  },
  header: {
    gap: 6,
    marginBottom: spacing.lg,
  },
  player: {
    flex: 1,
  },
  skip: {
    marginTop: spacing.md,
    padding: spacing.sm,
  },
});
