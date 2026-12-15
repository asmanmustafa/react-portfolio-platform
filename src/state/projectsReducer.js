export function createProjectsState(projects) {
  return {
    projects,
    searchTerm: "",
    sortOrder: "newest",
  };
}

export function projectsReducer(state, action) {
  switch (action.type) {
    case "ADD_PROJECT":
      return {
        ...state,
        projects: [action.project, ...state.projects],
        searchTerm: "",
        sortOrder: "newest",
      };

    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.project.id
            ? { ...project, ...action.project }
            : project
        ),
      };

    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter(
          (project) => project.id !== action.projectId
        ),
      };

    case "SET_SEARCH_TERM":
      return {
        ...state,
        searchTerm: action.searchTerm,
      };

    case "CLEAR_SEARCH":
      return {
        ...state,
        searchTerm: "",
      };

    case "SET_SORT_ORDER":
      return {
        ...state,
        sortOrder: action.sortOrder,
      };

    default:
      return state;
  }
}
