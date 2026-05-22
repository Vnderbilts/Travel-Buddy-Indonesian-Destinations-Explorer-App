// Spacing scale berbasis 4px — ini standard industri yang menjaga konsistensi
// visual tanpa harus mikir setiap kali mau padding/margin.
// Rule: selalu pakai dari sini, jangan magic number.

import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const Layout = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,

  // Card dimensions
  cardBorderRadius: 16,
  cardImageHeight: 200,

  // Hero image di DetailScreen — sengaja besar supaya immersive
  heroImageHeight: SCREEN_HEIGHT * 0.42,

  // Bottom tab height approximation
  bottomTabHeight: 60,

  // Elevation / shadow depth
  shadowSm: {
    shadowColor: '#1a1f2e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  shadowMd: {
    shadowColor: '#1a1f2e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  shadowLg: {
    shadowColor: '#1a1f2e',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
};
