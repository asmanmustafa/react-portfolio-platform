/**
 * Return the projects that match a search query. The query is matched against
 * both the title and the description, case-insensitively. An empty query
 * returns the original collection.
 */
export function filterProjects(projects, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return projects;
  }

  return projects.filter((project) =>
    `${project.title} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery)
  );
}
