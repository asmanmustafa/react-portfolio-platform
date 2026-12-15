import { useCallback, useMemo, useReducer } from "react";
import { starterProjects } from "../data/projects.js";
import {
  createProjectsState,
  projectsReducer,
} from "../state/projectsReducer.js";
import { filterProjects } from "../utils/filterProjects.js";
import { sortProjects } from "../utils/sortProjects.js";

function createProjectId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `project-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function useProjects(initialProjects = starterProjects) {
  const [state, dispatch] = useReducer(
    projectsReducer,
    initialProjects,
    createProjectsState
  );

  const visibleProjects = useMemo(
    () =>
      sortProjects(
        filterProjects(state.projects, state.searchTerm),
        state.sortOrder
      ),
    [state.projects, state.searchTerm, state.sortOrder]
  );

  const setSearchTerm = useCallback((searchTerm) => {
    dispatch({ type: "SET_SEARCH_TERM", searchTerm });
  }, []);

  const setSortOrder = useCallback((sortOrder) => {
    dispatch({ type: "SET_SORT_ORDER", sortOrder });
  }, []);

  const addProject = useCallback((projectDetails) => {
    dispatch({
      type: "ADD_PROJECT",
      project: {
        ...projectDetails,
        id: createProjectId(),
      },
    });
  }, []);

  const updateProject = useCallback((projectId, updates) => {
    dispatch({
      type: "UPDATE_PROJECT",
      project: {
        id: projectId,
        ...updates,
      },
    });
  }, []);

  const deleteProject = useCallback((projectId) => {
    dispatch({ type: "DELETE_PROJECT", projectId });
  }, []);

  const clearSearch = useCallback(() => {
    dispatch({ type: "CLEAR_SEARCH" });
  }, []);

  return {
    projects: state.projects,
    visibleProjects,
    searchTerm: state.searchTerm,
    sortOrder: state.sortOrder,
    setSearchTerm,
    setSortOrder,
    addProject,
    updateProject,
    deleteProject,
    clearSearch,
  };
}
