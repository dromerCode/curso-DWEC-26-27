import type { Recipe } from '../types/recipe';

type RecipesCardProps = {
  recipe: Recipe;
  onDelete: (id: number) => void;
  onFav: (id: number) => void;
  onSelect: (id: number) => void;
};

const RecipesCard = ({ recipe, onDelete, onFav, onSelect }: RecipesCardProps) => {
  return (
    <li>
      <button type="button" onClick={() => onSelect(recipe.id)}>
        <img src={`${recipe.image}`} alt={recipe.name} />
        <h2>{recipe.name}</h2>
        <p>
          {recipe.cuisine} - {recipe.difficulty}
        </p>
      </button>
      {recipe.favourite && <p>Favorita</p>}
      <p>{recipe.rating.toFixed(1)}</p>
      <button type="button" onClick={() => onFav(recipe.id)}>
        {recipe.favourite ? 'Quitar de favoritas' : 'Añadir a favoritas'}
      </button>
      <button type="button" onClick={() => onDelete(recipe.id)}>
        Eliminar
      </button>
    </li>
  );
};

export default RecipesCard;
