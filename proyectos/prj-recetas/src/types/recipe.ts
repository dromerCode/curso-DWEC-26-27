export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: Difficulty;
  image: string;
  rating: number;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  ingredients: string[];
  instructions: string[];
  favourite?: boolean;
};

export type RecipesResponse = {
  recipes: Recipe[];
  total: number;
};

// Lo que se puede elegir en los desplegables
export type DifficultyFilter = 'all' | Difficulty;
export type SortBy = 'name' | 'rating';
