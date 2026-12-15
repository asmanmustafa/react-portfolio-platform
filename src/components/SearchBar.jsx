import { useEffect, useRef } from "react";
import { SearchIcon, XIcon } from "./Icons.jsx";

function SearchBar({ searchTerm, onSearchChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      const activeElement = document.activeElement;
      const isTyping =
        activeElement instanceof HTMLElement &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(activeElement.tagName);

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        inputRef.current?.focus();
      }

      if (event.key === "Escape" && activeElement === inputRef.current) {
        onSearchChange("");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSearchChange]);

  return (
    <div className="search-field" role="search">
      <label className="visually-hidden" htmlFor="project-search">
        Search projects
      </label>
      <SearchIcon className="search-icon" />
      <input
        ref={inputRef}
        id="project-search"
        className="search-input"
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search Projects"
        autoComplete="off"
        title="Press / to focus search, Escape to clear"
        aria-keyshortcuts="/"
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
