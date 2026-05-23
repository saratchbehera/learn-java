import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import PremiumButton from '../../components/common/PremiumButton';
import PremiumInput from '../../components/common/PremiumInput';
import { useAuthStore } from '../../store/authStore';

interface OTPScreenProps {
  initialPhone?: string;
  onBack: () => void;
}

export const OTPScreen: React.FC<OTPScreenProps> = ({ initialPhone = '', onBack }) => {
  const { sendOTP, verifyOTP, isLoading, error, clearError } = useAuthStore();
  const [phone, setPhone] = useState(initialPhone);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [countdown, setCountdown] = useState(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      Alert.alert('Invalid Phone', 'Please enter a valid phone number with country code.');
      return;
    }
    clearError();
    try {
      await sendOTP(phone);
      setStep('otp');
      setCountdown(60);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Could not send OTP');
    }
  };

  const handleVerifyOTP = async () => {
    const token = otp.join('');
    if (token.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the complete 6-digit code');
      return;
    }
    clearError();
    try {
      await verifyOTP(phone, token);
    } catch (e: any) {
      Alert.alert('Verification Failed', e.message || 'Invalid or expired OTP');
    }
  };

  const handleOTPChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    if (!value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient
        colors={[Colors.tealLight, Colors.teal]}
        style={styles.header}
      >
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerEmoji}>📱</Text>
        <Text style={styles.headerTitle}>
          {step === 'phone' ? 'Phone Verification' : 'Enter OTP'}
        </Text>
        <Text style={styles.headerSubtitle}>
          {step === 'phone'
            ? 'We\'ll send a verification code to your phone'
            : `Code sent to ${phone}`}
        </Text>
      </LinearGradient>

      <View style={styles.formCard}>
        {step === 'phone' ? (
          <>
            <PremiumInput
              label="Phone Number"
              placeholder="+1 234 567 8900"
              keyboardType="phone-pad"
              leftIcon="call"
              value={phone}
              onChangeText={setPhone}
              hint="Include country code (e.g., +91 for India)"
            />
            <PremiumButton
              onPress={handleSendOTP}
              title="Send OTP"
              isLoading={isLoading}
              fullWidth
            />
          </>
        ) : (
          <>
            <Text style={styles.otpLabel}>Enter the 6-digit code</Text>
            <View style={styles.otpRow}>
              {otp.map((digit, i) => (
                <TextInput
                  key={i}
                  ref={ref => { inputRefs.current[i] = ref; }}
                  style={[styles.otpInput, digit && styles.otpInputFilled]}
                  value={digit}
                  onChangeText={v => handleOTPChange(v.replace(/[^0-9]/g, ''), i)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                />
              ))}
            </View>

            {error && (
              <Text style={styles.errorText}>{error}</Text>
            )}

            <PremiumButton
              onPress={handleVerifyOTP}
              title="Verify OTP"
              isLoading={isLoading}
              fullWidth
              style={styles.verifyBtn}
            />

            <View style={styles.resendRow}>
              {countdown > 0 ? (
                <Text style={styles.countdownText}>Resend in {countdown}s</Text>
              ) : (
                <TouchableOpacity onPress={handleSendOTP}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity onPress={() => setStep('phone')} style={styles.changePhone}>
              <Text style={styles.changePhoneText}>Change phone number</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
  },
  backBtn: {
    position: 'absolute',
    top: 60,
    left: Spacing['2xl'],
  },
  backText: {
    color: Colors.white,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
  },
  headerEmoji: { fontSize: 48, marginBottom: 12 },
  headerTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.black,
    color: Colors.white,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.base,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    textAlign: 'center',
  },
  formCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius['3xl'],
    borderTopRightRadius: BorderRadius['3xl'],
    marginTop: -20,
    padding: Spacing['2xl'],
  },
  otpLabel: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  otpInput: {
    width: 46,
    height: 56,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    backgroundColor: Colors.background,
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryPale,
  },
  errorText: {
    color: Colors.error,
    fontSize: Typography.fontSize.sm,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  verifyBtn: { marginBottom: Spacing.lg },
  resendRow: { alignItems: 'center', marginBottom: Spacing.md },
  countdownText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textTertiary,
  },
  resendText: {
    fontSize: Typography.fontSize.base,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semiBold,
  },
  changePhone: { alignItems: 'center' },
  changePhoneText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textTertiary,
    textDecorationLine: 'underline',
  },
});

export default OTPScreen;
