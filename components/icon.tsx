import React from 'react';
import { Ionicons } from '@expo/vector-icons';

interface IconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  style?: any;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  color = '#000', 
  style 
}) => {
  return <Ionicons name={name} size={size} color={color} style={style} />;
};

// Predefined icon sets for common use cases using Ionicons
export const MovieIcons = {
  home: 'home-outline' as keyof typeof Ionicons.glyphMap,
  search: 'search-outline' as keyof typeof Ionicons.glyphMap,
  favorites: 'heart-outline' as keyof typeof Ionicons.glyphMap,
  heart: 'heart-outline' as keyof typeof Ionicons.glyphMap,
  heartFilled: 'heart' as keyof typeof Ionicons.glyphMap,
  star: 'star' as keyof typeof Ionicons.glyphMap,
  starOutline: 'star-outline' as keyof typeof Ionicons.glyphMap,
  play: 'play' as keyof typeof Ionicons.glyphMap,
  movie: 'film-outline' as keyof typeof Ionicons.glyphMap,
  back: 'arrow-back' as keyof typeof Ionicons.glyphMap,
  share: 'share-outline' as keyof typeof Ionicons.glyphMap,
  info: 'information-circle-outline' as keyof typeof Ionicons.glyphMap,
  calendar: 'calendar-outline' as keyof typeof Ionicons.glyphMap,
  time: 'time-outline' as keyof typeof Ionicons.glyphMap,
  language: 'language-outline' as keyof typeof Ionicons.glyphMap,
  money: 'cash-outline' as keyof typeof Ionicons.glyphMap,
};