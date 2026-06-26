function SearchInput({ search, onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchInput;
