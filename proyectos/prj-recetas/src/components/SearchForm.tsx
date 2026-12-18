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

function toSort(value: string): SortBy {
  if (value === 'rating') return 'rating';
  return 'name';
}

const SearchForm = ({ query, difficulty, sortBy, onlyFav, onSearch }: SearchFormProps) => {
  function handleSearch(formData: FormData) {
    onSearch(
      String(formData.get('q')),
      toDifficulty(String(formData.get('difficulty'))),
      toSort(String(formData.get('sortBy'))),
      formData.get('onlyFav') === 'on',
    );
  }
  return (
    <form action={handleSearch}>
      <label htmlFor="q">Buscar por nombre</label>
      <input id="q" type="text" name="q" defaultValue={query} />
      <select name="difficulty" key={difficulty} defaultValue={difficulty}>
        <option value="all">Todas</option>
        <option value="Easy">Fácil</option>
        <option value="Medium">Media</option>
        <option value="Hard">Difícil</option>
      </select>
      <select name="sortBy" key={sortBy} defaultValue={sortBy}>
        <option value="name">Nombre (A–Z)</option>
        <option value="rating">Nota (mayor primero)</option>
      </select>
      <label>
        <input type="checkbox" name="onlyFav" defaultChecked={onlyFav} />
        Solo favoritas
      </label>
      <button type="submit">Buscar</button>
    </form>
  );
};

export default SearchForm;
