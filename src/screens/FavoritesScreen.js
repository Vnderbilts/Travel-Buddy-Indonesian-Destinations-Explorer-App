import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../constants';
import { DESTINATION_LIST } from '../constants/destinations';
import { useFavorites } from '../context/FavoritesContext';
import DestinationCard from '../components/DestinationCard';
import EmptyState from '../components/EmptyState';

const FavoritesScreen = ({ navigation }) => {
  const { favoriteIds } = useFavorites();

  // Derive favorited destinations dari full list berdasarkan Set of IDs.
  // Lebih baik simpan ID saja di context daripada full object — single source of truth.
  const favoritedDestinations = useMemo(
    () => DESTINATION_LIST.filter((dest) => favoriteIds.has(dest.id)),
    [favoriteIds]
  );

  const handleDestinationPress = useCallback(
    (selectedPlace) => {
      navigation.navigate('FavoriteDetail', { destination: selectedPlace });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }) => (
      <DestinationCard destination={item} onPress={handleDestinationPress} />
    ),
    [handleDestinationPress]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Favorit Saya</Text>
          <Text style={styles.headerSubtitle}>
            {favoritedDestinations.length > 0
              ? `${favoritedDestinations.length} destinasi tersimpan`
              : 'Belum ada destinasi yang disimpan'}
          </Text>
        </View>
        {favoritedDestinations.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{favoritedDestinations.length}</Text>
          </View>
        )}
      </View>

      <FlatList
        data={favoritedDestinations}
        renderItem={renderItem}
        keyExtractor={(dest) => dest.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Belum ada favorit"
            subtitle="Tap ikon hati di kartu destinasi atau halaman detail untuk menyimpan tempat yang ingin kamu kunjungi."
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  countBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countBadgeText: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.black,
    color: Colors.accent,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
});

export default FavoritesScreen;
