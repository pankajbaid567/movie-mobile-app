import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

import { ThemedText } from './themed-text';
import { Icon } from './icon';
import { Movie } from '@/types/movie';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface HeroCarouselProps {
  movies: Movie[];
  onMoviePress: (movie: Movie) => void;
}

const { width, height } = Dimensions.get('window');
const HERO_HEIGHT = height * 0.45;

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  movies,
  onMoviePress,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const featuredMovies = movies.slice(0, 5);

  const handleScroll = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollX / width);
    setActiveIndex(index);
  };

  const renderHeroCard = (movie: Movie, index: number) => {
    const backdropUrl = movie.backdrop_path || movie.poster_path || '';

    return (
      <View key={movie.id} style={styles.heroCard}>
        <Image
          source={{ uri: backdropUrl }}
          style={styles.backdrop}
          contentFit="cover"
        />
        
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
          locations={[0, 0.5, 1]}
        />

        <View style={styles.content}>
          <View style={styles.posterContainer}>
            <Image
              source={{ uri: movie.poster_path || '' }}
              style={styles.poster}
              contentFit="cover"
            />
          </View>

          <View style={styles.movieInfo}>
            <View style={styles.ratingBadge}>
              <Icon name="star" size={14} color={colors.warning} />
              <ThemedText style={[styles.ratingText, { color: colors.warning }]}>
                {movie.vote_average.toFixed(1)}
              </ThemedText>
            </View>

            <ThemedText style={styles.title} numberOfLines={2}>
              {movie.title}
            </ThemedText>
            
            <ThemedText style={styles.year}>
              {new Date(movie.release_date).getFullYear()}
            </ThemedText>

            <ThemedText style={styles.overview} numberOfLines={2}>
              {movie.overview}
            </ThemedText>

            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.playButton, { backgroundColor: colors.tint }]}
                onPress={() => onMoviePress(movie)}
              >
                <Icon name="play" size={16} color="#FFFFFF" />
                <ThemedText style={styles.playText}>Watch</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.detailsButton}
                onPress={() => onMoviePress(movie)}
              >
                <ThemedText style={styles.detailsText}>Details</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        bounces={false}
      >
        {featuredMovies.map(renderHeroCard)}
      </ScrollView>

      <View style={styles.pagination}>
        {featuredMovies.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === activeIndex ? colors.tint : 'rgba(255,255,255,0.3)',
                width: index === activeIndex ? 20 : 6,
              },
            ]}
            onPress={() => {
              scrollViewRef.current?.scrollTo({
                x: index * width,
                animated: true,
              });
            }}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: HERO_HEIGHT,
    marginBottom: Spacing.lg,
  },
  heroCard: {
    width: width,
    height: HERO_HEIGHT,
    position: 'relative',
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    flexDirection: 'row',
  },
  posterContainer: {
    width: 90,
    height: 135,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    marginRight: Spacing.lg,
    ...Shadows.large,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  movieInfo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 4,
    lineHeight: 28,
  },
  year: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.sm,
  },
  overview: {
    fontSize: 14,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: Spacing.md,
  },
  buttons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    ...Shadows.medium,
  },
  playText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  detailsButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  detailsText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: Spacing.md,
    left: 0,
    right: 0,
    gap: Spacing.xs,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
});