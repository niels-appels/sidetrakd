function SearchBar({ value, onChange, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search__form" onSubmit={handleSubmit}>
      <input
        type="search"
        aria-label="Search games"
        placeholder="Search games"
        value={value}
        onChange={onChange}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
