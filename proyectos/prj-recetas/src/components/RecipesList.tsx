import type { Recipe } from '../types/recipe';
import RecipesCard from './RecipesCard';

type RecipesListProps = {
  recipes: Recipe[];
  onDelete: (id: number) => void;
  onFav: (id: number) => void;
  onSelect: (id: number) => void;
};

const RecipesList = ({ recipes, onDelete, onFav, onSelect }: RecipesListProps) => {
  return (
    <ul>
      {recipes.map((recipe) => (
        <RecipesCard
          key={recipe.id}
          recipe={recipe}
          onDelete={onDelete}
          onFav={onFav}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
};

export default RecipesList;
