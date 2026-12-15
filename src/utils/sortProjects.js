export function sortProjects(projects, sortOrder) {
  const sortedProjects = [...projects];

  switch (sortOrder) {
    case "oldest":
      return sortedProjects.reverse();

    case "title":
      return sortedProjects.sort((firstProject, secondProject) =>
        firstProject.title.localeCompare(secondProject.title, undefined, {
          sensitivity: "base",
        })
      );

    case "newest":
    default:
      return sortedProjects;
  }
}
