import { AppHeader } from '@/components/AppHeader';
import { useRecipe } from '@/contexts/RecipeContext';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const QUICK_SUGGESTIONS = [
  'eggs, bread, milk',
  'chicken, rice, vegetables',
  'pasta, tomatoes, garlic',
  'potatoes, cheese, butter',
];

export default function HomeScreen() {
  const [ingredients, setIngredients] = useState('');
  const router = useRouter();
  const { setRecipes } = useRecipe();

  const handleGenerateRecipes = () => {
    if (!ingredients.trim()) return;

    // Navigate to loading screen
    router.push('/loading');
    
    // Simulate AI recipe generation
    setTimeout(() => {
      const generatedRecipes = generateMockRecipes(ingredients);
      setRecipes(generatedRecipes);
      router.replace('/recipes');
    }, 2000);
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setIngredients(suggestion);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <AppHeader />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#FF6B35', '#FF8C42']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientCircle}>
              <MaterialIcons name="restaurant" size={48} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>What's in your kitchen today?</Text>
          <Text style={styles.subtitle}>
            Tell us what ingredients you have, and we'll create delicious recipes just for you.
          </Text>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>Your Ingredients</Text>
            <TextInput
              style={styles.input}
              placeholder="eggs, tomatoes, bread, cheese..."
              placeholderTextColor="#95A5A6"
              value={ingredients}
              onChangeText={setIngredients}
              multiline
            />
            <Text style={styles.inputHint}>Separate ingredients with commas.</Text>
          </View>

          <TouchableOpacity
            style={styles.generateButton}
            onPress={handleGenerateRecipes}
            activeOpacity={0.8}>
            <LinearGradient
              colors={['#FF6B35', '#E63946']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.generateButtonGradient}>
              <MaterialIcons name="auto-awesome" size={24} color="#FFF" />
              <Text style={styles.generateButtonText}>Generate Recipes</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Quick suggestions:</Text>
            <View style={styles.suggestionsRow}>
              {QUICK_SUGGESTIONS.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionChip}
                  onPress={() => handleQuickSuggestion(suggestion)}
                  activeOpacity={0.7}>
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function generateMockRecipes(ingredients: string): any[] {
  const ingredientList = ingredients.toLowerCase();
  const recipes = [];

  if (ingredientList.includes('eggs') || ingredientList.includes('egg')) {
    recipes.push({
      id: '1',
      title: 'Simple Scrambled Eggs',
      description: 'Fluffy and delicious breakfast classic',
      iconColor: 'orange',
      ingredients: ['Eggs', 'Butter', 'Salt', 'Pepper', 'Milk'],
      instructions: [
        'Crack eggs into a bowl and whisk with a splash of milk',
        'Heat butter in a non-stick pan over medium heat',
        'Pour in the eggs and gently stir with a spatula',
        'Cook until just set, season with salt and pepper',
        'Serve immediately while hot',
      ],
    });
  }

  if (ingredientList.includes('tomato') || ingredientList.includes('bread')) {
    recipes.push({
      id: '2',
      title: 'Fresh Tomato Bruschetta',
      description: 'Italian-inspired appetizer with fresh tomatoes and herbs',
      iconColor: 'green',
      ingredients: ['Tomatoes', 'Bread', 'Garlic', 'Basil', 'Olive Oil', 'Salt'],
      instructions: [
        'Dice tomatoes and mix with minced garlic and chopped basil',
        'Season with salt and drizzle with olive oil',
        'Toast bread slices until golden brown',
        'Rub toasted bread with a garlic clove',
        'Top with tomato mixture and serve immediately',
      ],
    });
  }

  if (ingredientList.includes('chicken') || ingredientList.includes('rice')) {
    recipes.push({
      id: '3',
      title: 'Quick Veggie Stir-Fry',
      description: 'Healthy and colorful dinner option',
      iconColor: 'yellow',
      ingredients: ['Chicken', 'Rice', 'Vegetables', 'Soy Sauce', 'Garlic', 'Ginger'],
      instructions: [
        'Cut chicken into bite-sized pieces',
        'Heat oil in a wok or large pan',
        'Stir-fry chicken until cooked through',
        'Add vegetables and continue cooking',
        'Season with soy sauce and serve over rice',
      ],
    });
  }

  if (ingredientList.includes('pasta') || ingredientList.includes('cheese')) {
    recipes.push({
      id: '4',
      title: 'Classic French Toast',
      description: 'Sweet and satisfying breakfast treat',
      iconColor: 'pink',
      ingredients: ['Bread', 'Eggs', 'Milk', 'Butter', 'Cinnamon', 'Maple Syrup'],
      instructions: [
        'Whisk eggs, milk, and cinnamon in a shallow dish',
        'Dip bread slices in the egg mixture',
        'Cook in buttered pan until golden brown',
        'Flip and cook the other side',
        'Serve with maple syrup',
      ],
    });
  }

  return recipes.length > 0 ? recipes : [
    {
      id: '1',
      title: 'Simple Scrambled Eggs',
      description: 'Fluffy and delicious breakfast classic',
      iconColor: 'orange',
      ingredients: ['Eggs', 'Butter', 'Salt', 'Pepper', 'Milk'],
      instructions: [
        'Crack eggs into a bowl and whisk with a splash of milk',
        'Heat butter in a non-stick pan over medium heat',
        'Pour in the eggs and gently stir with a spatula',
        'Cook until just set, season with salt and pepper',
        'Serve immediately while hot',
      ],
    },
  ];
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
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  gradientCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D3436',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#636E72',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  inputCard: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#2D3436',
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  inputHint: {
    fontSize: 14,
    color: '#95A5A6',
  },
  generateButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 32,
  },
  generateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  generateButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  suggestionsContainer: {
    width: '100%',
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 12,
  },
  suggestionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  suggestionChip: {
    backgroundColor: '#FFF4E6',
    borderWidth: 1,
    borderColor: '#FFE0B2',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  suggestionText: {
    fontSize: 14,
    color: '#FF6B35',
  },
});
