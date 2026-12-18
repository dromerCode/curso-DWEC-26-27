import { useEffect, useState } from 'react';
import { getRecipe } from '../services/recipesApi';
import type { Recipe } from '../types/recipe';

type RecipesDetailsProps = {
  id: number;
  onClose: () => void;
};

const RecipesDetails = ({ id, onClose }: RecipesDetailsProps) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getRecipe(id, controller.signal)
      .then((data) => setRecipe(data))
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : 'Error desconocido');
      });
    return () => controller.abort();
  }, [id]);

  return (
    <div>
      <button type="button" onClick={onClose}>
        Volver a las recetas
      </button>
      {!recipe && !error && <p>Cargando receta...</p>}
      {error && <p>{error}</p>}
      {recipe && (
        <div>
          <img src={recipe.image} alt={recipe.name} />
          <h2>{recipe.name}</h2>
          <p>Preparación: {recipe.prepTimeMinutes} min</p>
          <p>Cocción: {recipe.cookTimeMinutes} min</p>
          <h3>Ingredientes</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <h3>Pasos</h3>
          <ol className="list-decimal pl-6">
            {recipe.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default RecipesDetails;
