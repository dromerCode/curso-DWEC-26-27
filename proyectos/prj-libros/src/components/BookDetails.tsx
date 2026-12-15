import { useEffect, useState } from 'react';
import { API_URL, getBook } from '../services/booksAPI';
import type { Book } from '../types/book';

type BookDetailsProps = {
  id: number;
  onClose: () => void;
};

const BookDetails = ({ id, onClose }: BookDetailsProps) => {
  const [book, setBook] = useState<Book | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    getBook(id, controller.signal)
      .then((data) => setBook(data))
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : 'Error desconocido');
      });
    return () => controller.abort();
  }, [id]);

  return (
    <div>
      <button onClick={onClose} type="button">
        Volver
      </button>
      {error && <p>{error}</p>}
      {book && (
        <div>
          <img src={`${API_URL}${book.cover}`} alt={book.title} />
          <h2>{book.title}</h2>
          <p>{book.author}</p>
          <p>{book.pages}</p>
          <p>{book.description}</p>
        </div>
      )}
    </div>
  );
};

export default BookDetails;
