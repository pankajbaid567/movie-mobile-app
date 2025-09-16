import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, RefreshControl, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MovieCard } from '@/components/movie-card';
import { Loading } from '@/components/loading';
import { HeroCarousel } from '@/components/hero-carousel';
import { Icon, MovieIcons } from '@/components/icon';
import { Movie } from '@/types/movie';
import { MovieService } from '@/services/movieService';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function MoviesScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const fetchMovies = async () => {
    try {
      const response = await MovieService.getPopularMovies();
      setMovies(response.results);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMovies();
  };

  const handleMoviePress = (movie: Movie) => {
    router.push(`/movie/${movie.id}` as any);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  if (loading) {
    return <Loading message="Loading popular movies..." />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor={colors.tint}
            colors={[colors.tint]}
          />
        }
      >
        {/* Hero Carousel */}
        <HeroCarousel movies={movies.slice(0, 5)} onMoviePress={handleMoviePress} />
        
        {/* Popular Movies Section */}
        <View style={styles.sectionHeader}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
            Popular Movies
          </ThemedText>
          <ThemedText style={[styles.sectionSubtitle, { color: colors.text }]}>
            Discover what everyone's watching
          </ThemedText>
        </View>

        {/* Movie Grid */}
        <FlatList
          data={movies}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={handleMoviePress} />
          )}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.movieRow}
          contentContainerStyle={styles.movieGrid}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 15,
    opacity: 0.7,
    fontWeight: '500',
    lineHeight: 20,
  },
  movieGrid: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  movieRow: {
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
  },
  bottomSpacer: {
    height: 120, // Account for tab bar
  },
});
