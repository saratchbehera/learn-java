import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import PremiumButton from '../../components/common/PremiumButton';
import PremiumInput from '../../components/common/PremiumInput';
import { useAuthStore } from '../../store/authStore';
import { Religion } from '../../types';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  dueDate: z.string().min(1, 'Please enter your due date'),
  country: z.string().min(1, 'Please enter your country'),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

interface RegisterScreenProps {
  onLogin: () => void;
}

const religions: (Religion | 'Skip')[] = [
  'Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Jewish', 'Others', 'Skip',
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onLogin }) => {
  const { signUpWithEmail, isLoading, error, clearError } = useAuthStore();
  const [selectedReligion, setSelectedReligion] = useState<Religion | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  const { control, handleSubmit, formState: { errors }, getValues } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { country: 'India' },
  });

  const onSubmit = async (data: RegisterForm) => {
    clearError();
    try {
      await signUpWithEmail(data.email, data.password, {
        name: data.name,
        phone: data.phone,
        due_date: data.dueDate,
        country: data.country,
        language: 'en',
        religion: selectedReligion || undefined,
      });
    } catch (e: any) {
      Alert.alert('Registration Failed', e.message || 'Please check your details and try again.');
    }
  };

  const handleNextStep = () => {
    if (currentStep < 2) setCurrentStep(2);
    else handleSubmit(onSubmit)();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <LinearGradient
          colors={[Colors.secondaryLight, Colors.secondary]}
          style={styles.header}
        >
          <Text style={styles.headerEmoji}>👶</Text>
          <Text style={styles.headerTitle}>Create Your Account</Text>
          <Text style={styles.headerSubtitle}>Begin your pregnancy journey today</Text>
          {/* Step indicator */}
          <View style={styles.stepRow}>
            {[1, 2].map(step => (
              <View key={step} style={styles.stepItem}>
                <View style={[styles.stepDot, currentStep >= step && styles.activeStepDot]}>
                  {currentStep > step ? (
                    <Ionicons name="checkmark" size={12} color={Colors.white} />
                  ) : (
                    <Text style={styles.stepNumber}>{step}</Text>
                  )}
                </View>
                {step < 2 && <View style={[styles.stepLine, currentStep > step && styles.activeStepLine]} />}
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={styles.formCard}>
          {currentStep === 1 ? (
            <>
              <Text style={styles.stepTitle}>Personal Information</Text>

              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Full Name"
                    placeholder="Your full name"
                    leftIcon="person"
                    onChangeText={onChange}
                    value={value}
                    error={errors.name?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Email Address"
                    placeholder="your@email.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    leftIcon="mail"
                    onChangeText={onChange}
                    value={value}
                    error={errors.email?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Phone Number (Optional)"
                    placeholder="+1 234 567 8900"
                    keyboardType="phone-pad"
                    leftIcon="call"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Password"
                    placeholder="Minimum 8 characters"
                    leftIcon="lock-closed"
                    isPassword
                    onChangeText={onChange}
                    value={value}
                    error={errors.password?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Confirm Password"
                    placeholder="Re-enter your password"
                    leftIcon="shield-checkmark"
                    isPassword
                    onChangeText={onChange}
                    value={value}
                    error={errors.confirmPassword?.message}
                  />
                )}
              />
            </>
          ) : (
            <>
              <Text style={styles.stepTitle}>Pregnancy Details</Text>

              <Controller
                control={control}
                name="dueDate"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Due Date"
                    placeholder="YYYY-MM-DD (e.g., 2025-06-15)"
                    leftIcon="calendar"
                    onChangeText={onChange}
                    value={value}
                    error={errors.dueDate?.message}
                    hint="Enter your expected due date"
                  />
                )}
              />

              <Controller
                control={control}
                name="country"
                render={({ field: { onChange, value } }) => (
                  <PremiumInput
                    label="Country"
                    placeholder="Your country"
                    leftIcon="globe"
                    onChangeText={onChange}
                    value={value}
                    error={errors.country?.message}
                  />
                )}
              />

              {/* Religion selection */}
              <Text style={styles.sectionLabel}>Religion (Optional)</Text>
              <View style={styles.religionGrid}>
                {religions.map(rel => (
                  <TouchableOpacity
                    key={rel}
                    onPress={() => setSelectedReligion(rel === 'Skip' ? null : rel as Religion)}
                    style={[
                      styles.religionChip,
                      (selectedReligion === rel || (rel === 'Skip' && !selectedReligion)) && styles.activeChip,
                    ]}
                  >
                    <Text style={[
                      styles.religionText,
                      (selectedReligion === rel || (rel === 'Skip' && !selectedReligion)) && styles.activeChipText,
                    ]}>
                      {rel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          {error && (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={16} color={Colors.error} />
              <Text style={styles.errorBannerText}>{error}</Text>
            </View>
          )}

          <PremiumButton
            onPress={handleNextStep}
            title={currentStep === 1 ? 'Next Step →' : 'Create Account ✨'}
            isLoading={isLoading}
            fullWidth
            style={styles.submitBtn}
          />

          {currentStep === 2 && (
            <TouchableOpacity onPress={() => setCurrentStep(1)} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={16} color={Colors.primary} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          )}

          <View style={styles.loginRow}>
            <Text style={styles.loginLabel}>Already have an account? </Text>
            <TouchableOpacity onPress={onLogin}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1 },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
  },
  headerEmoji: { fontSize: 48, marginBottom: 8 },
  headerTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.black,
    color: Colors.white,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.base,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    marginBottom: Spacing.xl,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeStepDot: {
    backgroundColor: Colors.white,
  },
  stepNumber: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 4,
  },
  activeStepLine: {
    backgroundColor: Colors.white,
  },
  formCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius['3xl'],
    borderTopRightRadius: BorderRadius['3xl'],
    marginTop: -20,
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing['2xl'],
    paddingBottom: Spacing['4xl'],
  },
  stepTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  religionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  religionChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  activeChip: {
    backgroundColor: Colors.primaryPale,
    borderColor: Colors.primary,
  },
  religionText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  activeChipText: {
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semiBold,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.errorLight,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    gap: 6,
  },
  errorBannerText: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.error,
  },
  submitBtn: { marginTop: Spacing.sm },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: 4,
  },
  backText: {
    fontSize: Typography.fontSize.base,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  loginLabel: { fontSize: Typography.fontSize.base, color: Colors.textSecondary },
  loginLink: {
    fontSize: Typography.fontSize.base,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.bold,
  },
});

export default RegisterScreen;
