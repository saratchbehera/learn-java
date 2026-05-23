import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, FlatList, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { babyNamesData, getNamesByFilter, getNumerologyNumber } from '../../data/babyNames';
import { BabyName, Religion } from '../../types';

const RELIGIONS: (Religion | 'All')[] = [
  'All', 'Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Jewish', 'Others',
];
const GENDERS = ['All', 'Boy', 'Girl', 'Unisex'];
const STYLES = ['All', 'Modern', 'Traditional', 'Unique', 'Trending', 'Short', 'Royal'];

const genderColors: Record<string, [string, string]> = {
  Boy: ['#BBDEFB', '#90CAF9'],
  Girl: [Colors.primaryPale, '#F8BBD9'],
  Unisex: [Colors.secondaryPale, '#CE93D8'],
};

export const BabyNamesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReligion, setSelectedReligion] = useState<Religion | 'All'>('All');
  const [selectedGender, setSelectedGender] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [selectedName, setSelectedName] = useState<BabyName | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredNames = useMemo(() => {
    let results = getNamesByFilter({
      religion: selectedReligion !== 'All' ? selectedReligion : undefined,
      gender: selectedGender !== 'All' ? selectedGender : undefined,
      style: selectedStyle !== 'All' ? selectedStyle : undefined,
      searchQuery: searchQuery.trim() || undefined,
    });
    if (showFavoritesOnly) {
      results = results.filter(n => favorites.has(n.id));
    }
    return results;
  }, [searchQuery, selectedReligion, selectedGender, selectedStyle, showFavoritesOnly, favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const NameCard = ({ item }: { item: BabyName }) => {
    const colors = genderColors[item.gender] || [Colors.borderLight, Colors.white];
    const isFav = favorites.has(item.id);
    return (
      <TouchableOpacity
        onPress={() => setSelectedName(item)}
        style={styles.nameCard}
        activeOpacity={0.85}
      >
        <LinearGradient colors={colors} style={styles.nameCardGradient}>
          <View style={styles.nameCardTop}>
            <View>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.namePronunciation}>/{item.pronunciation}/</Text>
            </View>
            <TouchableOpacity
              onPress={e => { e.stopPropagation(); toggleFavorite(item.id); }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={isFav ? 'heart' : 'heart-outline'}
                size={22}
                color={isFav ? Colors.primary : Colors.textTertiary}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.nameMeaning} numberOfLines={2}>{item.meaning}</Text>
          <View style={styles.nameTagRow}>
            <View style={[styles.nameTag, styles.religionTag]}>
              <Text style={styles.nameTagText}>{item.religion}</Text>
            </View>
            <View style={[styles.nameTag, styles.genderTag]}>
              <Text style={styles.nameTagText}>{item.gender}</Text>
            </View>
            <View style={[styles.nameTag, styles.numTag]}>
              <Text style={styles.nameTagText}>№{item.numerology}</Text>
            </View>
          </View>
          {item.isTrending && (
            <View style={styles.trendingBadge}>
              <Text style={styles.trendingText}>🔥 Trending</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const NameDetailModal = () => {
    if (!selectedName) return null;
    const isFav = favorites.has(selectedName.id);
    const colors = genderColors[selectedName.gender] || [Colors.borderLight, Colors.white];

    return (
      <Modal
        visible={!!selectedName}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedName(null)}
      >
        <ScrollView style={styles.modalContainer}>
          <LinearGradient colors={colors} style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setSelectedName(null)} style={styles.modalCloseBtn}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleFavorite(selectedName.id)}
              style={styles.favBtn}
            >
              <Ionicons
                name={isFav ? 'heart' : 'heart-outline'}
                size={28}
                color={isFav ? Colors.primary : Colors.textTertiary}
              />
            </TouchableOpacity>
            <Text style={styles.modalName}>{selectedName.name}</Text>
            <Text style={styles.modalPronunc}>/{selectedName.pronunciation}/</Text>
          </LinearGradient>

          <View style={styles.modalContent}>
            {/* Quick info grid */}
            <View style={styles.infoGrid}>
              {[
                { label: 'Origin', value: selectedName.origin },
                { label: 'Gender', value: selectedName.gender },
                { label: 'Religion', value: selectedName.religion },
                { label: 'Numerology', value: `${selectedName.numerology}` },
              ].map(item => (
                <View key={item.label} style={styles.infoCard}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              ))}
            </View>

            {/* Meaning */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💫 Meaning</Text>
              <Text style={styles.bodyText}>{selectedName.meaning}</Text>
            </View>

            {/* Style tags */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>✨ Style</Text>
              <View style={styles.tagWrap}>
                {selectedName.style.map(s => (
                  <View key={s} style={styles.styleTag}>
                    <Text style={styles.styleTagText}>{s}</Text>
                  </View>
                ))}
                {selectedName.isRoyal && (
                  <View style={[styles.styleTag, styles.royalTag]}>
                    <Text style={[styles.styleTagText, styles.royalText]}>👑 Royal</Text>
                  </View>
                )}
                {selectedName.isUnique && (
                  <View style={[styles.styleTag, styles.uniqueTag]}>
                    <Text style={[styles.styleTagText, styles.uniqueText]}>💎 Unique</Text>
                  </View>
                )}
              </View>
            </View>

            {/* Numerology */}
            <View style={styles.numerologyCard}>
              <Text style={styles.numTitle}>🔢 Numerology</Text>
              <View style={styles.numRow}>
                <View style={styles.numCircle}>
                  <Text style={styles.numBig}>{selectedName.numerology}</Text>
                </View>
                <View style={styles.numInfo}>
                  <Text style={styles.numLabel}>Life Path Number</Text>
                  <Text style={styles.numDesc}>
                    The numerology value of "{selectedName.name}" is {selectedName.numerology}.
                    This number influences personality traits and life journey.
                  </Text>
                </View>
              </View>
            </View>

            {/* Astrology */}
            {selectedName.zodiac && selectedName.zodiac.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>⭐ Zodiac Compatibility</Text>
                <View style={styles.tagWrap}>
                  {selectedName.zodiac.map(z => (
                    <View key={z} style={styles.zodiacTag}>
                      <Text style={styles.zodiacText}>♈ {z}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {selectedName.nakshatra && selectedName.nakshatra.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🌙 Nakshatra</Text>
                <View style={styles.tagWrap}>
                  {selectedName.nakshatra.map(n => (
                    <View key={n} style={styles.nakshatraTag}>
                      <Text style={styles.nakshatraText}>🌟 {n}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </Modal>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.secondaryLight, Colors.primaryDark]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Baby Names</Text>
        <Text style={styles.headerSubtitle}>
          {babyNamesData.length}+ names with meanings & origins
        </Text>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={Colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search names..."
            placeholderTextColor={Colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Filters */}
      <View style={styles.filters}>
        {/* Gender filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {GENDERS.map(g => (
            <TouchableOpacity
              key={g}
              onPress={() => setSelectedGender(g)}
              style={[styles.filterChip, selectedGender === g && styles.activeFilterChip]}
            >
              <Text style={[styles.filterChipText, selectedGender === g && styles.activeFilterChipText]}>
                {g === 'Boy' ? '💙 ' : g === 'Girl' ? '💗 ' : g === 'Unisex' ? '💜 ' : ''}{g}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Religion filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {RELIGIONS.map(r => (
            <TouchableOpacity
              key={r}
              onPress={() => setSelectedReligion(r)}
              style={[styles.filterChip, selectedReligion === r && styles.activeFilterChip]}
            >
              <Text style={[styles.filterChipText, selectedReligion === r && styles.activeFilterChipText]}>
                {r}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Style filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {STYLES.map(s => (
            <TouchableOpacity
              key={s}
              onPress={() => setSelectedStyle(s)}
              style={[styles.filterChip, selectedStyle === s && styles.activeFilterChip]}
            >
              <Text style={[styles.filterChipText, selectedStyle === s && styles.activeFilterChipText]}>
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Favorites toggle */}
        <View style={styles.favRow}>
          <TouchableOpacity
            onPress={() => setShowFavoritesOnly(v => !v)}
            style={[styles.favToggle, showFavoritesOnly && styles.activeFavToggle]}
          >
            <Ionicons name={showFavoritesOnly ? 'heart' : 'heart-outline'} size={16} color={showFavoritesOnly ? Colors.white : Colors.primary} />
            <Text style={[styles.favToggleText, showFavoritesOnly && styles.activeFavToggleText]}>
              Favorites ({favorites.size})
            </Text>
          </TouchableOpacity>
          <Text style={styles.resultsCount}>{filteredNames.length} names</Text>
        </View>
      </View>

      {/* Names list */}
      <FlatList
        data={filteredNames}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <NameCard item={item} />}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No names found</Text>
            <Text style={styles.emptySub}>Try different filters or search terms</Text>
          </View>
        }
      />

      <NameDetailModal />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: 60,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing['2xl'],
    alignItems: 'center',
  },
  headerTitle: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.white },
  headerSubtitle: { fontSize: Typography.fontSize.base, color: 'rgba(255,255,255,0.85)', marginTop: 4, marginBottom: Spacing.md },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    height: 46,
    width: '100%',
    gap: Spacing.sm,
  },
  searchInput: { flex: 1, fontSize: Typography.fontSize.base, color: Colors.textPrimary },
  filters: { backgroundColor: Colors.white, paddingBottom: Spacing.sm, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  filterRow: { paddingHorizontal: Spacing.base, paddingVertical: Spacing.xs },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginRight: Spacing.xs,
    backgroundColor: Colors.white,
  },
  activeFilterChip: { backgroundColor: Colors.primaryPale, borderColor: Colors.primary },
  filterChipText: { fontSize: Typography.fontSize.sm, fontWeight: Typography.fontWeight.medium, color: Colors.textSecondary },
  activeFilterChipText: { color: Colors.primary, fontWeight: Typography.fontWeight.bold },
  favRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.xs },
  favToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  activeFavToggle: { backgroundColor: Colors.primary },
  favToggleText: { fontSize: Typography.fontSize.sm, color: Colors.primary, fontWeight: Typography.fontWeight.medium },
  activeFavToggleText: { color: Colors.white },
  resultsCount: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary },
  listContent: { padding: Spacing.md },
  columnWrapper: { gap: Spacing.sm, marginBottom: Spacing.sm },
  nameCard: { flex: 1, borderRadius: BorderRadius.xl, overflow: 'hidden' },
  nameCardGradient: { padding: Spacing.md, minHeight: 140 },
  nameCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  nameText: { fontSize: Typography.fontSize.xl, fontWeight: Typography.fontWeight.black, color: Colors.textPrimary },
  namePronunciation: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary },
  nameMeaning: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 18, marginBottom: Spacing.xs, flex: 1 },
  nameTagRow: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', marginBottom: Spacing.xs },
  nameTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: BorderRadius.xs },
  religionTag: { backgroundColor: Colors.primaryPale },
  genderTag: { backgroundColor: Colors.tealPale },
  numTag: { backgroundColor: Colors.amberPale },
  nameTagText: { fontSize: 10, fontWeight: Typography.fontWeight.bold, color: Colors.textSecondary },
  trendingBadge: { position: 'absolute', top: Spacing.sm, right: Spacing.sm, backgroundColor: 'rgba(255,112,0,0.15)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: BorderRadius.xs },
  trendingText: { fontSize: 10, fontWeight: Typography.fontWeight.bold, color: Colors.accent },
  emptyState: { alignItems: 'center', paddingVertical: Spacing['4xl'] },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textSecondary, marginBottom: Spacing.xs },
  emptySub: { fontSize: Typography.fontSize.sm, color: Colors.textTertiary },
  // Modal
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: { paddingTop: 60, paddingBottom: Spacing['2xl'], paddingHorizontal: Spacing['2xl'], alignItems: 'center' },
  modalCloseBtn: {
    position: 'absolute', top: 60, left: Spacing['2xl'],
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center',
  },
  favBtn: { position: 'absolute', top: 60, right: Spacing['2xl'], padding: Spacing.sm },
  modalName: { fontSize: 48, fontWeight: Typography.fontWeight.black, color: Colors.textPrimary, marginBottom: 4 },
  modalPronunc: { fontSize: Typography.fontSize.base, color: Colors.textSecondary },
  modalContent: { padding: Spacing['2xl'] },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.xl },
  infoCard: { flex: 1, minWidth: '45%', backgroundColor: Colors.white, borderRadius: BorderRadius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.borderLight },
  infoLabel: { fontSize: Typography.fontSize.xs, color: Colors.textTertiary, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  infoValue: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary },
  section: { marginBottom: Spacing.xl },
  sectionTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  bodyText: { fontSize: Typography.fontSize.base, color: Colors.textSecondary, lineHeight: 24 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  styleTag: { backgroundColor: Colors.borderLight, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.md },
  royalTag: { backgroundColor: '#FFF8DC' },
  uniqueTag: { backgroundColor: Colors.secondaryPale },
  styleTagText: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, fontWeight: Typography.fontWeight.medium },
  royalText: { color: '#DAA520' },
  uniqueText: { color: Colors.secondary },
  numerologyCard: { backgroundColor: Colors.white, borderRadius: BorderRadius.xl, padding: Spacing.xl, marginBottom: Spacing.xl, borderWidth: 1, borderColor: Colors.borderLight },
  numTitle: { fontSize: Typography.fontSize.lg, fontWeight: Typography.fontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.md },
  numRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  numCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  numBig: { fontSize: Typography.fontSize['2xl'], fontWeight: Typography.fontWeight.black, color: Colors.white },
  numInfo: { flex: 1 },
  numLabel: { fontSize: Typography.fontSize.base, fontWeight: Typography.fontWeight.semiBold, color: Colors.textPrimary, marginBottom: 4 },
  numDesc: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary, lineHeight: 20 },
  zodiacTag: { backgroundColor: Colors.amberPale, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.md },
  zodiacText: { fontSize: Typography.fontSize.sm, color: '#E65100', fontWeight: Typography.fontWeight.medium },
  nakshatraTag: { backgroundColor: Colors.secondaryPale, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.md },
  nakshatraText: { fontSize: Typography.fontSize.sm, color: Colors.secondary, fontWeight: Typography.fontWeight.medium },
});

export default BabyNamesScreen;
