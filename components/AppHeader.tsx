import { useRecipe } from '@/contexts/RecipeContext';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function AppHeader({ showBackButton = false }: { showBackButton?: boolean }) {
  const router = useRouter();
  const { savedRecipes } = useRecipe();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
      <TouchableOpacity
        onPress={() => router.replace('/')}
        style={styles.headerLeft}
        activeOpacity={0.7}>
        <MaterialIcons name="restaurant" size={24} color="#FF6B35" />
        <Text style={styles.headerTitle}>AI Recipe Planner</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => router.push('/(tabs)/explore')}
        style={styles.heartButton}>
        <MaterialIcons name="favorite" size={24} color="#E63946" />
        {savedRecipes.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{savedRecipes.length}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#FEF9F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
  },
  heartButton: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#E63946',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

