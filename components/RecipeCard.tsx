import { Recipe } from '@/contexts/RecipeContext';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
  showDelete?: boolean;
  onDelete?: () => void;
}

export function RecipeCard({ recipe, onPress, showDelete = false, onDelete }: RecipeCardProps) {
  const gradientColors = getGradientColors(recipe.iconColor);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardContent}>
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconContainer}>
          <MaterialIcons name="restaurant-menu" size={24} color="#FFF" />
        </LinearGradient>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{recipe.title}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {recipe.description}
          </Text>
        </View>
        {showDelete && onDelete && (
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            style={styles.deleteButton}>
            <MaterialIcons name="delete-outline" size={20} color="#95A5A6" />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

function getGradientColors(color: string): string[] {
  const colorMap: Record<string, string[]> = {
    orange: ['#FF6B35', '#FF8C42'],
    green: ['#06A77D', '#0DBB8A'],
    yellow: ['#FFB347', '#FFCC5C'],
    pink: ['#FF6B9D', '#FF8CC8'],
  };
  return colorMap[color] || colorMap.orange;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#636E72',
    lineHeight: 20,
  },
  deleteButton: {
    padding: 8,
  },
});

