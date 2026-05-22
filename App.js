import React from 'react';
import { FavoritesProvider } from './src/context/FavoritesContext';
import AppNavigator from './src/navigation/AppNavigator';

// FavoritesProvider harus wrap AppNavigator — context harus tersedia
// sebelum navigator dan screen-screen di dalamnya di-mount.
// Urutan wrap ini penting: kalau dibalik, useFavorites() di tab icon
// akan throw error karena context belum tersedia.

export default function App() {
  return (
    <FavoritesProvider>
      <AppNavigator />
    </FavoritesProvider>
  );
}
