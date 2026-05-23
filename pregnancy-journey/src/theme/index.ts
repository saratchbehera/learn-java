import { Platform } from 'react-native';

export const Colors = {
  // Primary palette - warm rose/pink
  primary: '#E91E8C',
  primaryLight: '#FF6BB5',
  primaryDark: '#C2185B',
  primaryPale: '#FCE4EC',

  // Secondary palette - soft purple
  secondary: '#9C27B0',
  secondaryLight: '#CE93D8',
  secondaryDark: '#6A1B9A',
  secondaryPale: '#F3E5F5',

  // Accent - warm coral
  accent: '#FF7043',
  accentLight: '#FFAB91',
  accentDark: '#BF360C',

  // Teal for health metrics
  teal: '#00BCD4',
  tealLight: '#80DEEA',
  tealPale: '#E0F7FA',

  // Green for progress
  green: '#4CAF50',
  greenLight: '#A5D6A7',
  greenPale: '#E8F5E9',

  // Amber for warnings
  amber: '#FFC107',
  amberLight: '#FFE082',
  amberPale: '#FFF8E1',

  // Semantic
  error: '#F44336',
  errorLight: '#FFCDD2',
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',

  // Neutral
  white: '#FFFFFF',
  black: '#000000',
  background: '#FDF6FF',
  surface: '#FFFFFF',
  surfaceVariant: '#F5EEF8',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#5C5C7B',
  textTertiary: '#9E9EB8',
  textOnPrimary: '#FFFFFF',
  textOnDark: '#FFFFFF',

  // Borders
  border: '#E8E8F0',
  borderLight: '#F0EFF5',
  divider: '#EEEEEE',

  // Dark mode
  darkBackground: '#0D0D1A',
  darkSurface: '#1A1A2E',
  darkSurfaceVariant: '#252540',
  darkBorder: '#2E2E4A',
  darkTextPrimary: '#F8F8FF',
  darkTextSecondary: '#B8B8D0',

  // Gradients (for use with LinearGradient)
  gradientPrimary: ['#FF6BB5', '#E91E8C'] as string[],
  gradientSecondary: ['#CE93D8', '#9C27B0'] as string[],
  gradientWarm: ['#FF8A65', '#FF7043'] as string[],
  gradientCool: ['#80DEEA', '#00BCD4'] as string[],
  gradientSunset: ['#FFB74D', '#E91E8C'] as string[],
  gradientPastel: ['#F8BBD9', '#E1BEE7'] as string[],
  gradientHero: ['#FF6BB5', '#9C27B0', '#673AB7'] as string[],
};

export const Typography = {
  fontFamily: {
    regular: Platform.OS === 'ios' ? 'System' : 'Roboto',
    medium: Platform.OS === 'ios' ? 'System' : 'Roboto',
    bold: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },

  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
    '6xl': 42,
  },

  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
    black: '900' as const,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
    loose: 2,
  },
};

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
  '6xl': 80,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
};

export const Shadows = {
  sm: Platform.select({
    ios: {
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
    },
    android: { elevation: 2 },
  }),
  md: Platform.select({
    ios: {
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
    },
    android: { elevation: 4 },
  }),
  lg: Platform.select({
    ios: {
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 16,
    },
    android: { elevation: 8 },
  }),
  xl: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.2,
      shadowRadius: 24,
    },
    android: { elevation: 12 },
  }),
};

export const Animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
    verySlow: 600,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

export const Theme = {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Animation,
};

export type ThemeType = typeof Theme;
export default Theme;
