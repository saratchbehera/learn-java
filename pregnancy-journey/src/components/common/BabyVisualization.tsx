import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, BorderRadius, Spacing } from '../../theme';
import { babySizeByWeek } from '../../data/pregnancyData';

interface BabyVisualizationProps {
  week: number;
  compact?: boolean;
}

const fetusByWeek: Record<number, string> = {
  4: '🌱', 5: '🌿', 6: '🫘', 7: '🫐', 8: '🍇',
  9: '🍒', 10: '🍓', 11: '🌰', 12: '🍋',
  13: '🍑', 14: '🍋', 15: '🍎', 16: '🥑',
  17: '🍐', 18: '🫑', 19: '🥭', 20: '🍌',
  21: '🍎', 22: '🥥', 23: '🍊', 24: '🌽',
  25: '🥦', 26: '🌿', 27: '🥬', 28: '🍆',
  29: '🍠', 30: '🥬', 31: '🥥', 32: '🥔',
  33: '🍍', 34: '🍈', 35: '🍈', 36: '🥬',
  37: '🌿', 38: '🌱', 39: '🍉', 40: '🍉',
};

const babyEmoji: Record<number, string> = {
  4: '👶🏻', 5: '👶🏻', 6: '👶🏻', 7: '👶🏻', 8: '👶🏻',
  9: '👶🏻', 10: '👶🏻', 11: '👶🏻', 12: '🧒',
  13: '🧒', 14: '🧒', 15: '🧒', 16: '🧒',
  17: '👶', 18: '👶', 19: '👶', 20: '👶',
  21: '👶', 22: '👶', 23: '👶', 24: '👶',
  25: '👶', 26: '👶', 27: '👶', 28: '👶',
  29: '👶', 30: '👶', 31: '👶', 32: '👶',
  33: '👶', 34: '👶', 35: '👶', 36: '👶',
  37: '👶', 38: '👶', 39: '👶', 40: '👶',
};

export const BabyVisualization: React.FC<BabyVisualizationProps> = ({
  week,
  compact = false,
}) => {
  const size = babySizeByWeek[week] || babySizeByWeek[4];
  const fruit = fetusByWeek[week] || '👶';
  const baby = babyEmoji[week] || '👶';

  if (compact) {
    return (
      <View style={styles.compact}>
        <Text style={styles.compactEmoji}>{baby}</Text>
        <View>
          <Text style={styles.compactWeek}>Week {week}</Text>
          <Text style={styles.compactSize}>{size.fruitComparison}</Text>
        </View>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#FFF0F5', '#F5E6FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Baby figure */}
      <View style={styles.babyContainer}>
        <Text style={styles.babyEmoji}>{baby}</Text>
        <View style={styles.glowRing} />
      </View>

      {/* Size info */}
      <View style={styles.sizeInfo}>
        <View style={styles.fruitBadge}>
          <Text style={styles.fruitEmoji}>{fruit}</Text>
          <Text style={styles.fruitLabel}>{size.fruitComparison}</Text>
        </View>

        <View style={styles.measurements}>
          <View style={styles.measurement}>
            <Text style={styles.measurementValue}>{size.weightGrams >= 1000
              ? `${(size.weightGrams / 1000).toFixed(1)}kg`
              : `${size.weightGrams}g`}</Text>
            <Text style={styles.measurementLabel}>Weight</Text>
          </View>
          <View style={styles.measurementDivider} />
          <View style={styles.measurement}>
            <Text style={styles.measurementValue}>{size.heightCm}cm</Text>
            <Text style={styles.measurementLabel}>Length</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.xl,
    alignItems: 'center',
  },
  babyContainer: {
    position: 'relative',
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  babyEmoji: {
    fontSize: 80,
    zIndex: 2,
  },
  glowRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: Colors.primaryPale,
    opacity: 0.6,
    zIndex: 1,
  },
  sizeInfo: {
    alignItems: 'center',
    width: '100%',
  },
  fruitBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  fruitEmoji: {
    fontSize: 20,
    marginRight: Spacing.xs,
  },
  fruitLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textPrimary,
  },
  measurements: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    width: '100%',
    justifyContent: 'center',
  },
  measurement: {
    alignItems: 'center',
    flex: 1,
  },
  measurementValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  measurementLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  measurementDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  compact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  compactEmoji: {
    fontSize: 36,
  },
  compactWeek: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  compactSize: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
  },
});

export default BabyVisualization;
