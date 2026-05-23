import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BorderRadius, Shadows } from '../../theme';

interface GradientCardProps {
  colors: string[];
  children: React.ReactNode;
  style?: ViewStyle;
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export const GradientCard: React.FC<GradientCardProps> = ({
  colors,
  children,
  style,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
}) => (
  <LinearGradient
    colors={colors as any}
    start={start}
    end={end}
    style={[styles.card, style]}
  >
    {children}
  </LinearGradient>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xl,
    padding: 20,
    ...Shadows.lg,
  },
});

export default GradientCard;
