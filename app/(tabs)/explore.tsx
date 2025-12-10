import { AppHeader } from '@/components/AppHeader';
import { RecipeCard } from '@/components/RecipeCard';
import { useRecipe } from '@/contexts/RecipeContext';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function SavedRecipesTabScreen() {
  const router = useRouter();
  const { savedRecipes, unsaveRecipe } = useRecipe();

  const handleDelete = (recipeId: string) => {
    unsaveRecipe(recipeId);
  };

  if (savedRecipes.length === 0) {
    return (
      <View style={styles.container}>
        <AppHeader />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.emptyContent}>
          <View style={styles.header}>
            <MaterialIcons name="favorite" size={24} color="#E63946" />
            <Text style={styles.title}>Saved Recipes</Text>
          </View>
          <Text style={styles.subtitle}>No saved recipes yet</Text>

          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <MaterialIcons name="favorite-border" size={64} color="#D5D8DC" />
            </View>
            <Text style={styles.emptyTitle}>No saved recipes yet</Text>
            <Text style={styles.emptyDescription}>
              Start generating recipes and save your favorites to find them here.
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <MaterialIcons name="favorite" size={24} color="#E63946" />
          <Text style={styles.title}>Saved Recipes</Text>
        </View>
        <Text style={styles.subtitle}>{savedRecipes.length} saved recipes</Text>

        <View style={styles.recipesList}>
          {savedRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={() => router.push(`/recipe-detail?id=${recipe.id}`)}
              showDelete
              onDelete={() => handleDelete(recipe.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF9F6',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  emptyContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D3436',
  },
  subtitle: {
    fontSize: 16,
    color: '#636E72',
    marginBottom: 24,
  },
  recipesList: {
    gap: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 16,
    color: '#636E72',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 40,
  },
});
