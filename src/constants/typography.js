// Typography scale — konsisten biar tidak ada yang asal set fontSize sendiri.
// Hierarchy: display > heading > body > caption.
// fontWeight bervariasi intentional — beda konteks, beda bobot visual.

export const Typography = {
  // Font sizes
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
    display: 38,
  },

  // Weight — gunakan string, bukan angka, untuk iOS compat
  weight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    extraBold: '800',
    black: '900',
  },

  // Line heights — dibuat manual karena React Native tidak support
  // unitless line-height seperti di web
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },
};
