import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { calculatePregnancyProgress } from '../../utils/pregnancy';
import { weeklyDevelopmentData, babySizeByWeek, monthlyData } from '../../data/pregnancyData';
import BabyVisualization from '../../components/common/BabyVisualization';
import GradientCard from '../../components/common/GradientCard';

const { width } = Dimensions.get('window');
type ViewMode = 'week' | 'month';

export const BabyDevelopmentScreen: React.FC = () => {
  const { user } = useAuthStore();
  const progress = user?.due_date ? calculatePregnancyProgress(user.due_date) : null;
  const currentWeek = progress?.currentWeek ?? 1;

  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const [selectedMonth, setSelectedMonth] = useState(Math.ceil(currentWeek / 4));
  const [expandedSection, setExpandedSection] = useState<string | null>('overview');

  const weekData = weeklyDevelopmentData[selectedWeek];
  const monthInfo = monthlyData[selectedMonth - 1];

  const toggleSection = (key: string) => {
    setExpandedSection(prev => prev === key ? null : key);
  };

  const SectionCard = ({
    title, icon, children, sectionKey,
  }: {
    title: string; icon: string; children: React.ReactNode; sectionKey: string;
  }) => {
    const isExpanded = expandedSection === sectionKey;
    return (
      <TouchableOpacity
        onPress={() => toggleSection(sectionKey)}
        style={styles.sectionCard}
        activeOpacity={0.9}
      >
        <View style={styles.sectionCardHeader}>
          <View style={styles.sectionCardLeft}>
            <Text style={styles.sectionCardIcon}>{icon}</Text>
            <Text style={styles.sectionCardTitle}>{title}</Text>
          </View>
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={Colors.textTertiary}
          />
        </View>
        {isExpanded && <View style={styles.sectionCardContent}>{children}</View>}
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.secondaryLight, Colors.secondary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Baby Development</Text>
        <Text style={styles.headerSubtitle}>
          {progress
            ? `You're in Week ${currentWeek} · ${progress.daysRemaining} days to go`
            : 'Your complete pregnancy guide'}
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* View mode toggle */}
        <View style={styles.toggleRow}>
          {(['week', 'month'] as ViewMode[]).map(mode => (
            <TouchableOpacity
              key={mode}
              onPress={() => setViewMode(mode)}
              style={[styles.toggleBtn, viewMode === mode && styles.activeToggleBtn]}
            >
              <Text style={[styles.toggleText, viewMode === mode && styles.activeToggleText]}>
                By {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {viewMode === 'week' ? (
          <>
            {/* Week selector */}
            <Text style={styles.pickerLabel}>Select Week</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroller}>
              {Array.from({ length: 40 }, (_, i) => i + 1).map(w => (
                <TouchableOpacity
                  key={w}
                  onPress={() => setSelectedWeek(w)}
                  style={[styles.weekChip, selectedWeek === w && styles.activeWeekChip]}
                >
                  {w === currentWeek && (
                    <View style={styles.currentWeekDot} />
                  )}
                  <Text style={[styles.weekChipText, selectedWeek === w && styles.activeWeekChipText]}>
                    {w}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Baby visualization */}
            <View style={styles.vizSection}>
              <BabyVisualization week={selectedWeek} />
              {selectedWeek === currentWeek && (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentBadgeText}>📍 You are here</Text>
                </View>
              )}
            </View>

            {weekData ? (
              <>
                {/* Overview */}
                <SectionCard title="Week Overview" icon="🌟" sectionKey="overview">
                  <Text style={styles.bodyText}>{weekData.weekOverview}</Text>
                </SectionCard>

                {/* Baby development */}
                <SectionCard title="Baby's Development" icon="👶" sectionKey="baby">
                  <Text style={styles.bodyText}>{weekData.babyDevelopment}</Text>
                  {weekData.keyMilestones.length > 0 && (
                    <>
                      <Text style={styles.subHeading}>Key Milestones</Text>
                      {weekData.keyMilestones.map((m, i) => (
                        <View key={i} style={styles.bulletRow}>
                          <Text style={styles.bullet}>✨</Text>
                          <Text style={styles.bulletText}>{m}</Text>
                        </View>
                      ))}
                    </>
                  )}
                </SectionCard>

                {/* Mother's body */}
                <SectionCard title="Your Body Changes" icon="🌸" sectionKey="mother">
                  <Text style={styles.bodyText}>{weekData.motherBodyChanges}</Text>
                  {weekData.symptoms.length > 0 && (
                    <>
                      <Text style={styles.subHeading}>Common Symptoms</Text>
                      <View style={styles.tagWrap}>
                        {weekData.symptoms.map((s, i) => (
                          <View key={i} style={styles.symptomTag}>
                            <Text style={styles.symptomTagText}>{s}</Text>
                          </View>
                        ))}
                      </View>
                    </>
                  )}
                </SectionCard>

                {/* Common problems */}
                <SectionCard title="Common Problems & Solutions" icon="💊" sectionKey="problems">
                  {weekData.commonProblems.map((p, i) => (
                    <View key={i} style={styles.problemCard}>
                      <Text style={styles.problemName}>{p.name}</Text>
                      <Text style={styles.problemWhy}>
                        <Text style={styles.bold}>Why: </Text>{p.whyItHappens}
                      </Text>
                      <Text style={styles.problemSolution}>
                        <Text style={styles.bold}>Solution: </Text>{p.safeSolution}
                      </Text>
                      <Text style={styles.problemDoctor}>
                        <Text style={styles.bold}>⚠️ See Doctor: </Text>{p.whenToSeeDoctor}
                      </Text>
                    </View>
                  ))}
                </SectionCard>

                {/* Food */}
                <SectionCard title="Nutrition This Week" icon="🥗" sectionKey="food">
                  {weekData.foodRecommendations.map((f, i) => (
                    <View key={i} style={styles.foodSection}>
                      <Text style={styles.foodCategory}>{f.category}</Text>
                      <Text style={styles.foodBenefits}>{f.benefits}</Text>
                      <View style={styles.foodList}>
                        {f.foods.map((food, j) => (
                          <View key={j} style={styles.foodChip}>
                            <Text style={styles.foodChipText}>🥦 {food}</Text>
                          </View>
                        ))}
                      </View>
                      {f.avoid.length > 0 && (
                        <Text style={styles.avoidText}>
                          ❌ Avoid: {f.avoid.join(', ')}
                        </Text>
                      )}
                    </View>
                  ))}
                </SectionCard>

                {/* Medical precautions */}
                <SectionCard title="Medical Precautions" icon="🏥" sectionKey="medical">
                  {weekData.medicalPrecautions.map((p, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bullet}>⚕️</Text>
                      <Text style={styles.bulletText}>{p}</Text>
                    </View>
                  ))}
                </SectionCard>

                {/* Doctor tips */}
                <SectionCard title="Doctor Tips" icon="👩‍⚕️" sectionKey="doctortips">
                  {weekData.doctorTips.map((t, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bullet}>💉</Text>
                      <Text style={styles.bulletText}>{t}</Text>
                    </View>
                  ))}
                </SectionCard>

                {/* Emotional guidance */}
                <SectionCard title="Emotional Wellness" icon="💜" sectionKey="emotional">
                  <Text style={styles.bodyText}>{weekData.emotionalGuidance}</Text>
                </SectionCard>

                {/* Sleep */}
                <SectionCard title="Sleep This Week" icon="😴" sectionKey="sleep">
                  <Text style={styles.bodyText}>{weekData.sleepRecommendations}</Text>
                </SectionCard>
              </>
            ) : (
              <GradientCard colors={[Colors.borderLight, Colors.white]} style={styles.noDataCard}>
                <Text style={styles.noDataEmoji}>🌱</Text>
                <Text style={styles.noDataText}>
                  Detailed content for Week {selectedWeek} coming soon!
                </Text>
                <Text style={styles.noDataSub}>
                  Baby's size: {babySizeByWeek[selectedWeek]?.fruitComparison || 'Growing beautifully'} {babySizeByWeek[selectedWeek]?.emoji || '👶'}
                </Text>
              </GradientCard>
            )}
          </>
        ) : (
          <>
            {/* Month selector */}
            <Text style={styles.pickerLabel}>Select Month</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroller}>
              {Array.from({ length: 9 }, (_, i) => i + 1).map(m => (
                <TouchableOpacity
                  key={m}
                  onPress={() => setSelectedMonth(m)}
                  style={[styles.monthChip, selectedMonth === m && styles.activeWeekChip]}
                >
                  <Text style={[styles.weekChipText, selectedMonth === m && styles.activeWeekChipText]}>
                    Month {m}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {monthInfo && (
              <>
                <GradientCard
                  colors={[Colors.primaryPale, Colors.secondaryPale]}
                  style={styles.monthSummaryCard}
                >
                  <Text style={styles.monthTitle}>Month {selectedMonth}</Text>
                  <Text style={styles.monthWeeks}>Weeks {monthInfo.weeks}</Text>
                  <Text style={styles.monthSummary}>{monthInfo.summary}</Text>
                </GradientCard>

                <SectionCard title="Baby Changes" icon="👶" sectionKey="mBaby">
                  <Text style={styles.bodyText}>{monthInfo.babyChanges}</Text>
                </SectionCard>
                <SectionCard title="Your Body Changes" icon="🌸" sectionKey="mMother">
                  <Text style={styles.bodyText}>{monthInfo.motherBodyChanges}</Text>
                </SectionCard>
                <SectionCard title="Major Milestones" icon="🏆" sectionKey="mMile">
                  {monthInfo.majorMilestones.map((m, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bullet}>⭐</Text>
                      <Text style={styles.bulletText}>{m}</Text>
                    </View>
                  ))}
                </SectionCard>
                <SectionCard title="Recommended Tests" icon="🔬" sectionKey="mTests">
                  {monthInfo.recommendedTests.map((t, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bullet}>🧪</Text>
                      <Text style={styles.bulletText}>{t}</Text>
                    </View>
                  ))}
                </SectionCard>
                <SectionCard title="Diet Guidance" icon="🥗" sectionKey="mDiet">
                  <Text style={styles.bodyText}>{monthInfo.dietGuidance}</Text>
                </SectionCard>
                <SectionCard title="Emotional Wellness" icon="💜" sectionKey="mEmotion">
                  <Text style={styles.bodyText}>{monthInfo.emotionalWellness}</Text>
                </SectionCard>
              </>
            )}
          </>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Ionicons name="information-circle" size={14} color={Colors.textTertiary} />
          <Text style={styles.disclaimerText}>
            Information is for educational purposes. Always consult your OB/GYN or midwife.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingBottom: Spacing['2xl'],
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.black,
    color: Colors.white,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.base,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
  },
  content: { padding: Spacing['2xl'] },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: Colors.borderLight,
    borderRadius: BorderRadius.lg,
    padding: 4,
    marginBottom: Spacing.xl,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },
  activeToggleBtn: { backgroundColor: Colors.white },
  toggleText: { fontSize: Typography.fontSize.base, color: Colors.textTertiary, fontWeight: Typography.fontWeight.medium },
  activeToggleText: { color: Colors.primary, fontWeight: Typography.fontWeight.semiBold },
  pickerLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  weekScroller: { marginBottom: Spacing.xl },
  weekChip: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
    position: 'relative',
  },
  monthChip: {
    paddingHorizontal: Spacing.md,
    height: 44,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  activeWeekChip: {
    backgroundColor: Colors.primaryPale,
    borderColor: Colors.primary,
  },
  currentWeekDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    position: 'absolute',
    top: 4,
    right: 4,
  },
  weekChipText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.medium, color: Colors.textSecondary },
  activeWeekChipText: { color: Colors.primary, fontWeight: Typography.fontWeight.bold },
  vizSection: { marginBottom: Spacing.xl, position: 'relative' },
  currentBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs + 2,
    borderRadius: BorderRadius.full,
  },
  currentBadgeText: { fontSize: Typography.fontSize.xs, color: Colors.white, fontWeight: Typography.fontWeight.bold },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  sectionCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
  },
  sectionCardLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  sectionCardIcon: { fontSize: 20 },
  sectionCardTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary },
  sectionCardContent: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.base, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  bodyText: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 24, marginTop: Spacing.sm },
  subHeading: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginTop: Spacing.md, marginBottom: Spacing.xs },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs, marginBottom: Spacing.xs, paddingTop: Spacing.xs },
  bullet: { fontSize: 14, marginTop: 2 },
  bulletText: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 22 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginTop: Spacing.xs },
  symptomTag: { backgroundColor: Colors.primaryPale, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xxs + 2, borderRadius: BorderRadius.full },
  symptomTagText: { fontSize: Typography.fontSize.xs, color: Colors.primary, fontWeight: Typography.fontWeight.medium },
  problemCard: { backgroundColor: Colors.background, borderRadius: BorderRadius.lg, padding: Spacing.md, marginBottom: Spacing.md },
  problemName: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.primary, marginBottom: Spacing.xs },
  problemWhy: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 20, marginBottom: Spacing.xs },
  problemSolution: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 20, marginBottom: Spacing.xs },
  problemDoctor: { fontSize: Typography.fontSize.sm, color: Colors.warning, lineHeight: 20 },
  bold: { fontWeight: Typography.fontWeight.bold },
  foodSection: { marginBottom: Spacing.md },
  foodCategory: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: 4 },
  foodBenefits: { fontSize: Typography.fontSize.sm, color: Colors.green, marginBottom: Spacing.xs },
  foodList: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginBottom: Spacing.xs },
  foodChip: { backgroundColor: Colors.greenPale, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.md },
  foodChipText: { fontSize: Typography.fontSize.xs, color: Colors.green },
  avoidText: { fontSize: Typography.fontSize.xs, color: Colors.error, marginTop: 4 },
  monthSummaryCard: { marginBottom: Spacing.xl },
  monthTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.primary },
  monthWeeks: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginBottom: Spacing.sm },
  monthSummary: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 24 },
  noDataCard: { alignItems: 'center', padding: Spacing['2xl'], marginBottom: Spacing.xl },
  noDataEmoji: { fontSize: 48, marginBottom: Spacing.md },
  noDataText: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xs },
  noDataSub: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, textAlign: 'center' },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, paddingBottom: Spacing['3xl'] },
  disclaimerText: { flex: 1, fontSize: Typography.fontSize.xs, color: Colors.textTertiary, lineHeight: 18 },
});

export default BabyDevelopmentScreen;
