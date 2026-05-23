import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Modal, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { useTrackingStore } from '../../store/trackingStore';
import { calculatePregnancyProgress } from '../../utils/pregnancy';
import { pregnancyProblems } from '../../data/pregnancyData';
import { Problem } from '../../types';
import GradientCard from '../../components/common/GradientCard';

type TrackerTab = 'overview' | 'kick' | 'contractions' | 'bp' | 'sleep' | 'weight';

export const MotherCareScreen: React.FC = () => {
  const { user } = useAuthStore();
  const progress = user?.due_date ? calculatePregnancyProgress(user.due_date) : null;
  const {
    activeKickSession, startKickSession, recordKick, endKickSession,
    kickCounts, bpEntries, logBloodPressure,
    activeContractionSession, startContraction, stopContraction, contractions, clearContractions,
    sleepEntries, logSleep, weightEntries, logWeight,
  } = useTrackingStore();

  const [activeTab, setActiveTab] = useState<TrackerTab>('overview');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  // BP form state
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');

  // Weight form state
  const [weightVal, setWeightVal] = useState('');

  const handleStartKick = () => {
    if (!user?.id) return;
    startKickSession(user.id, progress?.currentWeek ?? 1);
  };

  const handleEndKick = async () => {
    if (!user?.id) return;
    await endKickSession(user.id);
  };

  const handleLogBP = () => {
    if (!user?.id || !systolic || !diastolic || !pulse) {
      Alert.alert('Missing fields', 'Please enter all blood pressure values');
      return;
    }
    logBloodPressure(
      parseInt(systolic), parseInt(diastolic), parseInt(pulse), user.id
    );
    setSystolic(''); setDiastolic(''); setPulse('');
    Alert.alert('Logged! ✅', `BP: ${systolic}/${diastolic}, Pulse: ${pulse}`);
  };

  const handleLogWeight = () => {
    if (!user?.id || !weightVal) return;
    logWeight(parseFloat(weightVal), 'kg', user.id, progress?.currentWeek ?? 1);
    setWeightVal('');
    Alert.alert('Logged! ✅', `Weight: ${weightVal} kg`);
  };

  const tabs: { key: TrackerTab; label: string; emoji: string }[] = [
    { key: 'overview', label: 'Problems', emoji: '📋' },
    { key: 'kick', label: 'Kick', emoji: '👟' },
    { key: 'contractions', label: 'Contrax', emoji: '⏱' },
    { key: 'bp', label: 'BP', emoji: '💉' },
    { key: 'sleep', label: 'Sleep', emoji: '😴' },
    { key: 'weight', label: 'Weight', emoji: '⚖️' },
  ];

  const ProblemDetailModal = () => {
    if (!selectedProblem) return null;
    return (
      <Modal
        visible={!!selectedProblem}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedProblem(null)}
      >
        <ScrollView style={styles.modalContainer}>
          <LinearGradient
            colors={[Colors.primaryPale, Colors.secondaryPale]}
            style={styles.modalHeader}
          >
            <TouchableOpacity onPress={() => setSelectedProblem(null)} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{selectedProblem.name}</Text>
            <View style={[styles.severityBadge,
              selectedProblem.severity === 'mild' && styles.mildBadge,
              selectedProblem.severity === 'moderate' && styles.moderateBadge,
              selectedProblem.severity === 'severe' && styles.severeBadge,
            ]}>
              <Text style={styles.severityText}>
                {selectedProblem.severity.toUpperCase()}
              </Text>
            </View>
          </LinearGradient>
          <View style={styles.modalContent}>
            <InfoSection title="Why It Happens" icon="🔍" content={selectedProblem.whyItHappens} />
            <InfoSection title="Safe Solution" icon="✅" content={selectedProblem.safeSolution} />
            <InfoSection title="Prevention" icon="🛡️" content={selectedProblem.prevention} />
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🌿 Home Remedies</Text>
              {selectedProblem.homeRemedies.map((r, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Text style={styles.bullet}>🌿</Text>
                  <Text style={styles.bulletText}>{r}</Text>
                </View>
              ))}
            </View>
            <GradientCard colors={[Colors.errorLight, '#FFCDD2']} style={styles.doctorCard}>
              <Text style={styles.doctorTitle}>⚠️ When to See a Doctor</Text>
              <Text style={styles.doctorText}>{selectedProblem.whenToSeeDoctor}</Text>
            </GradientCard>
            <GradientCard colors={[Colors.amberPale, Colors.amberLight]} style={styles.disclaimerCard}>
              <Text style={styles.disclaimerText}>
                ⚠️ Medical Disclaimer: This app does not replace professional medical advice.
                Always consult your healthcare provider for medical concerns.
              </Text>
            </GradientCard>
          </View>
        </ScrollView>
      </Modal>
    );
  };

  const InfoSection = ({ title, icon, content }: { title: string; icon: string; content: string }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{icon} {title}</Text>
      <Text style={styles.bodyText}>{content}</Text>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View>
            <Text style={styles.tabSectionTitle}>Common Pregnancy Problems</Text>
            <Text style={styles.tabSubtitle}>Tap any problem to see causes, solutions & home remedies</Text>
            {pregnancyProblems.map((problem, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setSelectedProblem(problem)}
                style={styles.problemCard}
                activeOpacity={0.85}
              >
                <View style={styles.problemCardLeft}>
                  <Text style={styles.problemCardTitle}>{problem.name}</Text>
                  <Text style={styles.problemCardPreview} numberOfLines={2}>
                    {problem.safeSolution}
                  </Text>
                </View>
                <View style={styles.problemCardRight}>
                  <View style={[
                    styles.severityDot,
                    problem.severity === 'mild' && { backgroundColor: Colors.green },
                    problem.severity === 'moderate' && { backgroundColor: Colors.warning },
                    problem.severity === 'severe' && { backgroundColor: Colors.error },
                  ]} />
                  <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );

      case 'kick':
        return (
          <View style={styles.trackerSection}>
            <Text style={styles.tabSectionTitle}>Kick Counter</Text>
            <Text style={styles.tabSubtitle}>Count 10 kicks within 2 hours daily (from week 28)</Text>

            {activeKickSession ? (
              <GradientCard colors={[Colors.greenPale, '#A5D6A7']} style={styles.activeSession}>
                <Text style={styles.sessionLabel}>Session Active ✅</Text>
                <Text style={styles.kickCount}>{activeKickSession.count}</Text>
                <Text style={styles.kickCountLabel}>kicks recorded</Text>
                <View style={styles.kickBtnRow}>
                  <TouchableOpacity onPress={recordKick} style={styles.kickBtn}>
                    <LinearGradient colors={[Colors.green, '#2E7D32']} style={styles.kickBtnGradient}>
                      <Text style={styles.kickBtnText}>👟 Kick!</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleEndKick} style={styles.endSessionBtn}>
                    <Text style={styles.endSessionText}>End Session</Text>
                  </TouchableOpacity>
                </View>
                {activeKickSession.count >= 10 && (
                  <Text style={styles.goalReached}>🎉 Goal reached! 10 kicks recorded</Text>
                )}
              </GradientCard>
            ) : (
              <TouchableOpacity onPress={handleStartKick}>
                <GradientCard colors={[Colors.primaryPale, Colors.secondaryPale]} style={styles.startCard}>
                  <Text style={styles.startEmoji}>👟</Text>
                  <Text style={styles.startTitle}>Start Kick Count Session</Text>
                  <Text style={styles.startSub}>Tap the kick button each time you feel movement</Text>
                </GradientCard>
              </TouchableOpacity>
            )}

            {kickCounts.length > 0 && (
              <View>
                <Text style={styles.historyTitle}>Recent Sessions</Text>
                {kickCounts.slice(0, 5).map((k, i) => (
                  <View key={i} style={styles.historyRow}>
                    <Text style={styles.historyDate}>{k.date}</Text>
                    <Text style={styles.historyValue}>{k.count} kicks</Text>
                    <View style={[styles.statusDot,
                      k.count >= 10 ? { backgroundColor: Colors.green } : { backgroundColor: Colors.warning }
                    ]} />
                  </View>
                ))}
              </View>
            )}
          </View>
        );

      case 'contractions':
        return (
          <View style={styles.trackerSection}>
            <Text style={styles.tabSectionTitle}>Contraction Timer</Text>
            <Text style={styles.tabSubtitle}>Track contraction duration and interval</Text>

            <GradientCard
              colors={activeContractionSession
                ? ['#FFCCBC', '#FF8A65']
                : [Colors.primaryPale, Colors.secondaryPale]}
              style={styles.contractionCard}
            >
              {activeContractionSession ? (
                <>
                  <Text style={styles.contractionActive}>🔴 Contraction Active</Text>
                  <Text style={styles.contractionTime}>
                    {Math.round((Date.now() - new Date(activeContractionSession.startTime).getTime()) / 1000)}s
                  </Text>
                  <View style={styles.intensityRow}>
                    {(['mild', 'moderate', 'strong'] as const).map(intensity => (
                      <TouchableOpacity
                        key={intensity}
                        onPress={() => stopContraction(intensity)}
                        style={styles.intensityBtn}
                      >
                        <LinearGradient
                          colors={intensity === 'mild'
                            ? [Colors.greenPale, Colors.green]
                            : intensity === 'moderate'
                            ? [Colors.amberPale, Colors.amber]
                            : [Colors.errorLight, Colors.error]}
                          style={styles.intensityBtnGrad}
                        >
                          <Text style={styles.intensityBtnText}>
                            {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : (
                <TouchableOpacity onPress={() => user?.id && startContraction(user.id)}>
                  <Text style={styles.startContractionEmoji}>⏱️</Text>
                  <Text style={styles.startContractionText}>Tap to start timing contraction</Text>
                </TouchableOpacity>
              )}
            </GradientCard>

            {contractions.length > 0 && (
              <>
                <View style={styles.contractionHeader}>
                  <Text style={styles.historyTitle}>Contraction Log</Text>
                  <TouchableOpacity onPress={clearContractions}>
                    <Text style={styles.clearText}>Clear All</Text>
                  </TouchableOpacity>
                </View>
                {contractions.slice(0, 8).map((c, i) => (
                  <View key={i} style={styles.contractionRow}>
                    <Text style={styles.conTime}>{new Date(c.startTime).toLocaleTimeString()}</Text>
                    <Text style={styles.conDur}>{c.duration}s</Text>
                    <Text style={styles.conInterval}>{c.interval ? `${Math.round(c.interval / 60)}m apart` : '—'}</Text>
                    <Text style={styles.conIntensity}>{c.intensity}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        );

      case 'bp':
        return (
          <View style={styles.trackerSection}>
            <Text style={styles.tabSectionTitle}>Blood Pressure Log</Text>
            <GradientCard colors={[Colors.primaryPale, Colors.secondaryPale]} style={styles.bpInputCard}>
              <Text style={styles.inputLabel}>Systolic (mmHg)</Text>
              <View style={styles.bpInput}>
                <Ionicons name="trending-up" size={18} color={Colors.primary} />
                <View style={styles.bpTextInput}>
                  <Text style={styles.bpPlaceholder}>{systolic || 'e.g. 120'}</Text>
                </View>
              </View>
              <Text style={styles.inputLabel}>Diastolic (mmHg)</Text>
              <View style={styles.bpInput}>
                <Ionicons name="trending-down" size={18} color={Colors.secondary} />
                <View style={styles.bpTextInput}>
                  <Text style={styles.bpPlaceholder}>{diastolic || 'e.g. 80'}</Text>
                </View>
              </View>
              <Text style={styles.inputLabel}>Pulse (bpm)</Text>
              <View style={styles.bpInput}>
                <Ionicons name="heart" size={18} color={Colors.error} />
                <View style={styles.bpTextInput}>
                  <Text style={styles.bpPlaceholder}>{pulse || 'e.g. 72'}</Text>
                </View>
              </View>
              <Text style={styles.bpNote}>Use your blood pressure monitor to get readings, then record them here</Text>
            </GradientCard>

            {bpEntries.length > 0 && (
              <View>
                <Text style={styles.historyTitle}>BP History</Text>
                {bpEntries.slice(0, 5).map((bp, i) => (
                  <View key={i} style={styles.bpHistoryRow}>
                    <Text style={styles.bpHistoryDate}>{bp.date}</Text>
                    <Text style={styles.bpHistoryValue}>{bp.systolic}/{bp.diastolic}</Text>
                    <Text style={styles.bpHistoryPulse}>❤️ {bp.pulse}</Text>
                    <View style={[styles.bpStatusDot,
                      bp.systolic <= 130 && bp.diastolic <= 85
                        ? { backgroundColor: Colors.green }
                        : { backgroundColor: Colors.error }
                    ]} />
                  </View>
                ))}
              </View>
            )}
          </View>
        );

      case 'sleep':
        return (
          <View style={styles.trackerSection}>
            <Text style={styles.tabSectionTitle}>Sleep Tracker</Text>
            <GradientCard colors={['#E3F2FD', '#BBDEFB']} style={styles.sleepTipsCard}>
              <Text style={styles.sleepTipsTitle}>💤 Sleep Tips for Pregnancy</Text>
              {[
                'Sleep on your left side to improve blood flow',
                'Use a pregnancy pillow for support',
                'Keep bedroom cool (65-68°F / 18-20°C)',
                'Avoid screens 1 hour before bed',
                'Limit fluids 2 hours before bedtime',
              ].map((tip, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Text style={styles.bullet}>🌙</Text>
                  <Text style={styles.bulletText}>{tip}</Text>
                </View>
              ))}
            </GradientCard>
            {sleepEntries.length > 0 && (
              <View>
                <Text style={styles.historyTitle}>Recent Sleep</Text>
                {sleepEntries.slice(0, 5).map((s, i) => (
                  <View key={i} style={styles.sleepRow}>
                    <Text style={styles.sleepDate}>{s.date}</Text>
                    <Text style={styles.sleepHours}>{s.hoursSlept}h</Text>
                    <Text style={styles.sleepQuality}>{'⭐'.repeat(s.quality)}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );

      case 'weight':
        return (
          <View style={styles.trackerSection}>
            <Text style={styles.tabSectionTitle}>Weight Tracker</Text>
            <GradientCard colors={[Colors.greenPale, '#C8E6C9']} style={styles.weightGuide}>
              <Text style={styles.weightGuideTitle}>📊 Recommended Weight Gain</Text>
              {[
                { bmi: 'Underweight (<18.5)', gain: '28-40 lbs (13-18 kg)' },
                { bmi: 'Normal (18.5-24.9)', gain: '25-35 lbs (11-16 kg)' },
                { bmi: 'Overweight (25-29.9)', gain: '15-25 lbs (7-11 kg)' },
                { bmi: 'Obese (>30)', gain: '11-20 lbs (5-9 kg)' },
              ].map((row, i) => (
                <View key={i} style={styles.weightRow}>
                  <Text style={styles.weightBmi}>{row.bmi}</Text>
                  <Text style={styles.weightGain}>{row.gain}</Text>
                </View>
              ))}
            </GradientCard>
            {weightEntries.length > 0 && (
              <View>
                <Text style={styles.historyTitle}>Weight History</Text>
                {weightEntries.slice(0, 5).map((w, i) => (
                  <View key={i} style={styles.weightHistRow}>
                    <Text style={styles.weightDate}>{w.date}</Text>
                    <Text style={styles.weightValue}>{w.weight} {w.unit}</Text>
                    <Text style={styles.weightWeek}>Week {w.week}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );

      default: return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.primaryLight, Colors.primaryDark]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Mother Care</Text>
        <Text style={styles.headerSubtitle}>Health tracking & wellness guidance</Text>
      </LinearGradient>

      {/* Tab bar */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[styles.tabBtn, activeTab === tab.key && styles.activeTabBtn]}
          >
            <Text style={styles.tabEmoji}>{tab.emoji}</Text>
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.activeTabLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.tabContent}>
          {renderTabContent()}
        </View>
      </ScrollView>

      <ProblemDetailModal />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
  },
  headerTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.white },
  headerSubtitle: { fontSize: Typography.fontSize.base, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  tabBar: { backgroundColor: Colors.white, borderBottomWidth: 1, borderBottomColor: Colors.borderLight, flexGrow: 0 },
  tabBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    minWidth: 70,
  },
  activeTabBtn: { borderBottomColor: Colors.primary },
  tabEmoji: { fontSize: 18 },
  tabLabel: { fontSize: 11, fontWeight: Typography.fontWeight.medium, color: Colors.textTertiary, marginTop: 2 },
  activeTabLabel: { color: Colors.primary, fontWeight: Typography.fontWeight.bold },
  content: { flex: 1 },
  tabContent: { padding: Spacing['2xl'], paddingBottom: Spacing['4xl'] },
  tabSectionTitle: { fontSize: Typography.fontSize.xl, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  tabSubtitle: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginBottom: Spacing.xl },
  problemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  problemCardLeft: { flex: 1 },
  problemCardTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: 4 },
  problemCardPreview: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, lineHeight: 18 },
  problemCardRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  severityDot: { width: 8, height: 8, borderRadius: 4 },
  // Kick counter
  trackerSection: {},
  activeSession: { alignItems: 'center', marginBottom: Spacing.xl },
  sessionLabel: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.green, marginBottom: Spacing.sm },
  kickCount: { fontSize: 72, fontWeight: Typography.fontWeight.black, color: Colors.textPrimary },
  kickCountLabel: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, marginBottom: Spacing.xl },
  kickBtnRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  kickBtn: { flex: 1, borderRadius: BorderRadius.xl, overflow: 'hidden' },
  kickBtnGradient: { paddingVertical: Spacing.md, alignItems: 'center' },
  kickBtnText: { fontSize: Typography.fontSize.xl, fontWeight: Typography.fontWeight.bold, color: Colors.white },
  endSessionBtn: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderRadius: BorderRadius.xl, borderWidth: 2, borderColor: Colors.error },
  endSessionText: { fontSize: Typography.fontSize.base, color: Colors.error, fontWeight: Typography.fontWeight.semiBold },
  goalReached: { fontSize: Typography.fontSize.base, color: Colors.green, fontWeight: Typography.fontWeight.bold, marginTop: Spacing.md },
  startCard: { alignItems: 'center', marginBottom: Spacing.xl },
  startEmoji: { fontSize: 48, marginBottom: Spacing.md },
  startTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  startSub: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, textAlign: 'center' },
  historyTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md, marginTop: Spacing.xl },
  historyRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, backgroundColor: Colors.white, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight },
  historyDate: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  historyValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginRight: Spacing.sm },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  // Contractions
  contractionCard: { alignItems: 'center', marginBottom: Spacing.xl },
  contractionActive: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.error, marginBottom: Spacing.sm },
  contractionTime: { fontSize: 64, fontWeight: Typography.fontWeight.black, color: Colors.textPrimary, marginBottom: Spacing.xl },
  intensityRow: { flexDirection: 'row', gap: Spacing.md },
  intensityBtn: { flex: 1, borderRadius: BorderRadius.lg, overflow: 'hidden' },
  intensityBtnGrad: { paddingVertical: Spacing.sm, alignItems: 'center' },
  intensityBtnText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.bold, color: Colors.white },
  startContractionEmoji: { fontSize: 48, textAlign: 'center', marginBottom: Spacing.sm },
  startContractionText: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textPrimary, textAlign: 'center' },
  contractionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.xl, marginBottom: Spacing.md },
  clearText: { fontSize: Typography.fontSize.sm, color: Colors.error },
  contractionRow: { flexDirection: 'row', padding: Spacing.md, backgroundColor: Colors.white, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, gap: Spacing.md },
  conTime: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  conDur: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  conInterval: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary },
  conIntensity: { fontSize: Typography.fontSize.sm, color: Colors.warning, textTransform: 'capitalize' },
  // BP
  bpInputCard: { marginBottom: Spacing.xl },
  inputLabel: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.semiBold, color: Colors.textSecondary, marginBottom: Spacing.xs },
  bpInput: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  bpTextInput: { flex: 1, backgroundColor: Colors.white, borderRadius: BorderRadius.md, padding: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  bpPlaceholder: { color: Colors.textTertiary, fontSize: Typography.fontSize.base },
  bpNote: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary, marginTop: Spacing.xs, fontStyle: 'italic' },
  bpHistoryRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, backgroundColor: Colors.white, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, gap: Spacing.sm },
  bpHistoryDate: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  bpHistoryValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  bpHistoryPulse: { fontSize: Typography.fontSize.sm, color: Colors.error },
  bpStatusDot: { width: 8, height: 8, borderRadius: 4 },
  // Sleep
  sleepTipsCard: { marginBottom: Spacing.xl },
  sleepTipsTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  sleepRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, backgroundColor: Colors.white, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, gap: Spacing.md },
  sleepDate: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  sleepHours: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  sleepQuality: { fontSize: Typography.fontSize.sm },
  // Weight
  weightGuide: { marginBottom: Spacing.xl },
  weightGuideTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  weightRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.xs },
  weightBmi: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  weightGain: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.semiBold, color: Colors.green },
  weightHistRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, backgroundColor: Colors.white, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, gap: Spacing.md },
  weightDate: { flex: 1, fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  weightValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  weightWeek: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary },
  // Modal
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: { paddingTop: 60, paddingBottom: Spacing['2xl'], paddingHorizontal: Spacing['2xl'], alignItems: 'center' },
  closeBtn: { position: 'absolute', top: 60, right: Spacing['2xl'], width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center' },
  modalTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.textPrimary, textAlign: 'center', marginBottom: Spacing.sm },
  severityBadge: { paddingHorizontal: Spacing.md, paddingVertical: 4, borderRadius: BorderRadius.full },
  mildBadge: { backgroundColor: Colors.greenPale },
  moderateBadge: { backgroundColor: Colors.amberPale },
  severeBadge: { backgroundColor: Colors.errorLight },
  severityText: { fontSize: Typography.fontSize.xs, fontWeight: Typography.fontWeight.bold, color: Colors.textSecondary },
  modalContent: { padding: Spacing['2xl'] },
  section: { marginBottom: Spacing.xl },
  sectionTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  bodyText: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 24 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs, marginBottom: Spacing.xs },
  bullet: { fontSize: 14, marginTop: 2 },
  bulletText: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 22 },
  doctorCard: { marginBottom: Spacing.md },
  doctorTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.error, marginBottom: Spacing.xs },
  doctorText: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 22 },
  disclaimerCard: {},
  disclaimerText: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 20 },
});

export default MotherCareScreen;
