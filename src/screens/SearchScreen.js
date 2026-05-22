import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../constants';
import { DESTINATION_LIST } from '../constants/destinations';
import DestinationCard from '../components/DestinationCard';
import EmptyState from '../components/EmptyState';

// Sort options — ada di sini karena spesifik untuk SearchScreen logic.
const SORT_OPTIONS = [
  { key: 'rating', label: 'Rating Tertinggi' },
  { key: 'price_asc', label: 'Harga Terendah' },
  { key: 'price_desc', label: 'Harga Tertinggi' },
  { key: 'name', label: 'A - Z' },
];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [activeSort, setActiveSort] = useState('rating');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const sortedAndFiltered = useMemo(() => {
    let result = [...DESTINATION_LIST];

    // Filter by query dulu baru sort — lebih efisien
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter(
        (dest) =>
          dest.name.toLowerCase().includes(q) ||
          dest.location.toLowerCase().includes(q) ||
          dest.description?.toLowerCase().includes(q)
      );
    }

    // Sort sesuai pilihan user
    switch (activeSort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name, 'id'));
        break;
      default:
        break;
    }

    return result;
  }, [query, activeSort]);

  const handleDestinationPress = useCallback(
    (selectedPlace) => {
      Keyboard.dismiss();
      navigation.navigate('SearchDetail', { destination: selectedPlace });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }) => <DestinationCard destination={item} onPress={handleDestinationPress} />,
    [handleDestinationPress]
  );

  const activeSortLabel = SORT_OPTIONS.find((s) => s.key === activeSort)?.label ?? 'Sort';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cari Destinasi</Text>
        <Text style={styles.headerSubtitle}>{DESTINATION_LIST.length} destinasi tersedia</Text>
      </View>

      {/* Search + Sort row */}
      <View style={styles.controlsRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Nama, lokasi, deskripsi..."
            placeholderTextColor={Colors.textMuted}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.sortBtn}
          onPress={() => setShowSortMenu((v) => !v)}
        >
          <Ionicons name="funnel-outline" size={17} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Sort dropdown — muncul kalau showSortMenu true */}
      {showSortMenu && (
        <View style={styles.sortMenu}>
          {SORT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.sortMenuItem,
                activeSort === option.key && styles.sortMenuItemActive,
              ]}
              onPress={() => {
                setActiveSort(option.key);
                setShowSortMenu(false);
              }}
            >
              <Text
                style={[
                  styles.sortMenuItemText,
                  activeSort === option.key && styles.sortMenuItemTextActive,
                ]}
              >
                {option.label}
              </Text>
              {activeSort === option.key && (
                <Ionicons name="checkmark" size={16} color={Colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Active sort indicator */}
      <View style={styles.sortIndicatorRow}>
        <Text style={styles.resultCount}>
          {sortedAndFiltered.length} hasil
        </Text>
        <View style={styles.activeSortPill}>
          <Ionicons name="funnel" size={11} color={Colors.primary} />
          <Text style={styles.activeSortText}>{activeSortLabel}</Text>
        </View>
      </View>

      <FlatList
        data={sortedAndFiltered}
        renderItem={renderItem}
        keyExtractor={(dest) => dest.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Tidak ketemu nih"
            subtitle={`Tidak ada destinasi yang cocok dengan "${query}". Coba kata kunci lain?`}
          />
        }
        removeClippedSubviews={true}
        initialNumToRender={4}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.black,
    color: Colors.textPrimary,
    letterSpacing: -0.8,
  },
  headerSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.regular,
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: Spacing.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.size.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
    paddingVertical: 2,
  },
  sortBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  sortMenu: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  sortMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  sortMenuItemActive: {
    backgroundColor: Colors.primaryLight,
  },
  sortMenuItemText: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  sortMenuItemTextActive: {
    color: Colors.primaryDark,
    fontWeight: Typography.weight.semiBold,
  },
  sortIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  resultCount: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    fontWeight: Typography.weight.medium,
  },
  activeSortPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: 20,
  },
  activeSortText: {
    fontSize: Typography.size.xs,
    color: Colors.primary,
    fontWeight: Typography.weight.semiBold,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
});

export default SearchScreen;
