import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions,
  Animated,
  Pressable 
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Movie } from '../types/movie';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Icon, MovieIcons } from './icon';
import { Colors, Shadows, BorderRadius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // 2 columns with proper margins

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const posterUrl = movie.poster_path 
    ? movie.poster_path 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <TouchableOpacity 
      style={[styles.container, { width: cardWidth }]} 
      onPress={() => onPress(movie)}
      activeOpacity={0.8}
    >
      <ThemedView style={[styles.card, { backgroundColor: colors.card }, Shadows.medium]}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: posterUrl }}
            style={styles.poster}
            contentFit="cover"
            placeholder="https://via.placeholder.com/500x750?text=Loading..."
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.imageOverlay}
            locations={[0.5, 1]}
          />
          <View style={styles.ratingBadge}>
            <Icon 
              name="star"
              size={12} 
              color={colors.warning} 
            />
            <Text style={[styles.ratingText, { color: colors.warning }]}>
              {movie.vote_average.toFixed(1)}
            </Text>
          </View>
        </View>
        <View style={styles.content}>
          <ThemedText style={styles.title} numberOfLines={2}>
            {movie.title}
          </ThemedText>
          <View style={styles.metaContainer}>
            <View style={styles.yearContainer}>
              <Icon 
                name="calendar-outline"
                size={12} 
                color={colors.icon} 
              />
              <ThemedText style={styles.year}>
                {new Date(movie.release_date).getFullYear()}
              </ThemedText>
            </View>
            <TouchableOpacity 
              style={[styles.playButton, { backgroundColor: colors.tint }]}
              onPress={() => onPress(movie)}
            >
              <Icon 
                name="play"
                size={16} 
                color="#FFFFFF" 
              />
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  pressable: {
    borderRadius: BorderRadius.xl,
  },
  pressed: {
    opacity: 0.9,
  },
  card: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  poster: {
    width: '100%',
    height: cardWidth * 1.2,
    backgroundColor: '#f0f0f0',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  ratingBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 4,
  },
  playButtonOverlay: {
    position: 'absolute',
    bottom: Spacing.md,
    right: Spacing.md,
  },
  playButtonContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  content: {
    padding: Spacing.md,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: Spacing.sm,
    lineHeight: 22,
    letterSpacing: -0.3,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yearContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  year: {
    fontSize: 14,
    opacity: 0.6,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginLeft: 4,
  },
  playButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.small,
  },
  genreTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  genreText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});