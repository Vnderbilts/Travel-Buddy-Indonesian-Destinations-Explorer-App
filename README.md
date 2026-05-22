# Travel Buddy

Aplikasi mobile untuk explore destinasi wisata Indonesia dengan fitur pencarian, kategori filter, dan save favorit.

## Deskripsi Project

Travel Buddy adalah aplikasi React Native yang memudahkan pengguna untuk mencari dan menyimpan informasi destinasi wisata Indonesia. Aplikasi ini menampilkan daftar destinasi dengan detail lengkap, fitur pencarian dan filter, serta kemampuan menyimpan destinasi favorit.

## Fitur

- **Home Screen** - Daftar semua destinasi dengan search bar dan category filter
- **Search Screen** - Pencarian advanced dengan sorting (rating, harga, nama)
- **Favorites Screen** - Daftar destinasi yang telah disimpan dengan badge counter
- **Detail Screen** - Informasi lengkap destinasi (harga, rating, durasi, highlights, best season)
- **Bottom Tab Navigation** - 3 tab utama (Home, Search, Favorites)
- **Context API** - State management untuk favorit dengan real-time update

## Tech Stack

- **React Native** 0.74.5
- **Expo** ~56.0.0 (SDK 54)
- **React Navigation** 6.x (Bottom Tabs + Native Stack)
- **@expo/vector-icons** (Ionicons)
- **React Context API** (State Management)
- **StyleSheet** (React Native styling)

## Screenshots

| Home Screen | Search Screen | Favorites Screen |
|:---:|:---:|:---:|
| ![Home](./screenshots/home.jpeg) | ![Search](./screenshots/search.jpeg) | ![Favorites](./screenshots/favorites.jpeg) |

| Detail Screen |
|:---:|
| ![Detail](./screenshots/detail.jpeg) |

## Cara Menjalankan

### Prerequisites
- Node.js 18+
- npm 9+
- Expo Go app (iOS/Android)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dengan Expo
npx expo start -c

# 3. Scan QR code dengan:
#    - iOS: Gunakan Camera app
#    - Android: Gunakan Expo Go app
```

### Development Commands
```bash
npm start        # Development mode
npm run android  # Buka di Android
npm run ios      # Buka di iOS
```

## Author

**Diki Ferdianto Simanjuntak**  
