import Button from "./Button.jsx";
import { SearchIcon } from "./Icons.jsx";

function EmptyState({ query, hasProjects, onClearSearch }) {
  const isSearchEmpty = hasProjects && query.trim().length > 0;

  return (
    <div className="empty-state" role="status">
      <div className="empty-icon" aria-hidden="true">
        <SearchIcon />
      </div>

      <h3>{isSearchEmpty ? "No projects found" : "No projects yet"}</h3>

      <p>
        {isSearchEmpty ? (
          <>
            Nothing matched <strong>“{query.trim()}”</strong>. Try a different
            title or keyword.
          </>
        ) : (
          "Add your first project above and it will appear in the showcase."
        )}
      </p>

      {isSearchEmpty ? (
        <Button variant="ghost" onClick={onClearSearch}>
          Clear search
        </Button>
      ) : null}
    </div>
  );
}

export default EmptyState;
