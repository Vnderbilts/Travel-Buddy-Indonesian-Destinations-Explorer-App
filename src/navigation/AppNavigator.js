import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import { Colors, Typography, Spacing } from '../constants';
import { useFavorites } from '../context/FavoritesContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Pisah Stack per tab — ini yang bikin state tab masing-masing preserve.
// Kalau user di DetailScreen lalu ganti tab, balik lagi ke HomeTab masih
// di DetailScreen karena each tab punya stack-nya sendiri.

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Detail" component={DetailScreen} />
  </Stack.Navigator>
);

const SearchStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Search" component={SearchScreen} />
    {/* SearchDetail share component yang sama dengan Detail — tidak perlu duplikasi */}
    <Stack.Screen name="SearchDetail" component={DetailScreen} />
  </Stack.Navigator>
);

const FavoritesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Favorites" component={FavoritesScreen} />
    <Stack.Screen name="FavoriteDetail" component={DetailScreen} />
  </Stack.Navigator>
);

// Custom tab bar badge untuk favorites count
const FavoritesTabIcon = ({ color, size }) => {
  const { favoritesCount } = useFavorites();

  return (
    <View style={tabStyles.iconWrapper}>
      <Ionicons name={favoritesCount > 0 ? 'heart' : 'heart-outline'} size={size} color={color} />
      {favoritesCount > 0 && (
        <View style={tabStyles.badge}>
          <Text style={tabStyles.badgeText}>
            {favoritesCount > 9 ? '9+' : favoritesCount}
          </Text>
        </View>
      )}
    </View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: Colors.tabActive,
          tabBarInactiveTintColor: Colors.tabInactive,
          tabBarStyle: tabStyles.tabBar,
          tabBarLabelStyle: tabStyles.tabLabel,
          tabBarIcon: ({ color, size, focused }) => {
            // Switch-case lebih explicit dan mudah maintain daripada object map
            // untuk icon config per route
            switch (route.name) {
              case 'HomeTab':
                return (
                  <Ionicons
                    name={focused ? 'compass' : 'compass-outline'}
                    size={size}
                    color={color}
                  />
                );
              case 'SearchTab':
                return (
                  <Ionicons
                    name={focused ? 'search' : 'search-outline'}
                    size={size}
                    color={color}
                  />
                );
              case 'FavoritesTab':
                return <FavoritesTabIcon color={color} size={size} />;
              default:
                return <Ionicons name="help-outline" size={size} color={color} />;
            }
          },
        })}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{ tabBarLabel: 'Explore' }}
        />
        <Tab.Screen
          name="SearchTab"
          component={SearchStack}
          options={{ tabBarLabel: 'Search' }}
        />
        <Tab.Screen
          name="FavoritesTab"
          component={FavoritesStack}
          options={{ tabBarLabel: 'Favorit' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const tabStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    height: 60,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabLabel: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semiBold,
  },
  iconWrapper: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Colors.accent,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: Typography.weight.bold,
  },
});

export default AppNavigator;
