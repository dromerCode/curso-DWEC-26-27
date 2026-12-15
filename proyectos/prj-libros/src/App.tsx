import { useEffect, useState } from 'react';
import BookList from './components/BookList';
import { getBooks } from './services/booksAPI';
import type { Book } from './types/book';
import BookDetails from './components/BookDetails';
import Login from './components/Login';

const App = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getBooks(controller.signal);
        setBooks(data);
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
    setBooks((booksPrev) => booksPrev.filter((book) => book.id !== id));
  }

  return (
    <div>
      <h1>Biblioteca</h1>
      <Login />
      {loading && <p>Cargando libros...</p>}
      {error && <p>{error}</p>}
      {!loading &&
        !error &&
        (selectedId === null ? (
          <BookList books={books} onSelect={setSelectedId} onDelete={handleDelete} />
        ) : (
          <BookDetails id={selectedId} onClose={() => setSelectedId(null)} />
        ))}
    </div>
  );
};

export default App;
