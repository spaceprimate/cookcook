import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Recipe {
  id: string;
  title: string;
  ingredients: string;
  instructions: string;
}

interface RecipesState {
  recipes: Recipe[];
}

// Load initial state from localStorage
const loadState = (): RecipesState => {
  try {
    const serializedState = localStorage.getItem('cookcook-recipes');
    if (serializedState === null) {
      return { recipes: [{ id: '1', title: '', ingredients: '', instructions: '' }] };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return { recipes: [{ id: '1', title: '', ingredients: '', instructions: '' }] };
  }
};

const initialState: RecipesState = loadState();

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    updateTitle: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const recipe = state.recipes.find(r => r.id === action.payload.id);
      if (recipe) {
        recipe.title = action.payload.title;
        // Save to localStorage
        localStorage.setItem('cookcook-recipes', JSON.stringify(state));
      }
    },
    updateIngredients: (state, action: PayloadAction<{ id: string; ingredients: string }>) => {
      const recipe = state.recipes.find(r => r.id === action.payload.id);
      if (recipe) {
        recipe.ingredients = action.payload.ingredients;
        // Save to localStorage
        localStorage.setItem('cookcook-recipes', JSON.stringify(state));
      }
    },
    updateInstructions: (state, action: PayloadAction<{ id: string; instructions: string }>) => {
      const recipe = state.recipes.find(r => r.id === action.payload.id);
      if (recipe) {
        recipe.instructions = action.payload.instructions;
        // Save to localStorage
        localStorage.setItem('cookcook-recipes', JSON.stringify(state));
      }
    },
    addRecipe: (state) => {
      const newId = (Math.max(...state.recipes.map(r => parseInt(r.id)), 0) + 1).toString();
      state.recipes.push({ id: newId, title: '', ingredients: '', instructions: '' });
      // Save to localStorage
      localStorage.setItem('cookcook-recipes', JSON.stringify(state));
    },
    removeRecipe: (state, action: PayloadAction<string>) => {
      state.recipes = state.recipes.filter(r => r.id !== action.payload);
      // Save to localStorage
      localStorage.setItem('cookcook-recipes', JSON.stringify(state));
    },
  },
});

export const { updateTitle, updateIngredients, updateInstructions, addRecipe, removeRecipe } = recipesSlice.actions;
export default recipesSlice.reducer;
