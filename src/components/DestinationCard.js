import React, { memo, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Layout } from '../constants';
import { formatPrice } from '../constants/destinations';
import { useFavorites } from '../context/FavoritesContext';

// memo() di sini penting — FlatList render ulang banyak card setiap scroll.
// Tanpa memo, semua card re-render walau data mereka tidak berubah.
// Trade-off: sedikit lebih banyak memory, tapi performa scroll jauh lebih smooth.
const DestinationCard = memo(({ destination, onPress }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isLiked = isFavorite(destination.id);

  const handleFavoritePress = () => {
    // stopPropagation tidak ada di RN, tapi karena ini TouchableOpacity terpisah
    // yang tidak nested di dalam onPress card, sudah aman.
    toggleFavorite(destination.id);
  };

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => onPress(destination)}
      activeOpacity={0.92}
    >
      <View style={styles.imageWrapper}>
        {/* Skeleton loading — tampil sampai gambar selesai load */}
        {!imageLoaded && !imageError && (
          <View style={styles.imageSkeleton}>
            <ActivityIndicator color={Colors.primary} size="small" />
          </View>
        )}

        {imageError ? (
          <View style={[styles.imagePlaceholder]}>
            <Ionicons name="image-outline" size={32} color={Colors.textMuted} />
            <Text style={styles.imagePlaceholderText}>Gambar tidak tersedia</Text>
          </View>
        ) : (
          <Image
            source={{ uri: destination.image }}
            style={[styles.cardImage, !imageLoaded && styles.hiddenImage]}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
            resizeMode="cover"
          />
        )}

        {/* Badge "Trending" — hanya tampil kalau isTrending true */}
        {destination.isTrending && (
          <View style={styles.trendingBadge}>
            <Ionicons name="trending-up" size={11} color={Colors.white} />
            <Text style={styles.trendingText}>Trending</Text>
          </View>
        )}

        {/* Tombol favorit di atas gambar — pakai absolute position */}
        <TouchableOpacity
          style={styles.favoriteBtn}
          onPress={handleFavoritePress}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={20}
            color={isLiked ? Colors.accent : Colors.white}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.nameRow}>
          <Text style={styles.destinationName} numberOfLines={1}>
            {destination.name}
          </Text>
          <View style={styles.ratingChip}>
            <Ionicons name="star" size={11} color={Colors.warning} />
            <Text style={styles.ratingText}>{destination.rating}</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={Colors.primary} />
          <Text style={styles.locationText} numberOfLines={1}>
            {destination.location}
          </Text>
        </View>

        <View style={styles.footerRow}>
          {/* Category tag — biar user bisa scan konten tanpa baca deskripsi */}
          <View style={styles.categoryTag}>
            <Text style={styles.categoryText}>{destination.category}</Text>
          </View>

          <View style={styles.priceBlock}>
            <Text style={styles.priceLabel}>Mulai dari</Text>
            <Text style={styles.priceValue}>{formatPrice(destination.price)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

DestinationCard.displayName = 'DestinationCard';

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardBorderRadius,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Layout.shadowMd,
  },
  imageWrapper: {
    position: 'relative',
    height: Layout.cardImageHeight,
    backgroundColor: Colors.border,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  hiddenImage: {
    // Tetap render tapi tidak terlihat — supaya onLoad tetap fire
    opacity: 0,
  },
  imageSkeleton: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  imagePlaceholderText: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
  },
  trendingBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 3,
  },
  trendingText: {
    color: Colors.white,
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.bold,
    letterSpacing: 0.3,
  },
  favoriteBtn: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.overlay,
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBody: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  destinationName: {
    flex: 1,
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginRight: Spacing.xs,
  },
  ratingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semiBold,
    color: Colors.primaryDark,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
    flex: 1,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  categoryTag: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weight.regular,
  },
  priceValue: {
    // fontWeight black supaya harga jadi visual anchor utama di card
    fontSize: Typography.size.base,
    fontWeight: Typography.weight.black,
    color: Colors.primary,
  },
});

export default DestinationCard;
