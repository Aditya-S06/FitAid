/**
 * FitAid design tokens — dark medical-fitness aesthetic.
 * Dark mode only. Cyan accent for progress, CTAs, muscle highlights.
 */

import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  // Backgrounds
  bg: '#0F1115',
  bgElevated: '#161A21',
  card: '#1C212B',
  cardHover: '#242B38',
  border: '#2A3140',
  borderSubtle: '#222833',

  // Primary accent — electric cyan / teal
  accent: '#00E5C3',
  accentMuted: 'rgba(0, 229, 195, 0.15)',
  accentSoft: 'rgba(0, 229, 195, 0.08)',
  accentGlow: 'rgba(0, 229, 195, 0.35)',
  accentDark: '#00B89C',

  // Text
  text: '#F2F4F7',
  textSecondary: '#A8B0BD',
  textMuted: '#6B7380',
  textInverse: '#0F1115',

  // Semantic
  success: '#3DDC97',
  warning: '#F5A623',
  danger: '#FF5C5C',
  dangerMuted: 'rgba(255, 92, 92, 0.12)',
  info: '#5B9DFF',

  // Muscle map
  muscleIdle: '#2A3140',
  muscleActive: '#00E5C3',
  muscleActiveSoft: 'rgba(0, 229, 195, 0.45)',
  bodySilhouette: '#1A1F28',
  bodyOutline: '#3A4252',

  // Overlays
  overlay: 'rgba(15, 17, 21, 0.85)',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const typography = {
  hero: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  title: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  heading: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  bodyBold: { fontSize: 16, fontWeight: '600' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  captionBold: { fontSize: 13, fontWeight: '600' as const },
  micro: { fontSize: 11, fontWeight: '500' as const, letterSpacing: 0.4 },
  timer: { fontSize: 48, fontWeight: '700' as const, letterSpacing: -1 },
  repCount: { fontSize: 64, fontWeight: '700' as const, letterSpacing: -2 },
};

/** Web prefers boxShadow; native uses legacy shadow* + elevation */
export const shadows: { card: ViewStyle; glow: ViewStyle } = {
  card:
    Platform.OS === 'web'
      ? { boxShadow: '0 4px 12px rgba(0,0,0,0.25)' }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 6,
        },
  glow:
    Platform.OS === 'web'
      ? { boxShadow: `0 0 12px ${colors.accentGlow}` }
      : {
          shadowColor: colors.accent,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
          elevation: 8,
        },
};

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
  dark: true,
} as const;

export type Theme = typeof theme;
