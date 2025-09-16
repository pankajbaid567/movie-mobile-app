import { Tabs } from 'expo-router';
import React from 'react';
import { BlurView } from 'expo-blur';

import { HapticTab } from '@/components/haptic-tab';
import { Icon, MovieIcons } from '@/components/icon';
import { Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: colorScheme === 'dark' ? 'rgba(33, 38, 45, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderTopColor: colors.border,
          borderTopWidth: 0.5,
          ...Shadows.large,
          height: 95,
          paddingBottom: 30,
          paddingTop: 15,
          paddingHorizontal: Spacing.lg,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 6,
          letterSpacing: 0.5,
        },
        tabBarIconStyle: {
          marginBottom: 2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Movies',
          tabBarIcon: ({ color, focused }) => (
            <Icon 
              name={focused ? MovieIcons.movie : 'film-outline'}
              size={focused ? 28 : 24} 
              color={focused ? colors.tint : color}
              style={{
                transform: [{ scale: focused ? 1.1 : 1 }],
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color, focused }) => (
            <Icon 
              name={focused ? 'search' : 'search-outline'}
              size={focused ? 28 : 24} 
              color={focused ? colors.tint : color}
              style={{
                transform: [{ scale: focused ? 1.1 : 1 }],
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, focused }) => (
            <Icon 
              name={focused ? MovieIcons.heartFilled : MovieIcons.heart}
              size={focused ? 28 : 24} 
              color={focused ? colors.tint : color}
              style={{
                transform: [{ scale: focused ? 1.1 : 1 }],
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
