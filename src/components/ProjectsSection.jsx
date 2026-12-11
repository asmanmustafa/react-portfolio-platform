import EmptyState from "./EmptyState.jsx";
import ProjectList from "./ProjectList.jsx";
import SearchBar from "./SearchBar.jsx";

function ProjectsSection({
  projects,
  totalCount,
  searchTerm,
  onSearchChange,
  onClearSearch,
  onDeleteProject,
}) {
  const hasQuery = searchTerm.trim().length > 0;
  const projectLabel = totalCount === 1 ? "project" : "projects";

  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="projects-head">
          <div className="section-copy">
            <p className="eyebrow">The archive</p>
            <h2 id="projects-title">Selected projects</h2>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
          />
        </div>

        <div className="projects-meta">
          <p data-testid="project-count" aria-live="polite">
            {projects.length} of {totalCount} {projectLabel}
            {hasQuery ? ` matching “${searchTerm.trim()}”` : ""}
          </p>

          {hasQuery ? (
            <button className="text-button" type="button" onClick={onClearSearch}>
              Clear search
            </button>
          ) : null}
        </div>

        {projects.length ? (
          <ProjectList
            projects={projects}
            onDeleteProject={onDeleteProject}
          />
        ) : (
          <EmptyState
            query={searchTerm}
            hasProjects={totalCount > 0}
            onClearSearch={onClearSearch}
          />
        )}
      </div>
    </section>
  );
}

export default ProjectsSection;
