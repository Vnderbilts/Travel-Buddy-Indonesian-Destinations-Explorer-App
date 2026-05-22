import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Share,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Layout } from '../constants';
import { formatPrice } from '../constants/destinations';
import { useFavorites } from '../context/FavoritesContext';

const DetailScreen = ({ route, navigation }) => {
  // Guard: kalau entah kenapa params tidak ada (deep link rusak, dll),
  // jangan crash — navigasi balik ke HomeScreen.
  if (!route.params?.destination) {
    Alert.alert(
      'Oops, ada yang salah',
      'Data destinasi tidak ditemukan. Kembali ke halaman utama ya.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
    return null;
  }

  const { destination } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const [heroImageError, setHeroImageError] = useState(false);
  const isLiked = isFavorite(destination.id);

  // useLayoutEffect supaya header ter-update SEBELUM screen tampil,
  // menghindari flash di mana header masih kosong lalu tiba-tiba muncul.
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false, // Kita bikin custom header sendiri di bawah
    });
  }, [navigation]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `✈️ Yuk explore ${destination.name} di ${destination.location}! Mulai dari ${formatPrice(destination.price)}/orang via Travel Buddy app.`,
        title: `${destination.name} - Travel Buddy`,
      });
    } catch (err) {
      // Share sheet kadang error di beberapa device karena user cancel —
      // tidak perlu tampilkan alert, cukup log saja.
      console.warn('Share gagal atau dibatalkan:', err.message);
    }
  };

  const handleBooking = () => {
    // Placeholder untuk flow booking nanti — alert ini bukan untuk production.
    Alert.alert(
      '🚀 Fitur Segera Hadir',
      `Booking untuk ${destination.name} sedang dalam pengembangan. Stay tuned!`,
      [{ text: 'Siap!', style: 'default' }]
    );
  };

  return (
    <View style={styles.rootContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* === HERO IMAGE SECTION === */}
        <View style={styles.heroContainer}>
          {heroImageError ? (
            <View style={styles.heroFallback}>
              <Ionicons name="image-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.heroFallbackText}>Gambar tidak tersedia</Text>
            </View>
          ) : (
            <Image
              source={{ uri: destination.image }}
              style={styles.heroImage}
              resizeMode="cover"
              onError={() => setHeroImageError(true)}
            />
          )}

          {/* Gradient overlay supaya tombol back terlihat di atas gambar terang */}
          <View style={styles.heroOverlay} />

          {/* Custom header — floating di atas hero image */}
          <SafeAreaView style={styles.floatingHeader} edges={['top']}>
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={22} color={Colors.white} />
            </TouchableOpacity>

            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.headerBtn} onPress={handleShare}>
                <Ionicons name="share-outline" size={20} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.headerBtn}
                onPress={() => toggleFavorite(destination.id)}
              >
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={21}
                  color={isLiked ? Colors.accent : Colors.white}
                />
              </TouchableOpacity>
            </View>
          </SafeAreaView>

          {/* Info overlay di bawah hero — nama + rating */}
          <View style={styles.heroInfo}>
            {destination.isTrending && (
              <View style={styles.trendingPill}>
                <Ionicons name="trending-up" size={12} color={Colors.white} />
                <Text style={styles.trendingPillText}>Trending</Text>
              </View>
            )}
            <Text style={styles.heroName}>{destination.name}</Text>
            <View style={styles.heroLocationRow}>
              <Ionicons name="location" size={15} color={Colors.primaryLight} />
              <Text style={styles.heroLocation}>{destination.location}</Text>
            </View>
          </View>
        </View>

        {/* === CONTENT SECTION === */}
        <View style={styles.contentSheet}>
          {/* Stats row — rating, review count, duration */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="star" size={18} color={Colors.warning} />
              <Text style={styles.statValue}>{destination.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={Colors.primary} />
              <Text style={styles.statValue}>{destination.reviewCount.toLocaleString('id-ID')}</Text>
              <Text style={styles.statLabel}>Ulasan</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={18} color={Colors.primary} />
              <Text style={styles.statValue}>{destination.duration}</Text>
              <Text style={styles.statLabel}>Durasi</Text>
            </View>
          </View>

          {/* Price + category */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabelText}>Harga per orang</Text>
              <Text style={styles.priceValueText}>{formatPrice(destination.price)}</Text>
            </View>
            <View style={styles.categoryPill}>
              <Text style={styles.categoryPillText}>{destination.category}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tentang Destinasi</Text>
            <Text style={styles.descriptionText}>{destination.description}</Text>
          </View>

          {/* Highlights */}
          {destination.highlights && destination.highlights.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Highlights</Text>
              <View style={styles.highlightsGrid}>
                {destination.highlights.map((highlight, index) => (
                  <View key={`highlight-${index}`} style={styles.highlightChip}>
                    <Ionicons name="checkmark-circle" size={14} color={Colors.primary} />
                    <Text style={styles.highlightText}>{highlight}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Best Season */}
          <View style={styles.bestSeasonCard}>
            <View style={styles.bestSeasonIcon}>
              <Ionicons name="sunny-outline" size={22} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.bestSeasonLabel}>Waktu Terbaik Berkunjung</Text>
              <Text style={styles.bestSeasonValue}>{destination.bestSeason}</Text>
            </View>
          </View>

          {/* Spacer buat CTA button */}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* CTA Button — fixed di bottom, di luar ScrollView */}
      <SafeAreaView style={styles.ctaContainer} edges={['bottom']}>
        <TouchableOpacity
          style={[styles.favoriteOutlineBtn, isLiked && styles.favoriteOutlineBtnActive]}
          onPress={() => toggleFavorite(destination.id)}
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={22}
            color={isLiked ? Colors.accent : Colors.textSecondary}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bookingBtn} onPress={handleBooking}>
          <Text style={styles.bookingBtnText}>Pesan Sekarang</Text>
          <Ionicons name="arrow-forward" size={18} color={Colors.white} />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scrollView: {
    flex: 1,
  },

  // === Hero ===
  heroContainer: {
    height: Layout.heroImageHeight,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  heroFallbackText: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    // Gradient dari atas (untuk back button) dan bawah (untuk teks)
    // React Native tidak punya gradient bawaan, pakai dua View overlay.
    backgroundColor: 'transparent',
    backgroundImage: undefined,
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    // Subtle gradient via backgroundColor semi-transparent
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingBottom: Spacing.md,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  heroInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.45)',
    gap: 6,
  },
  trendingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 4,
  },
  trendingPillText: {
    color: Colors.white,
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.bold,
  },
  heroName: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.black,
    color: Colors.white,
    letterSpacing: -0.5,
  },
  heroLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroLocation: {
    fontSize: Typography.size.base,
    color: 'rgba(255,255,255,0.88)',
    fontWeight: Typography.weight.medium,
  },

  // === Content Sheet ===
  contentSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weight.medium,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  priceLabelText: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    fontWeight: Typography.weight.regular,
  },
  priceValueText: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.black,
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  categoryPill: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  categoryPillText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semiBold,
    color: Colors.primaryDark,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  descriptionText: {
    fontSize: Typography.size.base,
    color: Colors.textSecondary,
    lineHeight: Typography.size.base * Typography.lineHeight.relaxed,
    fontWeight: Typography.weight.regular,
  },
  highlightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  highlightChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 7,
    borderRadius: 8,
  },
  highlightText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semiBold,
    color: Colors.primaryDark,
  },
  bestSeasonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bestSeasonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bestSeasonLabel: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    fontWeight: Typography.weight.regular,
  },
  bestSeasonValue: {
    fontSize: Typography.size.base,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginTop: 2,
  },

  // === CTA ===
  ctaContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    ...Layout.shadowMd,
  },
  favoriteOutlineBtn: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  favoriteOutlineBtnActive: {
    borderColor: Colors.accentLight,
    backgroundColor: Colors.accentLight,
  },
  bookingBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.primary,
    height: 50,
    borderRadius: 14,
  },
  bookingBtnText: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.bold,
    color: Colors.white,
    letterSpacing: 0.2,
  },
});

export default DetailScreen;
