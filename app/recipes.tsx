import { AppHeader } from '@/components/AppHeader';
import { RecipeCard } from '@/components/RecipeCard';
import { useRecipe } from '@/contexts/RecipeContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function RecipesScreen() {
  const router = useRouter();
  const { recipes } = useRecipe();

  return (
    <View style={styles.container}>
      <AppHeader />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Recipes</Text>
          <Text style={styles.subtitle}>We found {recipes.length} delicious recipes for you</Text>
        </View>

        <View style={styles.recipesList}>
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={() => router.push(`/recipe-detail?id=${recipe.id}`)}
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
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#636E72',
  },
  recipesList: {
    gap: 16,
  },
});

