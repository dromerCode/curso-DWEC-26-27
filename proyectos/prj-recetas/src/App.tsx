import { useEffect, useState } from 'react';
import type { DifficultyFilter, Recipe, SortBy } from './types/recipe';
import { getRecipes } from './services/recipesApi';
import RecipesList from './components/RecipesList';
import RecipesDetails from './components/RecipesDetails';
import SearchForm from './components/SearchForm';

function App() {
  const [recetas, setRecetas] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('name');
  const [onlyFav, setOnlyFav] = useState(false);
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

  function handleSearch(q: string, diff: DifficultyFilter, sort: SortBy, fav: boolean): void {
    setQuery(q);
    setDifficulty(diff);
    setSortBy(sort);
    setOnlyFav(fav);
  }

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
  const visibles = recetas
    .filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((r) => difficulty === 'all' || r.difficulty === difficulty)
    .filter((r) => !onlyFav || r.favourite)
    .sort((a, b) => (sortBy === 'rating' ? b.rating - a.rating : a.name.localeCompare(b.name)));

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold">Recetas</h1>
      {selectedId === null && (
        <SearchForm
          query={query}
          difficulty={difficulty}
          sortBy={sortBy}
          onlyFav={onlyFav}
          onSearch={handleSearch}
        />
      )}
      {loading && <p>Cargando recetas...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && selectedId === null && <p>{visibles.length} recetas</p>}
      {!loading &&
        !error &&
        (selectedId === null ? (
          <RecipesList
            recipes={visibles}
            onDelete={handleDelete}
            onFav={toggleFavourite}
            onSelect={setSelectedId}
          />
        ) : (
          <RecipesDetails id={selectedId} onClose={() => setSelectedId(null)} />
        ))}
    </main>
  );
}

export default App;
