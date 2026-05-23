import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Modal, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { calculatePregnancyProgress } from '../../utils/pregnancy';
import { pregnancyExercises, exercisesByTrimester } from '../../data/exercises';
import { Exercise, ExerciseCategory } from '../../types';
import GradientCard from '../../components/common/GradientCard';

const { width } = Dimensions.get('window');

const CATEGORIES: (ExerciseCategory | 'All')[] = [
  'All', 'Kegel', 'Pelvic Floor', 'Breathing', 'Yoga',
  'Stretching', 'Labor Prep', 'Walking', 'Mobility',
];

const difficultyColors: Record<string, string[]> = {
  Easy: [Colors.greenPale, '#C8E6C9'],
  Moderate: [Colors.amberPale, '#FFE082'],
  Light: [Colors.tealPale, '#B2EBF2'],
};

export const ExercisesScreen: React.FC = () => {
  const { user } = useAuthStore();
  const progress = user?.due_date ? calculatePregnancyProgress(user.due_date) : null;
  const trimester = (progress?.trimester ?? 1) as 1 | 2 | 3;

  const [selectedTrimester, setSelectedTrimester] = useState<1 | 2 | 3 | 'all'>(trimester);
  const [selectedCategory, setSelectedCategory] = useState<ExerciseCategory | 'All'>('All');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = pregnancyExercises.filter(e => {
    const trimFilter =
      selectedTrimester === 'all' || e.trimesterSafe.includes(selectedTrimester as 1|2|3);
    const catFilter = selectedCategory === 'All' || e.category === selectedCategory;
    return trimFilter && catFilter;
  });

  const ExerciseCard = ({ exercise }: { exercise: Exercise }) => (
    <TouchableOpacity
      onPress={() => setSelectedExercise(exercise)}
      style={styles.exerciseCard}
      activeOpacity={0.85}
    >
      <LinearGradient
        colors={(difficultyColors[exercise.difficulty] || [Colors.borderLight, Colors.white]) as any}
        style={styles.exerciseCardGradient}
      >
        <View style={styles.exerciseCardTop}>
          <Text style={styles.exerciseEmoji}>{exercise.imageEmoji}</Text>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{exercise.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.exerciseName}>{exercise.name}</Text>
        <Text style={styles.exerciseDuration}>⏱ {exercise.duration}</Text>
        <View style={styles.exerciseTrimesterRow}>
          {exercise.trimesterSafe.map(t => (
            <View key={t} style={styles.trimesterBadge}>
              <Text style={styles.trimesterBadgeText}>T{t}</Text>
            </View>
          ))}
        </View>
        <View style={styles.exerciseBenefitsPreview}>
          <Text style={styles.benefitsLabel}>Benefits:</Text>
          <Text style={styles.benefitsText} numberOfLines={2}>
            {exercise.benefits.slice(0, 2).join(' · ')}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const ExerciseDetailModal = () => {
    if (!selectedExercise) return null;
    return (
      <Modal
        visible={!!selectedExercise}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedExercise(null)}
      >
        <ScrollView style={styles.modalContainer} showsVerticalScrollIndicator={false}>
          <LinearGradient
            colors={(difficultyColors[selectedExercise.difficulty] || [Colors.borderLight, Colors.white]) as any}
            style={styles.modalHeader}
          >
            <TouchableOpacity
              onPress={() => setSelectedExercise(null)}
              style={styles.modalCloseBtn}
            >
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.modalEmoji}>{selectedExercise.imageEmoji}</Text>
            <Text style={styles.modalTitle}>{selectedExercise.name}</Text>
            <View style={styles.modalMeta}>
              <View style={[styles.difficultyBadge, styles.modalDiffBadge]}>
                <Text style={styles.difficultyText}>{selectedExercise.difficulty}</Text>
              </View>
              <Text style={styles.modalDuration}>⏱ {selectedExercise.duration}</Text>
              {selectedExercise.sets && (
                <Text style={styles.modalDuration}>
                  {selectedExercise.sets} sets × {selectedExercise.reps} reps
                </Text>
              )}
            </View>
          </LinearGradient>

          <View style={styles.modalContent}>
            <Text style={styles.modalDescription}>{selectedExercise.description}</Text>

            {/* Safe for trimesters */}
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>✅ Safe For</Text>
              <View style={styles.trimesterRow}>
                {[1, 2, 3].map(t => {
                  const safe = selectedExercise.trimesterSafe.includes(t as 1|2|3);
                  return (
                    <View
                      key={t}
                      style={[styles.trimesterPill, safe ? styles.trimesterSafe : styles.trimesterUnsafe]}
                    >
                      <Ionicons
                        name={safe ? 'checkmark-circle' : 'close-circle'}
                        size={16}
                        color={safe ? Colors.green : Colors.error}
                      />
                      <Text style={[styles.trimesterPillText, safe ? styles.safeText : styles.unsafeText]}>
                        Trimester {t}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* Target areas */}
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>🎯 Target Areas</Text>
              <View style={styles.tagWrap}>
                {selectedExercise.targetArea.map((a, i) => (
                  <View key={i} style={styles.targetTag}>
                    <Text style={styles.targetTagText}>{a}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Step-by-step */}
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>📋 How To Do It</Text>
              {selectedExercise.steps.map((step, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>

            {/* Benefits */}
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>💚 Benefits</Text>
              {selectedExercise.benefits.map((b, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Text style={styles.bullet}>🌿</Text>
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>

            {/* Precautions */}
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>⚠️ Precautions</Text>
              {selectedExercise.precautions.map((p, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Text style={styles.bullet}>⚠️</Text>
                  <Text style={styles.bulletText}>{p}</Text>
                </View>
              ))}
            </View>

            {/* Safety disclaimer */}
            <GradientCard colors={[Colors.amberPale, Colors.amberLight]} style={styles.safetyCard}>
              <Text style={styles.safetyTitle}>⚠️ Safety First</Text>
              <Text style={styles.safetyText}>
                Always consult your healthcare provider before starting any exercise during pregnancy.
                Stop immediately if you feel pain, dizziness, shortness of breath, or contractions.
              </Text>
            </GradientCard>
          </View>
        </ScrollView>
      </Modal>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#FF8A65', Colors.accent]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Pregnancy Exercises</Text>
        <Text style={styles.headerSubtitle}>
          Safe workouts for every stage of your journey
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* Trimester filter */}
        <Text style={styles.filterLabel}>Filter by Trimester</Text>
        <View style={styles.trimesterFilterRow}>
          {(['all', 1, 2, 3] as const).map(t => (
            <TouchableOpacity
              key={t}
              onPress={() => setSelectedTrimester(t)}
              style={[styles.trimesterFilterBtn, selectedTrimester === t && styles.activeTrimesterBtn]}
            >
              <Text style={[
                styles.trimesterFilterText,
                selectedTrimester === t && styles.activeTrimesterText,
              ]}>
                {t === 'all' ? 'All' : `Trimester ${t}`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Category filter */}
        <Text style={styles.filterLabel}>Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat as ExerciseCategory | 'All')}
              style={[styles.categoryChip, selectedCategory === cat && styles.activeCategoryChip]}
            >
              <Text style={[styles.categoryText, selectedCategory === cat && styles.activeCategoryText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Count */}
        <Text style={styles.resultsCount}>
          {filteredExercises.length} exercises found
        </Text>

        {/* Exercise grid */}
        <View style={styles.exerciseGrid}>
          {filteredExercises.map(exercise => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </View>

        {filteredExercises.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🏋️‍♀️</Text>
            <Text style={styles.emptyText}>No exercises found for this filter.</Text>
            <Text style={styles.emptySub}>Try adjusting the trimester or category filter.</Text>
          </View>
        )}
      </View>

      <ExerciseDetailModal />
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
  headerTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.white },
  headerSubtitle: { fontSize: Typography.fontSize.base, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 4 },
  content: { padding: Spacing['2xl'] },
  filterLabel: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textSecondary, marginBottom: Spacing.sm },
  trimesterFilterRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl },
  trimesterFilterBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  activeTrimesterBtn: { backgroundColor: Colors.primaryPale, borderColor: Colors.primary },
  trimesterFilterText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.medium, color: Colors.textSecondary },
  activeTrimesterText: { color: Colors.primary, fontWeight: Typography.fontWeight.bold },
  categoryScroll: { marginBottom: Spacing.xl },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    marginRight: Spacing.sm,
  },
  activeCategoryChip: { backgroundColor: Colors.accent + '20', borderColor: Colors.accent },
  categoryText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.medium, color: Colors.textSecondary },
  activeCategoryText: { color: Colors.accent, fontWeight: Typography.fontWeight.bold },
  resultsCount: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginBottom: Spacing.md },
  exerciseGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  exerciseCard: {
    width: (width - Spacing['2xl'] * 2 - Spacing.md) / 2,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: 0,
  },
  exerciseCardGradient: { padding: Spacing.md },
  exerciseCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.sm },
  exerciseEmoji: { fontSize: 36 },
  difficultyBadge: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  difficultyText: { fontSize: Typography.fontSize.xs, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary },
  exerciseName: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: 4 },
  exerciseDuration: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary, marginBottom: Spacing.xs },
  exerciseTrimesterRow: { flexDirection: 'row', gap: 4, marginBottom: Spacing.xs },
  trimesterBadge: {
    backgroundColor: Colors.primary + '25',
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  trimesterBadgeText: { fontSize: 10, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  exerciseBenefitsPreview: {},
  benefitsLabel: { fontSize: Typography.fontSize.xs, fontWeight: Typography.fontWeight.bold, color: Colors.textSecondary, marginBottom: 2 },
  benefitsText: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary, lineHeight: 16 },
  emptyState: { alignItems: 'center', paddingVertical: Spacing['3xl'] },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textSecondary, marginBottom: Spacing.xs },
  emptySub: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, textAlign: 'center' },
  // Modal
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: { paddingTop: 60, paddingBottom: Spacing['2xl'], paddingHorizontal: Spacing['2xl'], alignItems: 'center', position: 'relative' },
  modalCloseBtn: {
    position: 'absolute',
    top: 60,
    right: Spacing['2xl'],
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalEmoji: { fontSize: 64, marginBottom: Spacing.md },
  modalTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.textPrimary, textAlign: 'center', marginBottom: Spacing.sm },
  modalMeta: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap', justifyContent: 'center' },
  modalDiffBadge: { backgroundColor: 'rgba(255,255,255,0.8)' },
  modalDuration: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, fontWeight: Typography.fontWeight.medium },
  modalContent: { padding: Spacing['2xl'] },
  modalDescription: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 24, marginBottom: Spacing.xl },
  modalSection: { marginBottom: Spacing.xl },
  modalSectionTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  trimesterRow: { flexDirection: 'row', gap: Spacing.md },
  trimesterPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  trimesterSafe: { backgroundColor: Colors.greenPale },
  trimesterUnsafe: { backgroundColor: Colors.errorLight },
  trimesterPillText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.medium },
  safeText: { color: Colors.green },
  unsafeText: { color: Colors.error },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  targetTag: { backgroundColor: Colors.tealPale, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.md },
  targetTagText: { fontSize: Typography.fontSize.xs, color: Colors.teal, fontWeight: Typography.fontWeight.medium },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, marginBottom: Spacing.md },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  stepNumberText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.bold, color: Colors.white },
  stepText: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 22, paddingTop: 4 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs, marginBottom: Spacing.xs },
  bullet: { fontSize: 14, marginTop: 2 },
  bulletText: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 22 },
  safetyCard: { marginTop: Spacing.md },
  safetyTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  safetyText: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 20 },
});

export default ExercisesScreen;
