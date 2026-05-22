import React, { createContext, useContext, useState, useCallback } from 'react';

// Context untuk favorites state — disimpan di level App supaya bisa diakses
// dari mana saja (HomeScreen, DetailScreen, FavoritesScreen) tanpa prop drilling.
// Belum pakai AsyncStorage supaya tidak over-engineer untuk scope praktikum ini,
// tapi arsitekturnya sudah siap kalau nanti mau dipersist.

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState(new Set());

  // useCallback biar fungsi ini stabil referensinya dan tidak trigger re-render
  // komponen yang tidak perlu setiap kali state favorites berubah.
  const addToFavorites = useCallback((destinationId) => {
    setFavoriteIds((prev) => new Set([...prev, destinationId]));
  }, []);

  const removeFromFavorites = useCallback((destinationId) => {
    setFavoriteIds((prev) => {
      const updated = new Set(prev);
      updated.delete(destinationId);
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback((destinationId) => {
    setFavoriteIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(destinationId)) {
        updated.delete(destinationId);
      } else {
        updated.add(destinationId);
      }
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (destinationId) => favoriteIds.has(destinationId),
    [favoriteIds]
  );

  const favoritesCount = favoriteIds.size;

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        isFavorite,
        favoritesCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook — lebih clean daripada harus import useContext + FavoritesContext
// di setiap file yang membutuhkan. Plus bisa tambah error boundary di sini kalau perlu.
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error(
      'useFavorites harus dipakai di dalam FavoritesProvider. ' +
      'Pastikan FavoritesProvider sudah wrap App di App.js.'
    );
  }
  return context;
};
