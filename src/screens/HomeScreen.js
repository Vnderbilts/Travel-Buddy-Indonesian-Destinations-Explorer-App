import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../constants';
import { DESTINATION_LIST } from '../constants/destinations';
import DestinationCard from '../components/DestinationCard';
import EmptyState from '../components/EmptyState';
import { useFavorites } from '../context/FavoritesContext';

// Daftar kategori filter — hardcode di sini karena derived dari data.
// Kalau data berubah, ini perlu di-update juga. Alternatif: generate otomatis
// dari DESTINATION_LIST, tapi kurang kontrol urutan tampilnya.
const CATEGORY_FILTERS = [
  'Semua',
  'Pantai & Laut',
  'Budaya & Alam',
  'Gunung & Alam',
  'Wildlife & Adventure',
  'Heritage & Kuliner',
  'Diving & Laut',
];

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const { favoritesCount } = useFavorites();

  // useMemo supaya filtering tidak jalan ulang setiap re-render kecil
  // (misalnya saat scroll). Dependency array ketat — hanya update kalau
  // searchQuery atau activeCategory berubah.
  const filteredDestinations = useMemo(() => {
    let result = DESTINATION_LIST;

    if (activeCategory !== 'Semua') {
      result = result.filter((dest) => dest.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (dest) =>
          dest.name.toLowerCase().includes(query) ||
          dest.location.toLowerCase().includes(query) ||
          dest.category.toLowerCase().includes(query)
      );
    }

    return result;
  }, [searchQuery, activeCategory]);

  // useCallback supaya onPress tidak jadi referensi baru setiap render,
  // yang penting karena di-pass ke DestinationCard yang sudah memo().
  const handleDestinationPress = useCallback(
    (selectedPlace) => {
      navigation.navigate('Detail', { destination: selectedPlace });
    },
    [navigation]
  );

  const renderDestinationCard = useCallback(
    ({ item: destination }) => (
      <DestinationCard
        destination={destination}
        onPress={handleDestinationPress}
      />
    ),
    [handleDestinationPress]
  );

  // keyExtractor harus konsisten dan unik — pakai id dari data, bukan index.
  // Kalau pakai index, FlatList akan re-render lebih agresif saat data berubah.
  const keyExtractor = useCallback((destination) => destination.id, []);

  const ListHeader = () => (
    <View>
      {/* Greeting section */}
      <View style={styles.greetingSection}>
        <View>
          <Text style={styles.greetingLabel}>Selamat datang 👋</Text>
          <Text style={styles.greetingTitle}>Mau ke mana hari ini?</Text>
        </View>
        <View style={styles.favBadge}>
          <Ionicons name="heart" size={16} color={Colors.accent} />
          <Text style={styles.favBadgeText}>{favoritesCount}</Text>
        </View>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari destinasi, lokasi..."
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Category filter chips — horizontal scroll */}
      <FlatList
        data={CATEGORY_FILTERS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(cat) => cat}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item: category }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              activeCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => setActiveCategory(category)}
          >
            <Text
              style={[
                styles.categoryChipText,
                activeCategory === category && styles.categoryChipTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Result count */}
      <View style={styles.resultCountRow}>
        <Text style={styles.resultCount}>
          {filteredDestinations.length} destinasi
          {activeCategory !== 'Semua' ? ` · ${activeCategory}` : ''}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <FlatList
        data={filteredDestinations}
        renderItem={renderDestinationCard}
        keyExtractor={keyExtractor}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Destinasi tidak ditemukan"
            subtitle={`Tidak ada hasil untuk "${searchQuery}". Coba kata kunci atau kategori lain.`}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // removeClippedSubviews untuk device low-end — trade-off: sedikit
        // risiko blank card saat fast scroll, tapi memory usage jauh lebih hemat
        removeClippedSubviews={true}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={10}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  greetingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  greetingLabel: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.regular,
  },
  greetingTitle: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.black,
    color: Colors.textPrimary,
    letterSpacing: -0.8,
    marginTop: 2,
  },
  favBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.accentLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 7,
    borderRadius: 20,
  },
  favBadgeText: {
    fontSize: Typography.size.base,
    fontWeight: Typography.weight.bold,
    color: Colors.accent,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 14,
    gap: Spacing.xs,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.size.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
    paddingVertical: 2,
  },
  categoryList: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semiBold,
    color: Colors.textSecondary,
  },
  categoryChipTextActive: {
    color: Colors.white,
  },
  resultCountRow: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  resultCount: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    fontWeight: Typography.weight.medium,
  },
});

export default HomeScreen;
