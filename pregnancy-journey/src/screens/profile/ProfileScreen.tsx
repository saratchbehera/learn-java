import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, Modal, Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { calculatePregnancyProgress, formatDueDate, getTrimesterLabel } from '../../utils/pregnancy';
import GradientCard from '../../components/common/GradientCard';

const HOSPITAL_BAG_ITEMS = {
  'For Mother': [
    { item: 'Comfortable nightgown or pyjamas', checked: false },
    { item: 'Robe and slippers', checked: false },
    { item: 'Bras (nursing/sports)', checked: false },
    { item: 'Maternity underwear (5-6 pairs)', checked: false },
    { item: 'Comfortable going-home outfit', checked: false },
    { item: 'Toiletries and skincare', checked: false },
    { item: 'Hair ties and headband', checked: false },
    { item: 'Lip balm (for during labor)', checked: false },
    { item: 'Phone charger and power bank', checked: false },
    { item: 'Snacks and drinks', checked: false },
    { item: 'Insurance cards and ID', checked: false },
    { item: 'Birth plan copies', checked: false },
    { item: 'Pillow from home (optional)', checked: false },
  ],
  'For Baby': [
    { item: '3-4 onesies (newborn & 0-3 month)', checked: false },
    { item: 'Going-home outfit', checked: false },
    { item: 'Hats and socks', checked: false },
    { item: 'Swaddle blankets (2-3)', checked: false },
    { item: 'Car seat (installed before hospital)', checked: false },
    { item: 'Pacifier (optional)', checked: false },
  ],
  'For Partner': [
    { item: 'Change of clothes', checked: false },
    { item: 'Snacks and water', checked: false },
    { item: 'Camera/phone charger', checked: false },
    { item: 'Entertainment for waiting', checked: false },
    { item: 'Contact list for announcements', checked: false },
  ],
};

export const ProfileScreen: React.FC = () => {
  const { user, signOut, isLoading } = useAuthStore();
  const progress = user?.due_date ? calculatePregnancyProgress(user.due_date) : null;
  const [showBagChecklist, setShowBagChecklist] = useState(false);
  const [bagItems, setBagItems] = useState(
    Object.entries(HOSPITAL_BAG_ITEMS).reduce((acc, [cat, items]) => {
      acc[cat] = items.map(i => ({ ...i }));
      return acc;
    }, {} as Record<string, { item: string; checked: boolean }[]>)
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => signOut() },
      ]
    );
  };

  const toggleBagItem = (category: string, index: number) => {
    setBagItems(prev => {
      const next = { ...prev };
      next[category] = [...prev[category]];
      next[category][index] = { ...next[category][index], checked: !next[category][index].checked };
      return next;
    });
  };

  const totalBagItems = Object.values(bagItems).reduce((sum, items) => sum + items.length, 0);
  const checkedBagItems = Object.values(bagItems).reduce((sum, items) => sum + items.filter(i => i.checked).length, 0);

  const MenuItem = ({
    icon, label, value, onPress, rightElement, danger = false,
  }: {
    icon: string; label: string; value?: string; onPress?: () => void;
    rightElement?: React.ReactNode; danger?: boolean;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      style={styles.menuItem}
      disabled={!onPress && !rightElement}
      activeOpacity={0.7}
    >
      <View style={[styles.menuIcon, danger && styles.dangerIcon]}>
        <Ionicons name={icon as any} size={20} color={danger ? Colors.error : Colors.primary} />
      </View>
      <View style={styles.menuContent}>
        <Text style={[styles.menuLabel, danger && styles.dangerLabel]}>{label}</Text>
        {value && <Text style={styles.menuValue}>{value}</Text>}
      </View>
      {rightElement || (onPress && (
        <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} />
      ))}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <LinearGradient
        colors={Colors.gradientHero as any}
        style={styles.hero}
      >
        <View style={styles.heroDecor} />
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || '🤱'}
            </Text>
          </View>
        </View>
        <Text style={styles.userName}>{user?.name || 'Future Mom'}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>

        {progress && (
          <View style={styles.progressBadges}>
            <View style={styles.badge}>
              <Text style={styles.badgeValue}>Week {progress.currentWeek}</Text>
              <Text style={styles.badgeLabel}>Pregnant</Text>
            </View>
            <View style={styles.badgeDivider} />
            <View style={styles.badge}>
              <Text style={styles.badgeValue}>{getTrimesterLabel(progress.trimester)}</Text>
              <Text style={styles.badgeLabel}>Trimester</Text>
            </View>
            <View style={styles.badgeDivider} />
            <View style={styles.badge}>
              <Text style={styles.badgeValue}>{progress.daysRemaining}</Text>
              <Text style={styles.badgeLabel}>Days Left</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      <View style={styles.content}>
        {/* Pregnancy info card */}
        {progress && user?.due_date && (
          <GradientCard colors={[Colors.primaryPale, Colors.secondaryPale]} style={styles.pregnancyCard}>
            <Text style={styles.pregnancyCardTitle}>🤰 Pregnancy Summary</Text>
            <View style={styles.pregnancyGrid}>
              <View style={styles.pregnancyItem}>
                <Text style={styles.pregnancyValue}>{formatDueDate(user.due_date)}</Text>
                <Text style={styles.pregnancyLabel}>Due Date</Text>
              </View>
              <View style={styles.pregnancyItem}>
                <Text style={styles.pregnancyValue}>{Math.round(progress.percentComplete)}%</Text>
                <Text style={styles.pregnancyLabel}>Complete</Text>
              </View>
            </View>
          </GradientCard>
        )}

        {/* Hospital bag */}
        <TouchableOpacity onPress={() => setShowBagChecklist(true)} style={styles.bagCard}>
          <LinearGradient colors={['#E8F5E9', '#C8E6C9']} style={styles.bagGradient}>
            <View style={styles.bagLeft}>
              <Text style={styles.bagEmoji}>🛍️</Text>
              <View>
                <Text style={styles.bagTitle}>Hospital Bag Checklist</Text>
                <Text style={styles.bagProgress}>
                  {checkedBagItems}/{totalBagItems} items packed
                </Text>
              </View>
            </View>
            <View style={styles.bagProgressBarOuter}>
              <View
                style={[styles.bagProgressBarInner, {
                  width: `${(checkedBagItems / totalBagItems) * 100}%` as any,
                }]}
              />
            </View>
            <Ionicons name="chevron-forward" size={16} color={Colors.green} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Account settings */}
        <Text style={styles.sectionHeader}>Account</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="person" label="Edit Profile" onPress={() => Alert.alert('Edit Profile', 'Profile editing coming soon!')} />
          <MenuItem icon="calendar" label="Appointments" onPress={() => Alert.alert('Appointments', 'Appointment management coming soon!')} />
          <MenuItem icon="journal" label="Pregnancy Journal" onPress={() => Alert.alert('Journal', 'Journal feature coming soon!')} />
          <MenuItem icon="images" label="Photo Gallery" onPress={() => Alert.alert('Gallery', 'Photo bump gallery coming soon!')} />
        </View>

        {/* Preferences */}
        <Text style={styles.sectionHeader}>Preferences</Text>
        <View style={styles.menuGroup}>
          <MenuItem
            icon="notifications"
            label="Notifications"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                thumbColor={notificationsEnabled ? Colors.primary : Colors.white}
              />
            }
          />
          <MenuItem
            icon="moon"
            label="Dark Mode"
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                thumbColor={darkMode ? Colors.primary : Colors.white}
              />
            }
          />
          <MenuItem icon="globe" label="Language" value={user?.language === 'en' ? 'English' : user?.language ?? 'English'} onPress={() => {}} />
          <MenuItem icon="flag" label="Country" value={user?.country ?? 'India'} onPress={() => {}} />
        </View>

        {/* Support */}
        <Text style={styles.sectionHeader}>Support & Legal</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="help-circle" label="Help & FAQ" onPress={() => {}} />
          <MenuItem icon="shield-checkmark" label="Privacy Policy" onPress={() => {}} />
          <MenuItem icon="document-text" label="Terms of Service" onPress={() => {}} />
          <MenuItem icon="star" label="Rate the App" onPress={() => {}} />
          <MenuItem icon="share-social" label="Share with Friends" onPress={() => {}} />
        </View>

        {/* Sign out */}
        <View style={[styles.menuGroup, styles.dangerGroup]}>
          <MenuItem
            icon="log-out"
            label="Sign Out"
            onPress={handleSignOut}
            danger
          />
        </View>

        <Text style={styles.version}>Pregnancy Journey v1.0.0</Text>
        <Text style={styles.versionSub}>Made with 💗 for every mother</Text>
      </View>

      {/* Hospital bag modal */}
      <Modal
        visible={showBagChecklist}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowBagChecklist(false)}
      >
        <View style={styles.bagModal}>
          <View style={styles.bagModalHeader}>
            <Text style={styles.bagModalTitle}>🛍️ Hospital Bag Checklist</Text>
            <TouchableOpacity onPress={() => setShowBagChecklist(false)}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.bagModalProgress}>
            {checkedBagItems}/{totalBagItems} items packed ({Math.round((checkedBagItems / totalBagItems) * 100)}%)
          </Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {Object.entries(bagItems).map(([category, items]) => (
              <View key={category} style={styles.bagCategory}>
                <Text style={styles.bagCategoryTitle}>{category}</Text>
                {items.map((item, i) => (
                  <TouchableOpacity
                    key={i}
                    onPress={() => toggleBagItem(category, i)}
                    style={styles.bagItem}
                  >
                    <View style={[styles.bagCheckbox, item.checked && styles.bagCheckboxChecked]}>
                      {item.checked && <Ionicons name="checkmark" size={14} color={Colors.white} />}
                    </View>
                    <Text style={[styles.bagItemText, item.checked && styles.bagItemCheckedText]}>
                      {item.item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: {
    paddingTop: 60,
    paddingBottom: Spacing['2xl'],
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  heroDecor: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -80,
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 36, color: Colors.white, fontWeight: Typography.fontWeight.bold },
  userName: { fontSize: Typography.fontSize.xl, fontWeight: Typography.fontWeight.bold, color: Colors.white, marginBottom: 4 },
  userEmail: { fontSize: Typography.fontSize.sm, color: 'rgba(255,255,255,0.75)', marginBottom: Spacing.xl },
  progressBadges: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  badge: { flex: 1, alignItems: 'center' },
  badgeValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.black, color: Colors.white },
  badgeLabel: { fontSize: Typography.fontSize.xs, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  badgeDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.3)' },
  content: { padding: Spacing['2xl'] },
  pregnancyCard: { marginBottom: Spacing.xl },
  pregnancyCardTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  pregnancyGrid: { flexDirection: 'row', gap: Spacing.xl },
  pregnancyItem: { flex: 1 },
  pregnancyValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.primary },
  pregnancyLabel: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary, marginTop: 2 },
  bagCard: { marginBottom: Spacing.xl, borderRadius: BorderRadius.xl, overflow: 'hidden' },
  bagGradient: { padding: Spacing.base, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  bagLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  bagEmoji: { fontSize: 28 },
  bagTitle: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary },
  bagProgress: { fontSize: Typography.fontSize.sm, color: Colors.green, marginTop: 2 },
  bagProgressBarOuter: { flex: 1, height: 4, backgroundColor: Colors.border, borderRadius: 2, overflow: 'hidden', maxWidth: 80 },
  bagProgressBarInner: { height: '100%', backgroundColor: Colors.green, borderRadius: 2 },
  sectionHeader: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.sm,
    marginTop: Spacing.xl,
    marginLeft: Spacing.xs,
  },
  menuGroup: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  dangerGroup: { marginTop: Spacing.xl },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: Spacing.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerIcon: { backgroundColor: Colors.errorLight },
  menuContent: { flex: 1 },
  menuLabel: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.medium, color: Colors.textPrimary },
  dangerLabel: { color: Colors.error },
  menuValue: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginTop: 2 },
  version: { textAlign: 'center', fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginTop: Spacing['2xl'] },
  versionSub: { textAlign: 'center', fontSize: Typography.fontSize.sm, color: Colors.textTertiary, marginBottom: Spacing['3xl'] },
  // Bag modal
  bagModal: { flex: 1, backgroundColor: Colors.background, padding: Spacing['2xl'] },
  bagModalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm, paddingTop: Spacing.lg },
  bagModalTitle: { fontSize: Typography.fontSize.xl, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary },
  bagModalProgress: { fontSize: Typography.fontSize.base, color: Colors.green, fontWeight: Typography.fontWeight.semiBold, marginBottom: Spacing.xl },
  bagCategory: { marginBottom: Spacing.xl },
  bagCategoryTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  bagItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.sm, gap: Spacing.md },
  bagCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bagCheckboxChecked: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  bagItemText: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textPrimary },
  bagItemCheckedText: { textDecorationLine: 'line-through', color: Colors.textTertiary },
});

export default ProfileScreen;
