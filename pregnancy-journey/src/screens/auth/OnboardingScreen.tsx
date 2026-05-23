import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import PremiumButton from '../../components/common/PremiumButton';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    emoji: '🤱',
    title: 'Your Pregnancy,\nBeautifully Tracked',
    subtitle: 'Day-by-day baby development, mother wellness tracking, and personalized insights.',
    colors: [Colors.primaryLight, Colors.primary] as string[],
  },
  {
    id: '2',
    emoji: '👶',
    title: 'Watch Your Baby\nGrow Daily',
    subtitle: 'Scientifically accurate fetal development updates with beautiful visualizations.',
    colors: [Colors.secondaryLight, Colors.secondary] as string[],
  },
  {
    id: '3',
    emoji: '💪',
    title: 'Safe Exercises\nfor Every Stage',
    subtitle: 'Trimester-safe workouts with expert guidance to prepare your body for birth.',
    colors: ['#FF8A65', Colors.accent] as string[],
  },
  {
    id: '4',
    emoji: '📋',
    title: 'Track Health\nMetrics Daily',
    subtitle: 'Weight, water, mood, kicks, blood pressure — all in one beautiful app.',
    colors: [Colors.tealLight, Colors.teal] as string[],
  },
  {
    id: '5',
    emoji: '✨',
    title: 'Ready to Begin\nYour Journey?',
    subtitle: 'Join thousands of mothers who trust Pregnancy Journey as their companion.',
    colors: [Colors.primaryLight, Colors.primaryDark] as string[],
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => onComplete();

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <LinearGradient
            colors={item.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.slide}
          >
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />

            <View style={styles.emojiContainer}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </LinearGradient>
        )}
      />

      {/* Bottom controls */}
      <View style={styles.controls}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, i) => {
            const opacity = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            const dotWidth = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={i}
                style={[styles.dot, { opacity, width: dotWidth }]}
              />
            );
          })}
        </View>

        <View style={styles.buttonRow}>
          {currentIndex < slides.length - 1 ? (
            <>
              <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
              <PremiumButton
                onPress={handleNext}
                title="Next →"
                style={styles.nextButton}
              />
            </>
          ) : (
            <PremiumButton
              onPress={onComplete}
              title="Get Started ✨"
              style={styles.getStartedButton}
              fullWidth
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  slide: {
    width,
    height: height * 0.82,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['3xl'],
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -80,
    right: -80,
  },
  decorCircle2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    bottom: 60,
    left: -60,
  },
  emojiContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['2xl'],
  },
  emoji: { fontSize: 72 },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.black,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: Spacing.lg,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: Spacing.md,
  },
  controls: {
    flex: 1,
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Spacing['2xl'],
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
  },
  skipButton: {
    padding: Spacing.md,
  },
  skipText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  nextButton: {
    flex: 1,
    marginLeft: Spacing.xl,
  },
  getStartedButton: {
    flex: 1,
  },
});

export default OnboardingScreen;
