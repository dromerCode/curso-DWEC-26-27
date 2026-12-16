import { useEffect, useState } from 'react';
import type { StatusFilter, Character } from './types/character';
import CharacterList from './components/CharacterList';
import CharacterDetails from './components/CharacterDetails';
import { getCharacters } from './services/charactersApi';
import SearchForm from './components/SearchForm';

const App = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const filteredCharacters = characters.filter(
    (character) =>
      character.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === 'all' || character.status === status),
  );

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getCharacters(controller.signal);
        setCharacters(data);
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
    setCharacters((charactersPrev) => charactersPrev.filter((character) => character.id !== id));
  }

  function revive(id: number): void {
    setCharacters((charactersPrev) =>
      charactersPrev.map((character) =>
        character.id === id ? { ...character, status: 'Alive' } : character,
      ),
    );
  }

  return (
    <div>
      <h1>Personajes Rick y morty</h1>
      {loading && <p>Cargando personajes...</p>}
      {error && <p>{error}</p>}
      {!loading &&
        !error &&
        (selectedId === null ? (
          <>
            <SearchForm
              search={search}
              onSearchChange={setSearch}
              status={status}
              onStatusChange={setStatus}
            />
            <CharacterList
              characters={filteredCharacters}
              onSelect={setSelectedId}
              onDelete={handleDelete}
              onRevive={revive}
            />
          </>
        ) : (
          <CharacterDetails id={selectedId} onClose={() => setSelectedId(null)} />
        ))}
    </div>
  );
};

export default App;
