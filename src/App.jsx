import { useMemo, useState } from "react";
import AddProjectSection from "./components/AddProjectSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { starterProjects } from "./data/projects.js";
import { filterProjects } from "./utils/filterProjects.js";

function createProjectId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `project-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function App() {
  const [projects, setProjects] = useState(starterProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const visibleProjects = useMemo(
    () => filterProjects(projects, searchTerm),
    [projects, searchTerm]
  );

  function handleAddProject(projectDetails) {
    const newProject = {
      ...projectDetails,
      id: createProjectId(),
    };

    setProjects((currentProjects) => [newProject, ...currentProjects]);
    setSearchTerm("");
  }

  function handleDeleteProject(projectId) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  function handleClearSearch() {
    setSearchTerm("");
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="page-main">
        <div className="container main-stack">
          <AddProjectSection onAddProject={handleAddProject} />

          <ProjectsSection
            projects={visibleProjects}
            totalCount={projects.length}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onClearSearch={handleClearSearch}
            onDeleteProject={handleDeleteProject}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
