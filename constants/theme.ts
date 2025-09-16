/**
 * Modern cinema-inspired theme with vibrant colors and gradients
 */

import { Platform } from 'react-native';

// Modern Cinema Theme Colors
const primaryColor = '#FF6B6B';     // Vibrant Red
const secondaryColor = '#4ECDC4';   // Teal
const accentColor = '#45B7D1';      // Blue
const warningColor = '#FFA726';     // Orange
const successColor = '#66BB6A';     // Green
const purpleColor = '#AB47BC';      // Purple

export const Colors = {
  light: {
    text: '#2C3E50',
    background: '#FFFFFF',
    surface: '#F8F9FA',
    card: '#FFFFFF',
    border: '#E9ECEF',
    tint: primaryColor,
    accent: accentColor,
    secondary: secondaryColor,
    warning: warningColor,
    success: successColor,
    purple: purpleColor,
    icon: '#6C757D',
    tabIconDefault: '#ADB5BD',
    tabIconSelected: primaryColor,
    shadow: 'rgba(0,0,0,0.1)',
    overlay: 'rgba(0,0,0,0.5)',
    gradient: {
      primary: [primaryColor, '#FF5252'],
      secondary: [secondaryColor, '#26A69A'],
      accent: [accentColor, '#42A5F5'],
      cinema: ['#667eea', '#764ba2'],
      sunset: ['#fa709a', '#fee140'],
    }
  },
  dark: {
    text: '#FFFFFF',
    background: '#0D1117',
    surface: '#161B22',
    card: '#21262D',
    border: '#30363D',
    tint: primaryColor,
    accent: accentColor,
    secondary: secondaryColor,
    warning: warningColor,
    success: successColor,
    purple: purpleColor,
    icon: '#8B949E',
    tabIconDefault: '#656D76',
    tabIconSelected: primaryColor,
    shadow: 'rgba(0,0,0,0.3)',
    overlay: 'rgba(0,0,0,0.7)',
    gradient: {
      primary: [primaryColor, '#FF5252'],
      secondary: [secondaryColor, '#26A69A'],
      accent: [accentColor, '#42A5F5'],
      cinema: ['#667eea', '#764ba2'],
      sunset: ['#fa709a', '#fee140'],
    }
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 50,
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
