import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface GradientBackgroundProps {
  children: React.ReactNode;
  type?: 'primary' | 'secondary' | 'accent' | 'cinema' | 'sunset';
  style?: ViewStyle;
  locations?: readonly [number, number, ...number[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  type = 'primary',
  style,
  locations,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const gradientColors = colors.gradient[type] as [string, string];

  return (
    <LinearGradient
      colors={gradientColors}
      locations={locations}
      start={start}
      end={end}
      style={[styles.gradient, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});