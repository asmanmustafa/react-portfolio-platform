import EmptyState from "./EmptyState.jsx";
import ProjectList from "./ProjectList.jsx";
import SearchBar from "./SearchBar.jsx";
import SortControl from "./SortControl.jsx";

function ProjectsSection({
  projects,
  totalCount,
  searchTerm,
  sortOrder,
  onSearchChange,
  onSortChange,
  onClearSearch,
  onDeleteProject,
  onEditProject,
}) {
  const hasQuery = searchTerm.trim().length > 0;
  const projectLabel = totalCount === 1 ? "project" : "projects";
  const countText = hasQuery
    ? `${projects.length} of ${totalCount} ${projectLabel}`
    : `${totalCount} ${projectLabel}`;

  return (
    <section
      className="panel projects-panel"
      aria-labelledby="projects-heading"
    >
      <h2 id="projects-heading" className="visually-hidden">
        Projects
      </h2>

      <div className="projects-toolbar">
        <div className="projects-controls">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
          />
          <SortControl sortOrder={sortOrder} onSortChange={onSortChange} />
        </div>

        <div className="projects-meta">
          <p data-testid="project-count" aria-live="polite">
            {countText}
          </p>

          {hasQuery ? (
            <button className="text-button" type="button" onClick={onClearSearch}>
              Clear search
            </button>
          ) : null}
        </div>
      </div>

      {projects.length ? (
        <ProjectList
          projects={projects}
          onDeleteProject={onDeleteProject}
          onEditProject={onEditProject}
        />
      ) : (
        <EmptyState
          query={searchTerm}
          hasProjects={totalCount > 0}
          onClearSearch={onClearSearch}
        />
      )}
    </section>
  );
}

export default ProjectsSection;
