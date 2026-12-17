import type { DifficultyFilter, SortBy } from '../types/recipe';

type SearchFormProps = {
  query: string;
  difficulty: DifficultyFilter;
  sortBy: SortBy;
  onlyFav: boolean;
  onSearch: (query: string, difficulty: DifficultyFilter, sortBy: SortBy, onlyFav: boolean) => void;
};

function toDifficulty(value: string): DifficultyFilter {
  if (value === 'Easy' || value === 'Medium' || value === 'Hard') return value;
  return 'all';
}

function toSort(value:string):SortBy {
  if 
}

const SearchForm = ({ query, difficulty, sortBy, onlyFav, onSearch }: SearchFormProps) => {
  function handleSearch(formdata: FormData) {
    onSearch(String(formdata.get('q')));
  }
  return (
    <form action={handleSearch}>
      <label htmlFor="q">Buscar por nombre</label>
      <input id="q" type="text" name="query" defaultValue={query} />
      <select name="status" key={difficulty} defaultValue={difficulty}>
        <option value="all">Todas</option>
        <option value="sortBy" key={sortBy}>Ordenar por</option>
        <option value="Easy">Fácil</option>
        <option value="Medium">Media</option>
        <option value="Hard">Difícil</option>
      </select>
      <button type='submit'>Buscar</button>
    </form>
  );
};

export default SearchForm;
