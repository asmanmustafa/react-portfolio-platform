import { SparkleIcon } from "./Icons.jsx";

function EmptyState({ query, hasProjects, onClearSearch }) {
  const hasQuery = query.trim().length > 0;
  const showSearchMessage = hasQuery && hasProjects;

  return (
    <div className="empty-state" role="status">
      <div className="empty-icon" aria-hidden="true">
        <SparkleIcon />
      </div>

      <h3>
        {showSearchMessage
          ? "No projects match that search"
          : "The archive is empty"}
      </h3>

      <p>
        {showSearchMessage ? (
          <>
            Nothing matched <strong>“{query.trim()}”</strong>. Try a different
            title or keyword.
          </>
        ) : (
          "Add your first project and it will appear here, ready to share."
        )}
      </p>

      {showSearchMessage ? (
        <button className="button button-ghost" type="button" onClick={onClearSearch}>
          Clear search
        </button>
      ) : (
        <a className="button button-primary" href="#add-project">
          Add a project
        </a>
      )}
    </div>
  );
}

export default EmptyState;
