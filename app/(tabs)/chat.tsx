import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { constrainedCoachReply } from '@/lib/aiChat';
import { colors, radius, spacing } from '@/constants/theme';
import type { ChatMessage } from '@/types';

const STARTER: ChatMessage = {
  id: 'sys-1',
  role: 'assistant',
  content:
    "I'm your constrained FitAid coach. I only discuss exercises from our evidence-backed library — form tips, regressions, rest, and motivation. I don't invent new moves or diagnose conditions.\n\nTry: \"form tips for chin tuck\" or \"easier push-up\"",
  createdAt: new Date().toISOString(),
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([STARTER]);
  const [input, setInput] = useState('');
  const listRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const id =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? () => crypto.randomUUID()
        : () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const userMsg: ChatMessage = {
      id: `u-${id()}`,
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    };
    const reply: ChatMessage = {
      id: `a-${id()}`,
      role: 'assistant',
      content: constrainedCoachReply(text),
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg, reply]);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={88}
    >
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.botBubble,
            ]}
          >
            <AppText
              variant="body"
              color={item.role === 'user' ? colors.textInverse : colors.text}
              style={styles.bubbleText}
            >
              {item.content}
            </AppText>
          </View>
        )}
      />
      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask about form, rest, or regressions…"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          multiline
          submitBehavior="submit"
          onSubmitEditing={send}
        />
        <Pressable onPress={send} style={styles.send} accessibilityLabel="Send message">
          <AppText variant="captionBold" color={colors.textInverse}>
            Send
          </AppText>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  list: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  bubble: {
    maxWidth: '88%',
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.accent,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  bubbleText: {
    lineHeight: 22,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bgElevated,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  send: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 44,
    justifyContent: 'center',
  },
});
