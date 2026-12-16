import type { StatusFilter } from '../types/character';

type SearchFormProps = {
  search: string;
  onSearchChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
};

function toStatus(value: string): StatusFilter {
  if (value === 'Alive' || value === 'Dead' || value === 'unknown') return value;
  return `all`;
}

function SearchForm({ search, onSearchChange, status, onStatusChange }: SearchFormProps) {
  function handleSearch(formData: FormData) {
    onSearchChange(String(formData.get('q')).trim());
    onStatusChange(toStatus(String(formData.get('status'))));
  }

  return (
    <form action={handleSearch}>
      <label htmlFor="q">Buscar por nombre</label>
      <input id="q" name="q" type="search" defaultValue={search} />
      <select name="status" key={status} defaultValue={status}>
        <option value="all">Todos</option>
        <option value="Alive">Vivos</option>
        <option value="Dead">Muertos</option>
        <option value="unknown">Desconocido</option>
      </select>
      <button type="submit">Buscar</button>
    </form>
  );
}

export default SearchForm;
