import type { DifficultyFilter, SortBy } from '../types/recipe';

type SearchFormProps = {
  query: string;
  difficulty: DifficultyFilter;
  sortBy: SortBy;
  onlyFav: boolean;
  onSearch: (query: string, difficulty: DifficultyFilter, sortBy: SortBy, onlyFav: boolean) => void;
};

function toStatus(value:);

const SearchForm = ({ query, difficulty, sortBy, onlyFav, onSearch }: SearchFormProps) => {
  return <form action={}>
    <input type='text' name="query"
  </form>;
};

export default SearchForm;
