import type { Recipe, RecipesResponse } from '../types/recipe';

export const API_URL = 'https://dummyjson.com/recipes';

export async function getRecipes(signal: AbortSignal): Promise<Recipe[]> {
  const response = await fetch(`${API_URL}?limit=50`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: RecipesResponse = await response.json();
  return data.recipes;
}

export async function getRecipe(id: number, signal: AbortSignal): Promise<Recipe> {
  const response = await fetch(`${API_URL}/${id}`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Recipe = await response.json();
  return data;
}
