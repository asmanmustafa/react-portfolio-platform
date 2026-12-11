import { SearchIcon, XIcon } from "./Icons.jsx";

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-field" role="search">
      <label className="visually-hidden" htmlFor="project-search">
        Search projects
      </label>
      <SearchIcon className="search-icon" />
      <input
        id="project-search"
        className="search-input"
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search projects by title or description…"
        autoComplete="off"
      />
      {searchTerm ? (
        <button
          type="button"
          className="search-clear"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
        >
          <XIcon />
        </button>
      ) : null}
    </div>
  );
}

export default SearchBar;
