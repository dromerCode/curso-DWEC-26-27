import { useState } from 'react';
import type { Book } from '../types/book';
import BookCard from './BookCard';
import SearchForm from './SearchForm';

type BookListProps = {
  books: Book[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function BookList({ books, onSelect, onDelete }: BookListProps) {
  const [search, setSearch] = useState('');
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <SearchForm search={search} onSearchChange={setSearch} />
      <ul className="p-4">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} onSelect={onSelect} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
}

export default BookList;
