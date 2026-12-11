import AddProjectSection from "./components/AddProjectSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { useProjects } from "./hooks/useProjects.js";

function App() {
  const {
    projects,
    visibleProjects,
    searchTerm,
    setSearchTerm,
    addProject,
    deleteProject,
    clearSearch,
  } = useProjects();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="page-main">
        <div className="container main-stack">
          <AddProjectSection onAddProject={addProject} />

          <ProjectsSection
            projects={visibleProjects}
            totalCount={projects.length}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onClearSearch={clearSearch}
            onDeleteProject={deleteProject}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
