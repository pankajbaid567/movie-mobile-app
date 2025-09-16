import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Loading } from '@/components/loading';
import { Icon, MovieIcons } from '@/components/icon';
import { MovieDetails } from '@/types/movie';
import { MovieService } from '@/services/movieService';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width, height } = Dimensions.get('window');

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const movieId = Number(id);
  const isMovieFavorite = isFavorite(movieId);

  const fetchMovieDetails = async () => {
    try {
      const details = await MovieService.getMovieDetails(movieId);
      setMovie(details);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoritePress = () => {
    if (!movie) return;

    if (isMovieFavorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  if (loading) {
    return <Loading message="Loading movie details..." />;
  }

  if (!movie) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.errorContainer}>
          <ThemedText style={styles.errorText}>Movie not found</ThemedText>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.tint }]}
            onPress={() => router.back()}
          >
            <ThemedText style={styles.buttonText}>Go Back</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </SafeAreaView>
    );
  }

  const backdropUrl = movie.backdrop_path 
    ? movie.backdrop_path 
    : 'https://via.placeholder.com/1280x720?text=No+Image';

  const posterUrl = movie.poster_path 
    ? movie.poster_path 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.headerContainer}>
          <Image
            source={{ uri: backdropUrl }}
            style={styles.backdrop}
            contentFit="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'transparent']}
            style={styles.headerOverlay}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          >
            <View style={styles.headerButtons}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: 'rgba(0,0,0,0.7)' }]}
                onPress={() => router.back()}
              >
                <Icon 
                  name={MovieIcons.back}
                  size={24} 
                  color="#FFFFFF" 
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: 'rgba(0,0,0,0.7)' }]}
                onPress={handleFavoritePress}
              >
                <Icon 
                  name={isMovieFavorite ? MovieIcons.heartFilled : MovieIcons.heart}
                  size={24} 
                  color={isMovieFavorite ? colors.tint : '#FFFFFF'} 
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        <ThemedView style={styles.content}>
          {/* Movie Info */}
          <View style={styles.movieInfo}>
            <View style={styles.posterContainer}>
              <Image
                source={{ uri: posterUrl }}
                style={styles.poster}
                contentFit="cover"
              />
            </View>

            <View style={styles.details}>
              <ThemedText type="title" style={styles.title}>
                {movie.title}
              </ThemedText>

              <View style={styles.metaInfo}>
                <ThemedText style={styles.year}>
                  {new Date(movie.release_date).getFullYear()}
                </ThemedText>
                <ThemedText style={styles.runtime}>
                  {formatRuntime(movie.runtime)}
                </ThemedText>
              </View>

              <View style={styles.ratingContainer}>
                <View style={styles.ratingBadge}>
                  <Icon 
                    name={MovieIcons.star}
                    size={16} 
                    color={colors.warning} 
                  />
                  <ThemedText style={[styles.rating, { color: colors.warning }]}>
                    {movie.vote_average.toFixed(1)}
                  </ThemedText>
                </View>
                <ThemedText style={styles.voteCount}>
                  ({movie.vote_count.toLocaleString()} votes)
                </ThemedText>
              </View>

              <View style={styles.genresContainer}>
                {movie.genres.map((genre, index) => (
                  <View key={genre.id} style={[styles.genreTag, { backgroundColor: colors.tint + '20' }]}>
                    <ThemedText style={[styles.genreText, { color: colors.tint }]}>
                      {genre.name}
                    </ThemedText>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Tagline */}
          {movie.tagline && (
            <ThemedText style={styles.tagline}>"{movie.tagline}"</ThemedText>
          )}

          {/* Overview */}
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Overview
          </ThemedText>
          <ThemedText style={styles.overview}>
            {movie.overview}
          </ThemedText>

          {/* Additional Info */}
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Details
          </ThemedText>
          
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <View style={styles.detailIconLabel}>
                <Icon 
                  name={MovieIcons.info}
                  size={16} 
                  color={colors.icon} 
                />
                <ThemedText style={styles.detailLabel}>Status</ThemedText>
              </View>
              <ThemedText style={styles.detailValue}>{movie.status}</ThemedText>
            </View>
            
            <View style={styles.detailItem}>
              <View style={styles.detailIconLabel}>
                <Icon 
                  name={MovieIcons.language}
                  size={16} 
                  color={colors.icon} 
                />
                <ThemedText style={styles.detailLabel}>Language</ThemedText>
              </View>
              <ThemedText style={styles.detailValue}>
                {movie.original_language.toUpperCase()}
              </ThemedText>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailIconLabel}>
                <Icon 
                  name={MovieIcons.money}
                  size={16} 
                  color={colors.icon} 
                />
                <ThemedText style={styles.detailLabel}>Budget</ThemedText>
              </View>
              <ThemedText style={styles.detailValue}>
                {movie.budget > 0 ? formatCurrency(movie.budget) : 'N/A'}
              </ThemedText>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailIconLabel}>
                <Icon 
                  name={MovieIcons.money}
                  size={16} 
                  color={colors.success} 
                />
                <ThemedText style={styles.detailLabel}>Revenue</ThemedText>
              </View>
              <ThemedText style={styles.detailValue}>
                {movie.revenue > 0 ? formatCurrency(movie.revenue) : 'N/A'}
              </ThemedText>
            </View>
          </View>

          {/* Production Companies */}
          {movie.production_companies.length > 0 && (
            <>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Production Companies
              </ThemedText>
              {movie.production_companies.map((company, index) => (
                <ThemedText key={company.id} style={styles.company}>
                  • {company.name} ({company.origin_country})
                </ThemedText>
              ))}
            </>
          )}
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    position: 'relative',
  },
  backdrop: {
    width: width,
    height: height * 0.3,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 50,
    paddingBottom: Spacing.xl,
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  content: {
    flex: 1,
    marginTop: -Spacing.xl,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  movieInfo: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  posterContainer: {
    marginRight: Spacing.lg,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: BorderRadius.lg,
    ...Shadows.medium,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: Spacing.sm,
    lineHeight: 32,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  year: {
    fontSize: 16,
    opacity: 0.8,
    marginRight: Spacing.lg,
    fontWeight: '500',
  },
  runtime: {
    fontSize: 16,
    opacity: 0.8,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  rating: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 4,
  },
  voteCount: {
    fontSize: 14,
    opacity: 0.7,
    fontWeight: '500',
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  genreTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  genreText: {
    fontSize: 12,
    fontWeight: '500',
  },
  tagline: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 8,
  },
  overview: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  detailsGrid: {
    marginBottom: 20,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E9ECEF',
  },
  detailIconLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    fontSize: 15,
    opacity: 0.8,
    marginLeft: Spacing.sm,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  company: {
    fontSize: 14,
    marginBottom: 4,
    opacity: 0.8,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});