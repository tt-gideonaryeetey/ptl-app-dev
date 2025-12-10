import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  iconColor: string;
  ingredients: string[];
  instructions: string[];
}

interface RecipeContextType {
  recipes: Recipe[];
  savedRecipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  saveRecipe: (recipe: Recipe) => void;
  unsaveRecipe: (recipeId: string) => void;
  isRecipeSaved: (recipeId: string) => boolean;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);

  const saveRecipe = (recipe: Recipe) => {
    setSavedRecipes((prev) => {
      if (prev.find((r) => r.id === recipe.id)) {
        return prev;
      }
      return [...prev, recipe];
    });
  };

  const unsaveRecipe = (recipeId: string) => {
    setSavedRecipes((prev) => prev.filter((r) => r.id !== recipeId));
  };

  const isRecipeSaved = (recipeId: string) => {
    return savedRecipes.some((r) => r.id === recipeId);
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        savedRecipes,
        setRecipes,
        saveRecipe,
        unsaveRecipe,
        isRecipeSaved,
      }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipe() {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipe must be used within a RecipeProvider');
  }
  return context;
}

