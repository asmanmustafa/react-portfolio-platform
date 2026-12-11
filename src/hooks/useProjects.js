import { useMemo, useState } from "react";
import { starterProjects } from "../data/projects.js";
import { filterProjects } from "../utils/filterProjects.js";

function createProjectId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `project-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function useProjects(initialProjects = starterProjects) {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const visibleProjects = useMemo(
    () => filterProjects(projects, searchTerm),
    [projects, searchTerm]
  );

  function addProject(projectDetails) {
    const newProject = {
      ...projectDetails,
      id: createProjectId(),
    };

    setProjects((currentProjects) => [newProject, ...currentProjects]);
    setSearchTerm("");
  }

  function deleteProject(projectId) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  function clearSearch() {
    setSearchTerm("");
  }

  return {
    projects,
    visibleProjects,
    searchTerm,
    setSearchTerm,
    addProject,
    deleteProject,
    clearSearch,
  };
}
