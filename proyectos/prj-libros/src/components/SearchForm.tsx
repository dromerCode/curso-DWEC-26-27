type SearchFormProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

function SearchForm({ search, onSearchChange }: SearchFormProps) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <input
        type="text"
        placeholder="Buscar por titulo..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </form>
  );
}

export default SearchForm;
