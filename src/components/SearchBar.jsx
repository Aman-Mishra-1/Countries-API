const SearchBar = ({ setQuery }) => {
  return (
    <div className="search-container">
      <i className="fa-solid fa-magnifying-glass"></i>
      <input
        onInput={(e) => setQuery(e.target.value)}
        type="text"
        id="search-input"
        placeholder="Search for country....."
      />
    </div>
  );
};
export default SearchBar;
