import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, BorderRadius, Spacing } from '../../theme';

interface PremiumButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
  icon,
  fullWidth = false,
}) => {
  const sizeStyles = {
    sm: { paddingVertical: Spacing.xs, paddingHorizontal: Spacing.md, borderRadius: BorderRadius.md },
    md: { paddingVertical: Spacing.sm + 4, paddingHorizontal: Spacing.xl, borderRadius: BorderRadius.lg },
    lg: { paddingVertical: Spacing.md + 2, paddingHorizontal: Spacing['2xl'], borderRadius: BorderRadius.xl },
  };

  const textSizeStyles: Record<string, TextStyle> = {
    sm: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.semiBold },
    md: { fontSize: Typography.fontSize.md, fontWeight: Typography.fontWeight.semiBold },
    lg: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold },
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || isLoading}
        activeOpacity={0.85}
        style={[fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={disabled ? [Colors.textTertiary, Colors.textTertiary] : [Colors.primaryLight, Colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.base, sizeStyles[size]]}
        >
          {isLoading ? (
            <ActivityIndicator color={Colors.white} size="small" />
          ) : (
            <View style={styles.row}>
              {icon && <View style={styles.iconWrapper}>{icon}</View>}
              <Text style={[styles.primaryText, textSizeStyles[size], textStyle]}>{title}</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const variantStyles: Record<string, ViewStyle> = {
    secondary: { backgroundColor: Colors.secondaryPale, borderWidth: 0 },
    outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: Colors.primary },
    ghost: { backgroundColor: 'transparent', borderWidth: 0 },
    danger: { backgroundColor: Colors.errorLight, borderWidth: 0 },
  };

  const variantTextColors: Record<string, string> = {
    secondary: Colors.secondary,
    outline: Colors.primary,
    ghost: Colors.primary,
    danger: Colors.error,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.75}
      style={[
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        disabled && styles.disabled,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={variantTextColors[variant]} size="small" />
      ) : (
        <View style={styles.row}>
          {icon && <View style={styles.iconWrapper}>{icon}</View>}
          <Text style={[styles.text, textSizeStyles[size], { color: variantTextColors[variant] }, textStyle]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: Colors.white,
    letterSpacing: 0.3,
  },
  text: {
    letterSpacing: 0.3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    marginRight: 8,
  },
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
});

export default PremiumButton;
