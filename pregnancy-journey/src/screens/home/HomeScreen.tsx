import React, { useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  RefreshControl, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { useTrackingStore } from '../../store/trackingStore';
import { calculatePregnancyProgress } from '../../utils/pregnancy';
import { babySizeByWeek, dailyInsights } from '../../data/pregnancyData';
import BabyVisualization from '../../components/common/BabyVisualization';
import ProgressRing from '../../components/common/ProgressRing';
import GradientCard from '../../components/common/GradientCard';

const { width } = Dimensions.get('window');

const MOODS = [
  { emoji: '😊', label: 'Happy', value: 'happy' as const },
  { emoji: '🤗', label: 'Excited', value: 'excited' as const },
  { emoji: '😌', label: 'Calm', value: 'calm' as const },
  { emoji: '😟', label: 'Anxious', value: 'anxious' as const },
  { emoji: '😴', label: 'Tired', value: 'tired' as const },
  { emoji: '🤢', label: 'Nauseous', value: 'nauseous' as const },
];

const WATER_AMOUNTS = [150, 250, 350, 500];

export const HomeScreen: React.FC = () => {
  const { user } = useAuthStore();
  const {
    todayWaterMl, waterGoalMl, logWater, fetchTodayWater,
    logMood, moodEntries,
  } = useTrackingStore();

  const [refreshing, setRefreshing] = React.useState(false);
  const [dailyInsight] = React.useState(
    () => dailyInsights[Math.floor(Math.random() * dailyInsights.length)]
  );

  const progress = user?.due_date
    ? calculatePregnancyProgress(user.due_date)
    : null;

  const currentWeek = progress?.currentWeek ?? 1;
  const babySize = babySizeByWeek[currentWeek] || babySizeByWeek[4];

  useEffect(() => {
    if (user?.id) {
      fetchTodayWater(user.id);
    }
  }, [user?.id]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (user?.id) await fetchTodayWater(user.id);
    setRefreshing(false);
  }, [user?.id]);

  const handleWaterLog = (amount: number) => {
    if (user?.id) logWater(amount, user.id);
  };

  const handleMoodLog = (mood: typeof MOODS[number]['value']) => {
    if (user?.id) logMood(mood, undefined, user.id);
  };

  const todayMood = moodEntries[0];
  const waterPercent = Math.min((todayWaterMl / waterGoalMl) * 100, 100);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
    >
      {/* Hero header */}
      <LinearGradient
        colors={Colors.gradientHero as any}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.heroDecor1} />
        <View style={styles.heroDecor2} />

        <View style={styles.heroTopRow}>
          <View>
            <Text style={styles.greetingText}>{greeting()}, {user?.name?.split(' ')[0] || 'Mama'} 👋</Text>
            <Text style={styles.dateText}>{format(new Date(), 'EEEE, MMMM d')}</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Ionicons name="notifications" size={22} color={Colors.white} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Week/progress info */}
        {progress && (
          <View style={styles.progressRow}>
            <ProgressRing
              progress={progress.percentComplete}
              size={110}
              strokeWidth={10}
              label={`Wk ${currentWeek}`}
              sublabel="of 40"
              gradientColors={['rgba(255,255,255,0.8)', Colors.white]}
            />
            <View style={styles.progressInfo}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{progress.daysRemaining}</Text>
                <Text style={styles.statLabel}>Days Left</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{progress.trimester}</Text>
                <Text style={styles.statLabel}>Trimester</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{Math.round(progress.percentComplete)}%</Text>
                <Text style={styles.statLabel}>Complete</Text>
              </View>
            </View>
          </View>
        )}
      </LinearGradient>

      <View style={styles.content}>
        {/* Baby this week */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Baby This Week</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See Details →</Text>
            </TouchableOpacity>
          </View>
          <BabyVisualization week={currentWeek} />
        </View>

        {/* Daily insight */}
        <GradientCard
          colors={['#FFF9C4', '#FFF3E0']}
          style={styles.insightCard}
        >
          <View style={styles.insightHeader}>
            <Text style={styles.insightIcon}>💡</Text>
            <Text style={styles.insightTitle}>Today's Insight</Text>
          </View>
          <Text style={styles.insightText}>{dailyInsight}</Text>
        </GradientCard>

        {/* Quick trackers row */}
        <Text style={[styles.sectionTitle, { marginBottom: Spacing.md }]}>Today's Trackers</Text>
        <View style={styles.trackerRow}>
          {/* Water tracker */}
          <GradientCard colors={[Colors.tealPale, '#E0F2F1']} style={styles.trackerCard}>
            <View style={styles.trackerHeader}>
              <Text style={styles.trackerIcon}>💧</Text>
              <Text style={styles.trackerLabel}>Water</Text>
            </View>
            <Text style={styles.trackerValue}>
              {todayWaterMl >= 1000
                ? `${(todayWaterMl / 1000).toFixed(1)}L`
                : `${todayWaterMl}ml`}
            </Text>
            <Text style={styles.trackerGoal}>Goal: {waterGoalMl / 1000}L</Text>
            {/* Progress bar */}
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${waterPercent}%` as any, backgroundColor: Colors.teal }]} />
            </View>
          </GradientCard>

          {/* Mood tracker */}
          <GradientCard colors={[Colors.secondaryPale, '#F8EAF6']} style={styles.trackerCard}>
            <View style={styles.trackerHeader}>
              <Text style={styles.trackerIcon}>🌸</Text>
              <Text style={styles.trackerLabel}>Mood</Text>
            </View>
            <Text style={styles.trackerValue}>
              {todayMood
                ? MOODS.find(m => m.value === todayMood.mood)?.emoji ?? '🌸'
                : '—'}
            </Text>
            <Text style={styles.trackerGoal}>
              {todayMood
                ? MOODS.find(m => m.value === todayMood.mood)?.label
                : 'Tap to log'}
            </Text>
          </GradientCard>
        </View>

        {/* Water quick add */}
        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>Add Water 💧</Text>
          <View style={styles.waterBtnRow}>
            {WATER_AMOUNTS.map(amount => (
              <TouchableOpacity
                key={amount}
                onPress={() => handleWaterLog(amount)}
                style={styles.waterBtn}
              >
                <LinearGradient
                  colors={[Colors.tealLight, Colors.teal]}
                  style={styles.waterBtnGradient}
                >
                  <Text style={styles.waterBtnText}>{amount}ml</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Mood logger */}
        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>How are you feeling? 🌸</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.moodRow}>
              {MOODS.map(m => (
                <TouchableOpacity
                  key={m.value}
                  onPress={() => handleMoodLog(m.value)}
                  style={[
                    styles.moodChip,
                    todayMood?.mood === m.value && styles.activeMoodChip,
                  ]}
                >
                  <Text style={styles.moodEmoji}>{m.emoji}</Text>
                  <Text style={[
                    styles.moodLabel,
                    todayMood?.mood === m.value && styles.activeMoodLabel,
                  ]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Quick actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            {[
              { emoji: '👟', label: 'Kick Counter', colors: [Colors.primaryPale, '#FFE0EF'] },
              { emoji: '⏱️', label: 'Contractions', colors: [Colors.amberPale, '#FFF3CD'] },
              { emoji: '📅', label: 'Appointment', colors: [Colors.tealPale, '#E0F7FA'] },
              { emoji: '📓', label: 'Journal', colors: [Colors.greenPale, '#E8F5E9'] },
              { emoji: '🛍️', label: 'Hospital Bag', colors: [Colors.secondaryPale, '#F3E5F5'] },
              { emoji: '📊', label: 'Weight Log', colors: [Colors.accentLight, '#FBE9E7'] },
            ].map(action => (
              <TouchableOpacity key={action.label} style={styles.actionCard}>
                <LinearGradient colors={action.colors as any} style={styles.actionGradient}>
                  <Text style={styles.actionEmoji}>{action.emoji}</Text>
                </LinearGradient>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Medical disclaimer */}
        <View style={styles.disclaimer}>
          <Ionicons name="information-circle" size={14} color={Colors.textTertiary} />
          <Text style={styles.disclaimerText}>
            This app provides educational information only. Always consult your healthcare provider.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: {
    paddingTop: 60,
    paddingBottom: Spacing['2xl'],
    paddingHorizontal: Spacing['2xl'],
    overflow: 'hidden',
    position: 'relative',
  },
  heroDecor1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -60,
  },
  heroDecor2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: 0,
    left: -40,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
    zIndex: 1,
  },
  greetingText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  dateText: {
    fontSize: Typography.fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.amber,
    position: 'absolute',
    top: 8,
    right: 8,
    borderWidth: 1,
    borderColor: Colors.white,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
    zIndex: 1,
  },
  progressInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.black,
    color: Colors.white,
  },
  statLabel: {
    fontSize: Typography.fontSize.xs,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  content: { padding: Spacing['2xl'] },
  section: { marginBottom: Spacing.xl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  subSectionTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  insightCard: { marginBottom: Spacing.xl },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  insightIcon: { fontSize: 20 },
  insightTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  insightText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  trackerRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  trackerCard: {
    flex: 1,
    padding: Spacing.md,
  },
  trackerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  trackerIcon: { fontSize: 18 },
  trackerLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.textSecondary,
  },
  trackerValue: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.black,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  trackerGoal: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    marginBottom: Spacing.xs,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  waterBtnRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  waterBtn: { flex: 1, borderRadius: BorderRadius.lg, overflow: 'hidden' },
  waterBtnGradient: {
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
  },
  waterBtnText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  moodRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: 4,
  },
  moodChip: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xl,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    minWidth: 72,
  },
  activeMoodChip: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryPale,
  },
  moodEmoji: { fontSize: 26, marginBottom: 4 },
  moodLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  activeMoodLabel: { color: Colors.primary },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  actionCard: {
    width: (width - Spacing['2xl'] * 2 - Spacing.md * 2) / 3,
    alignItems: 'center',
  },
  actionGradient: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  actionEmoji: { fontSize: 28 },
  actionLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
    textAlign: 'center',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing['3xl'],
  },
  disclaimerText: {
    flex: 1,
    fontSize: Typography.fontSize.xs,
    color: Colors.textTertiary,
    lineHeight: 18,
  },
});

export default HomeScreen;
