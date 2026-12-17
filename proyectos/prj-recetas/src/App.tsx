import { useEffect, useState } from 'react';
import type { Recipe } from './types/recipe';
import { getRecipes } from './services/recipesApi';
import RecipesList from './components/RecipesList';

function App() {
  const [recetas, setRecetas] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getRecipes(controller.signal);
        setRecetas(data);
      } catch (err) {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setRecetas((recetasPrev) => recetasPrev.filter((receta) => receta.id !== id));
  }

  function toggleFavourite(id: number): void {
    setRecetas((recetasPrev) =>
      recetasPrev.map((receta) =>
        receta.id === id ? { ...receta, favourite: !receta.favourite } : receta,
      ),
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold">Recetas</h1>
      {loading && <p>Cargando recetas...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <RecipesList recipes={recetas} onDelete={handleDelete} onFav={toggleFavourite} />
      )}
    </main>
  );
}

export default App;
