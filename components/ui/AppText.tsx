import { Text, TextProps, StyleSheet } from 'react-native';

import { colors, typography } from '@/constants/theme';

type Variant =
  | 'hero'
  | 'title'
  | 'heading'
  | 'body'
  | 'bodyBold'
  | 'caption'
  | 'captionBold'
  | 'micro'
  | 'timer'
  | 'repCount';

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  muted?: boolean;
  center?: boolean;
}

export function AppText({
  variant = 'body',
  color,
  muted,
  center,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        typography[variant],
        { color: color ?? (muted ? colors.textSecondary : colors.text) },
        center && styles.center,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
  },
  center: {
    textAlign: 'center',
  },
});
