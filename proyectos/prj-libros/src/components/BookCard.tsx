import { API_URL } from '../services/booksAPI';
import type { Book } from '../types/book';

type BookCardProps = {
  book: Book;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

const BookCard = ({ book, onSelect, onDelete }: BookCardProps) => {
  return (
    <li>
      <button type="button" onClick={() => onSelect(book.id)}>
        <img src={`${API_URL}${book.cover}`} alt={book.title} />
        <h2>{book.title}</h2>
        <p>
          {book.author} · {book.year}
        </p>
      </button>
      <button type="button" onClick={() => onDelete(book.id)}>
        Eliminar
      </button>
    </li>
  );
};

export default BookCard;
