import React from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MovieCard } from '@/components/movie-card';
import { Icon, MovieIcons } from '@/components/icon';
import { Movie } from '@/types/movie';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleMoviePress = (movie: Movie) => {
    router.push(`/movie/${movie.id}` as any);
  };

  const renderContent = () => {
    if (favorites.length === 0) {
      return (
        <ThemedView style={styles.emptyContainer}>
          <Icon 
            name={MovieIcons.heartFilled}
            size={64} 
            color={colors.tint} 
            style={styles.emptyIcon}
          />
          <ThemedText style={styles.emptyText}>
            No favorite movies yet
          </ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Add movies to your favorites by tapping the heart icon on movie details
          </ThemedText>
        </ThemedView>
      );
    }

    return (
      <FlatList
        data={favorites}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={handleMoviePress} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.tint, colors.secondary] as [string, string]}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Icon 
              name={MovieIcons.heartFilled}
              size={32} 
              color="#FFFFFF" 
            />
            <View style={styles.titleText}>
              <ThemedText style={styles.title}>My Favorites</ThemedText>
              <ThemedText style={styles.subtitle}>
                {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'}
              </ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ThemedView style={styles.content}>
        {renderContent()}
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  header: {
    paddingHorizontal: Spacing.lg,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    marginLeft: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    marginTop: -Spacing.lg,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
  },
  grid: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyIcon: {
    marginBottom: Spacing.lg,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 22,
  },
});